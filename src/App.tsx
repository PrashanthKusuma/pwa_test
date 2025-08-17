import { useState } from "react";
import reactLogo from "./assets/react.svg";
import { useTheme } from "next-themes";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);
  const { theme, setTheme } = useTheme();

  return (
    <>
      <div className="flex gap-4 justify-center">
   
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <button onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
          Toggle theme
        </button>
        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
      </div>
      <p className="">
        Click on the Vite and React logos to learn more
      </p>
    </>
  );
}

export default App;
