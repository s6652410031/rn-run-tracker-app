import { nativeWindPreset } from 'nativewind/preset';

/** @type {import('nativewind').NativeWindConfig} */
module.exports = {
  ...nativeWindPreset,
  content: ['./app/**/*.{js,jsx,ts,tsx}', './components/**/*.{js,jsx,ts,tsx}'],
};

