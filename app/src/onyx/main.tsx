import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import OnyxDemo from "./OnyxDemo.tsx";
import "./onyx-demo.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <OnyxDemo />
  </StrictMode>,
);
