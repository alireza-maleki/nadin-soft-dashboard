import "@mui/material/styles";

declare module "@mui/material/styles" {
  interface ColorShades {
    50: string;
    100: string;
    200: string;
    300: string;
    400: string;
    500: string;
    600: string;
    700: string;
    800: string;
    900: string;
  }

  // همه paletteColorها این shadeها رو داشته باشن
  interface PaletteColor extends Partial<ColorShades> {}

  interface SimplePaletteColorOptions extends Partial<ColorShades> {}

  // رنگ custom surface
  interface Palette {
    surface: PaletteColor;
  }
  interface PaletteOptions {
    surface?: SimplePaletteColorOptions;
  }
}
