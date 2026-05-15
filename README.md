# Ultimate Sticker Arena

MVP mobile Android em React Native + Expo para validar uma experiência gamificada de abertura de pacotinho de figurinhas. O protótipo usa conteúdo fictício, dados locais mockados, animações com React Native Reanimated, efeitos visuais com React Native Skia e vibração com Expo Haptics.

## Pré-requisitos

- Node.js instalado.
- Expo CLI/EAS CLI. O projeto já inclui `eas-cli` como dependência de desenvolvimento.
- Android SDK Platform Tools instalado.
- Celular Android com modo desenvolvedor ativado.
- Depuração sem fio ativada.
- Celular e computador na mesma rede Wi-Fi.

## Instalação

Instale as dependências:

```bash
npm install
```

## Configurar Supabase

Crie um projeto no Supabase e copie o arquivo de exemplo:

```bash
copy .env.example .env
```

Preencha no `.env`:

```bash
EXPO_PUBLIC_SUPABASE_URL=https://SEU-PROJETO.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=SUA_CHAVE_ANON_PUBLICA
```

No painel do Supabase, abra o SQL Editor e execute o script:

```bash
docs/supabase-auth.sql
```

Esse script cria a tabela `profiles` com RLS para cada usuario acessar apenas o proprio perfil.

Rode em desenvolvimento:

```bash
npm run start
```

Se o Expo Go mostrar erro de incompatibilidade ou continuar tentando carregar uma versão antiga do bundle, limpe o cache do Metro:

```bash
npm run start:clear
```

Para abrir em um emulador/dispositivo Android com build nativo:

```bash
npm run android
```

## Gerar APK

O perfil `preview-apk` em `eas.json` está configurado para gerar `.apk`, não `.aab`.

```bash
npm run build:apk
```

Build local, se o ambiente Android estiver configurado:

```bash
npm run build:apk:local
```

Build automatizado com Python, monitorando o EAS e baixando o APK em `builds/ultimate-sticker-arena.apk`:

```bash
npm run apk:remote
```

Para apenas iniciar o build remoto e pegar o id/pagina:

```bash
npm run apk:remote:no-wait
```

Para acompanhar um build ja iniciado:

```bash
python scripts/build_apk.py status ID_DO_BUILD --wait --download
```

Build local automatizado sem fila da Expo, quando Java 17, Android SDK e EAS local build estiverem configurados:

```bash
npm run apk:local
```

Se o EAS pedir vínculo do projeto, faça login e siga o prompt:

```bash
npx eas login
npx eas build:configure
```

## Instalar APK no Android via ADB Wi-Fi

Depois de baixar o APK gerado pelo EAS, confira os dispositivos:

```bash
adb devices
```

Parear dispositivo Android 11 ou superior:

```bash
adb pair IP_DO_CELULAR:PORTA_DE_PAREAMENTO
```

Depois conectar:

```bash
adb connect IP_DO_CELULAR:PORTA_ADB
```

Instalar APK:

```bash
adb install -r caminho/do/app.apk
```

Exemplo:

```bash
adb install -r ./builds/ultimate-sticker-arena.apk
```

Se já existir uma versão anterior e der conflito:

```bash
adb uninstall com.ultimatestickerarena.app
adb install -r ./builds/ultimate-sticker-arena.apk
```

## Android 10 ou inferior com USB inicial

Conecte via USB, habilite o ADB por TCP/IP e depois instale pelo Wi-Fi:

```bash
adb tcpip 5555
adb connect IP_DO_CELULAR:5555
adb install -r caminho/do/app.apk
```

## Scripts

- `npm run start`: inicia o Expo.
- `npm run start:clear`: inicia o Expo limpando o cache do Metro.
- `npm run android`: executa o app Android localmente.
- `npm run typecheck`: roda o TypeScript sem emitir arquivos.
- `npm run build:apk`: gera APK via EAS com o perfil `preview-apk`.
- `npm run build:apk:local`: tenta gerar APK localmente com o mesmo perfil.
- `npm run apk:remote`: inicia, monitora e baixa o APK gerado pelo EAS.
- `npm run apk:remote:no-wait`: inicia o build EAS e imprime o id/pagina.
- `npm run apk:local`: tenta gerar o APK localmente via EAS local build.

## Fluxo do MVP

- Lobby com visual escuro, partículas, pacote brilhante e botão grande.
- Abertura com shake, flash dourado, vibração e partículas.
- Cinco figurinhas aparecem para reveal.
- Toque em cada figurinha vira o card com animação fake 3D.
- Rafael Storm é uma figurinha lendária obrigatória para teste visual.
- Reveal lendário com tela especial, glow, explosão de partículas, estatísticas animadas e vibração de sucesso.
- `CONTINUAR` volta ao lobby.
- `VER NO ÁLBUM` abre um álbum simples com 12 slots e a lendária preenchida.
