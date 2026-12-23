import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/inter";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "@fontsource-variable/jetbrains-mono";
import App from "./App";
import "./styles.css";

const redirect = new URLSearchParams(window.location.search).get("redirect");
if (redirect !== null) window.history.replaceState(null, "", `/${redirect}`);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
