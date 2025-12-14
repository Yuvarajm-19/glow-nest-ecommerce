import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: {
      main: "#8e6c88" // muted lavender
    },
    secondary: {
      main: "#f2c9c9" // soft blush
    },
    background: {
      default: "#faf7f8"
    }
  },
  components: {
  MuiCard: {
    styleOverrides: {
      root: {
        borderRadius: 16
      }
    }
  },
  MuiButton: {
    styleOverrides: {
      root: {
        borderRadius: 24
      }
    }
  }
},

  typography: {
    fontFamily: "Poppins, Inter, sans-serif",
    h4: {
      fontWeight: 600
    },
    button: {
      textTransform: "none",
      fontWeight: 500
    }
  }
});

export default theme;
