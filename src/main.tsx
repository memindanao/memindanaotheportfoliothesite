import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import App from "./App";
// Display fonts, bundled with the site (no Google Fonts request): Doto for the name, Michroma for UI text.
import "@fontsource/doto/900.css";
import "@fontsource/michroma/400.css";
import "./styles.css";
import "./menu.css";

// A refresh always lands at the top of the page, not wherever the browser last was.
if ("scrollRestoration" in history) history.scrollRestoration = "manual";
if (!location.hash) window.scrollTo(0, 0);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
