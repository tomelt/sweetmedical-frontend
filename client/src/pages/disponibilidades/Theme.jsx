import { createTheme } from "@mui/material/styles";

const Theme = createTheme({
  palette: {
    primary: {
      main: "#c62828", // rojo principal
    },
    secondary: {
      main: "#ef5350",
    },
    background: {
      default: "#fff5f5",
    },
  },

  typography: {
    fontFamily: '"Poppins", "Segoe UI", sans-serif',

    h6: {
      fontWeight: 700,
      color: "#b71c1c",
    },
  },

  shape: {
    borderRadius: 12,
  },
});

export default Theme;