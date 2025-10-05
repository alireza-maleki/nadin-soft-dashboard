// import { colors } from "./color-palette";
// import { createTheme } from "@mui/material/styles";

// export const getTheme = (dark: boolean, rtl: boolean) =>
//   createTheme({
//     direction: rtl ? "rtl" : "ltr",
//     palette: {
//       mode: dark ? "dark" : "light",
//       primary: {
//         main: colors.primary[500],
//         light: colors.primary[300],
//         dark: colors.primary[700],
//       },
//       secondary: {
//         main: colors.surface[500],
//         light: colors.surface[300],
//         dark: colors.surface[700],
//       },
//       background: {
//         default: dark ? "#151D32" : "#F3FAFE",
//         paper: dark ? colors.surface[900] : colors.surface[50],
//       },
//       text: {
//         primary: dark ? colors.surface[50] : colors.surface[900],
//         secondary: dark ? colors.surface[200] : colors.surface[600],
//       },
//       error: { main: colors.error[500] },
//       warning: { main: colors.warning[500] },
//       success: { main: colors.success[500] },
//       info: { main: colors.info[500] },
//     },
//     typography: {
//       fontFamily: rtl ? "Vazirmatn, Roboto, Arial" : "Roboto, Arial",
//       h1: { fontSize: "2rem", fontWeight: 600 },
//       h2: { fontSize: "1.75rem", fontWeight: 600 },
//       h3: { fontSize: "1.5rem", fontWeight: 600 },
//       body1: { fontSize: "1rem" },
//     },
//     components: {
//       MuiButton: {
//         styleOverrides: {
//           root: {
//             borderRadius: 4,
//             textTransform: "none",
//             fontWeight: 500,
//             padding: "6px 16px",
//           },
//         },
//       },
//       MuiTypography: {
//         styleOverrides: {
//           root: {
//             color: dark ? "#F3F4F7" : "#003464",
//           },
//         },
//       },
//     },
//   });

import { colors } from "./color-palette";
import { createTheme } from "@mui/material/styles";

export const getTheme = (dark: boolean, rtl: boolean) =>
  createTheme({
    direction: rtl ? "rtl" : "ltr",
    palette: {
      mode: dark ? "dark" : "light",
      // همه shadeهای primary
      primary: {
        ...colors.primary,
        main: colors.primary[500],
        light: colors.primary[300],
        dark: colors.primary[700],
      },
      secondary: {
        ...colors.surface,
        main: colors.surface[500],
        light: colors.surface[300],
        dark: colors.surface[700],
      },
      surface: {
        ...colors.surface,
      },
      error: {
        ...colors.error,
        main: colors.error[500],
      },
      warning: {
        ...colors.warning,
        main: colors.warning[500],
      },
      success: {
        ...colors.success,
        main: colors.success[500],
      },
      info: {
        ...colors.info,
        main: colors.info[500],
      },
      background: {
        default: dark ? "#151D32" : "#F3FAFE",
        paper: dark ? colors.surface[900] : colors.surface[50],
      },
      text: {
        primary: dark ? colors.surface[50] : colors.surface[900],
        secondary: dark ? colors.surface[200] : colors.surface[600],
      },
    },
    typography: {
      fontFamily: rtl ? "Vazirmatn, Roboto, Arial" : "Roboto, Arial",
      h1: { fontSize: "2rem", fontWeight: 600 },
      h2: { fontSize: "1.75rem", fontWeight: 600 },
      h3: { fontSize: "1.5rem", fontWeight: 600 },
      body1: { fontSize: "1rem" },
    },
    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: 4,
            textTransform: "none",
            fontWeight: 500,
            padding: "6px 16px",
          },
        },
      },
      MuiTypography: {
        styleOverrides: {
          root: {
            color: dark ? "#F3F4F7" : "#003464",
          },
        },
      },
    },
  });
