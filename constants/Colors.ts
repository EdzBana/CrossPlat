export const AppColors = {
  backgroundColor: "#fefdff", // rgb(254, 253, 255)
  primaryGreen: "#58B09C", // rgb(88, 176, 156)
  darkGreen: "#08605F", // rgb(8, 96, 95)
  customBlack: "#3A3042", // rgb(58, 48, 66)
} as const;

// Legacy support for existing code
export const Colors = {
  appBackground: AppColors.backgroundColor,
  appPrimaryGreen: AppColors.primaryGreen,
  appDarkGreen: AppColors.darkGreen,
  appCustomBlack: AppColors.customBlack,

  // Legacy support aliases
  appPrimary: AppColors.darkGreen,
  appSecondary: AppColors.customBlack,
  appAccent: AppColors.primaryGreen,
} as const;

/**
 * Utility function to convert hex color to RGB values
 * @param hex - Hex color string (3, 6, or 8 digits)
 * @returns Object with r, g, b, a values (0-255)
 */
export function hexToRgb(hex: string): {
  r: number;
  g: number;
  b: number;
  a: number;
} {
  const cleanHex = hex.replace(/[^0-9A-Fa-f]/g, "");
  let a = 255,
    r = 0,
    g = 0,
    b = 0;

  switch (cleanHex.length) {
    case 3: // RGB (12-bit)
      r = parseInt(cleanHex[0] + cleanHex[0], 16);
      g = parseInt(cleanHex[1] + cleanHex[1], 16);
      b = parseInt(cleanHex[2] + cleanHex[2], 16);
      break;
    case 6: // RGB (24-bit)
      r = parseInt(cleanHex.substring(0, 2), 16);
      g = parseInt(cleanHex.substring(2, 4), 16);
      b = parseInt(cleanHex.substring(4, 6), 16);
      break;
    case 8: // ARGB (32-bit)
      a = parseInt(cleanHex.substring(0, 2), 16);
      r = parseInt(cleanHex.substring(2, 4), 16);
      g = parseInt(cleanHex.substring(4, 6), 16);
      b = parseInt(cleanHex.substring(6, 8), 16);
      break;
  }

  return { r, g, b, a };
}

/**
 * Utility function to convert RGB to CSS color string
 * @param r - Red value (0-255)
 * @param g - Green value (0-255)
 * @param b - Blue value (0-255)
 * @param a - Alpha value (0-255), optional
 * @returns CSS color string
 */
export function rgbToCss(r: number, g: number, b: number, a?: number): string {
  if (a !== undefined) {
    const alpha = (a / 255).toFixed(2);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }
  return `rgb(${r}, ${g}, ${b})`;
}

/**
 * Utility function to convert hex color to CSS RGB/RGBA string
 * @param hex - Hex color string
 * @returns CSS color string
 */
export function hexToCss(hex: string): string {
  const { r, g, b, a } = hexToRgb(hex);
  return rgbToCss(r, g, b, a);
}
