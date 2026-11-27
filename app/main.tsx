import { createRoot } from "react-dom/client";
import "@fontsource/ibm-plex-mono/latin-400.css";
import "@fontsource/ibm-plex-mono/latin-600.css";
import "@fontsource/source-sans-3/latin-400.css";
import "@fontsource/source-sans-3/latin-400-italic.css";
import "@fontsource/source-sans-3/latin-600.css";
import Home from "./page";
import { ThemeProvider } from "./components/ThemeProvider";
import "./styles.css";

createRoot(document.getElementById("root")!).render(
  <ThemeProvider>
    <Home />
  </ThemeProvider>
);
