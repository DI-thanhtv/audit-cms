import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { userStore } from "./store/userStore";

function App() {
  const [count, setCount] = useState(0);

  function HelloWorld({
    greeting = "hello",
    greeted = '"World"',
    silent = false,
    hihi = false,
    abc = "test",
  }) {
    console.log(greeting, greeted, silent, hihi, abc);
  }

  const user = userStore((state) => state);
  // const { id, age } = userStore(useShallow((state) => ({ id: state.id, age: state.age })));
  // https://docs.pmnd.rs/zustand/guides/prevent-rerenders-with-use-shallow

  const updateUserAge = userStore((state) => state.updateAge);

  return (
    <>
      <div>
        <a href="https://vitejs.dev " target="_blank" rel="noopener">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank" rel="noopener">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button
          type="button"
          onClick={() => {
            setCount((v) => v + 1);
          }}
        >
          count is {count}
        </button>
        <button
          type="button"
          onClick={() => {
            HelloWorld({});
          }}
        >
          hello
        </button>
        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
      <h1>Zustand Demo</h1>
      <div>ID: {user.id}</div>
      <div>Age: {user.age}</div>
      <button
        type="button"
        onClick={() => {
          updateUserAge(12);
        }}
      >
        Update age to 12
      </button>
    </>
  );
}

export default App;
