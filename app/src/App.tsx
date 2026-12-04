import React, { useCallback, useEffect } from "react";
import "./App.css";
import { Button } from "./ui/button";

type Theme = "CNN" | "decathlon" | "figma" | "AiiD";

function App() {
  const [theme, setTheme] = React.useState<Theme>("CNN");

  const handleClick = useCallback(() => {
    const nextTheme: Theme =
      theme === "CNN"
        ? "decathlon"
        : theme === "decathlon"
          ? "figma"
          : theme === "figma"
            ? "AiiD"
            : "CNN";
    setTheme(nextTheme);
    const root = document.documentElement;
    root.setAttribute("data-theme", nextTheme);
  }, [theme]);

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-theme", theme);
    // intentional, only on first render
    // oxlint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="app">
      <Button className="default" onClick={handleClick}>
        {theme}
      </Button>
      <div className="content">
        <Button className="brand" data-text="botón marca">
          botón marca
        </Button>
        <Button className="neutral" data-text="botón neutral">
          botón neutral
        </Button>
      </div>
    </div>
  );
}

export default App;
