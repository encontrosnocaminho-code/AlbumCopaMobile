#!/usr/bin/env python3
"""Automate Android APK builds for the Expo/EAS project.

Usage examples:
  python scripts/build_apk.py remote
  python scripts/build_apk.py remote --no-wait
  python scripts/build_apk.py status 440f7b5b-07cb-41f2-b8ac-ce69b8db4679
  python scripts/build_apk.py local
"""

from __future__ import annotations

import argparse
import json
import os
import re
import shutil
import subprocess
import sys
import time
import urllib.request
from pathlib import Path
from typing import Any


ROOT = Path(__file__).resolve().parents[1]
BUILDS_DIR = ROOT / "builds"
DEFAULT_APK = BUILDS_DIR / "ultimate-sticker-arena.apk"
PROFILE = "preview-apk"


def npx_bin() -> str:
    return "npx.cmd" if os.name == "nt" else "npx"


def run(args: list[str], *, check: bool = True, capture: bool = False) -> subprocess.CompletedProcess[str]:
    printable = " ".join(args)
    print(f"\n> {printable}", flush=True)
    env = os.environ.copy()
    env.setdefault("EAS_SKIP_AUTO_FINGERPRINT", "1")
    return subprocess.run(
        args,
        cwd=ROOT,
        env=env,
        text=True,
        check=check,
        stdout=subprocess.PIPE if capture else None,
        stderr=subprocess.STDOUT if capture else None,
    )


def extract_json(text: str) -> Any:
    text = text.strip()
    if not text:
        raise ValueError("Empty command output.")

    first_object = text.find("{")
    first_array = text.find("[")
    starts = [idx for idx in (first_object, first_array) if idx >= 0]
    if not starts:
        raise ValueError(f"Could not find JSON in output:\n{text}")

    start = min(starts)
    closing = "}" if text[start] == "{" else "]"
    end = text.rfind(closing)
    if end < start:
        raise ValueError(f"Could not find JSON closing token in output:\n{text}")

    return json.loads(text[start : end + 1])


def validate_project(skip_validation: bool) -> None:
    if skip_validation:
        return
    run(["npm.cmd" if os.name == "nt" else "npm", "run", "typecheck"])
    run([npx_bin(), "expo", "export", "--platform", "android", "--output-dir", "dist"])


def get_latest_build_id() -> str:
    result = run(
        [npx_bin(), "eas", "build:list", "--platform", "android", "--limit", "1", "--json", "--non-interactive"],
        capture=True,
    )
    builds = extract_json(result.stdout or "[]")
    if not builds:
        raise RuntimeError("No Android builds found on EAS.")
    return builds[0]["id"]


def start_remote_build() -> str:
    args = [
        npx_bin(),
        "eas",
        "build",
        "-p",
        "android",
        "--profile",
        PROFILE,
        "--non-interactive",
        "--no-wait",
        "--json",
    ]

    result = run(args, check=False, capture=True)
    output = result.stdout or ""
    print(output)

    if result.returncode == 0:
        try:
            data = extract_json(output)
            if isinstance(data, list) and data:
                return data[0]["id"]
            if isinstance(data, dict) and "id" in data:
                return data["id"]
        except Exception:
            pass

    match = re.search(r"/builds/([0-9a-fA-F-]{36})", output)
    if match:
        return match.group(1)

    # Some EAS versions do not produce parseable JSON for build creation.
    # Give the API a moment, then use the newest Android build.
    if result.returncode == 0:
        time.sleep(5)
        return get_latest_build_id()

    raise RuntimeError(f"Could not start remote build.\n{output}")


def view_build(build_id: str) -> dict[str, Any]:
    result = run([npx_bin(), "eas", "build:view", build_id, "--json"], capture=True)
    data = extract_json(result.stdout or "{}")
    if not isinstance(data, dict):
        raise RuntimeError("Unexpected EAS build:view response.")
    return data


def download_apk(url: str, output: Path) -> None:
    BUILDS_DIR.mkdir(parents=True, exist_ok=True)
    print(f"\nBaixando APK:\n{url}")
    request = urllib.request.Request(url, headers={"User-Agent": "ultimate-sticker-arena-build-script"})
    with urllib.request.urlopen(request) as response, output.open("wb") as file:
        shutil.copyfileobj(response, file)
    print(f"\nAPK salvo em: {output}")
    print(f"Tamanho: {output.stat().st_size / (1024 * 1024):.1f} MB")


def wait_for_build(build_id: str, output: Path, poll_seconds: int) -> dict[str, Any]:
    print(f"\nMonitorando build EAS: {build_id}")
    while True:
        data = view_build(build_id)
        status = data.get("status", "UNKNOWN")
        print(f"[{time.strftime('%H:%M:%S')}] status: {status}", flush=True)

        if status == "FINISHED":
            artifacts = data.get("artifacts") or {}
            apk_url = artifacts.get("applicationArchiveUrl") or artifacts.get("buildUrl")
            if not apk_url:
                raise RuntimeError("Build finalizou, mas nao retornou URL do APK.")
            print(f"\nURL do APK: {apk_url}")
            download_apk(apk_url, output)
            return data

        if status in {"ERRORED", "CANCELED"}:
            error = data.get("error") or {}
            raise RuntimeError(f"Build terminou com status {status}: {error.get('message', 'sem mensagem')}")

        time.sleep(poll_seconds)


def build_remote(args: argparse.Namespace) -> None:
    validate_project(args.skip_validation)
    build_id = start_remote_build()
    print(f"\nBuild iniciado: {build_id}")
    print(f"Pagina: https://expo.dev/accounts/leonardomendes201704/projects/ultimate-sticker-arena/builds/{build_id}")
    if args.no_wait:
        return
    wait_for_build(build_id, args.output, args.poll_seconds)


def build_status(args: argparse.Namespace) -> None:
    data = wait_for_build(args.build_id, args.output, args.poll_seconds) if args.wait else view_build(args.build_id)
    if not args.wait:
        status = data.get("status", "UNKNOWN")
        print(f"\nStatus: {status}")
        artifacts = data.get("artifacts") or {}
        apk_url = artifacts.get("applicationArchiveUrl") or artifacts.get("buildUrl")
        if apk_url:
            print(f"URL do APK: {apk_url}")
            if args.download:
                download_apk(apk_url, args.output)


def build_local(args: argparse.Namespace) -> None:
    validate_project(args.skip_validation)
    BUILDS_DIR.mkdir(parents=True, exist_ok=True)
    run(
        [
            npx_bin(),
            "eas",
            "build",
            "-p",
            "android",
            "--profile",
            PROFILE,
            "--local",
            "--non-interactive",
            "--output",
            str(args.output),
        ]
    )
    print(f"\nAPK local salvo em: {args.output}")


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(description="Build and download the Android APK.")
    subparsers = parser.add_subparsers(dest="command", required=True)

    remote = subparsers.add_parser("remote", help="Start an EAS remote APK build and download it.")
    remote.add_argument("--no-wait", action="store_true", help="Only start the build and print the build id.")
    remote.add_argument("--skip-validation", action="store_true", help="Skip typecheck and Expo export.")
    remote.add_argument("--poll-seconds", type=int, default=30)
    remote.add_argument("--output", type=Path, default=DEFAULT_APK)
    remote.set_defaults(func=build_remote)

    status = subparsers.add_parser("status", help="Check an existing EAS build.")
    status.add_argument("build_id")
    status.add_argument("--wait", action="store_true", help="Wait until the build finishes.")
    status.add_argument("--download", action="store_true", help="Download the APK if the build is finished.")
    status.add_argument("--poll-seconds", type=int, default=30)
    status.add_argument("--output", type=Path, default=DEFAULT_APK)
    status.set_defaults(func=build_status)

    local = subparsers.add_parser("local", help="Build APK locally with EAS local build.")
    local.add_argument("--skip-validation", action="store_true", help="Skip typecheck and Expo export.")
    local.add_argument("--output", type=Path, default=DEFAULT_APK)
    local.set_defaults(func=build_local)

    return parser.parse_args()


def main() -> int:
    args = parse_args()
    try:
        args.func(args)
        return 0
    except KeyboardInterrupt:
        print("\nInterrompido pelo usuario.")
        return 130
    except Exception as exc:
        print(f"\nErro: {exc}", file=sys.stderr)
        return 1


if __name__ == "__main__":
    raise SystemExit(main())
