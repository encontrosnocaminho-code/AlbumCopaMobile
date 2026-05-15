export const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const clamp = (value: number, min: number, max: number) => {
  'worklet';
  return Math.min(Math.max(value, min), max);
};
