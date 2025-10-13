import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import DefaultLayout from "./layouts/default";
import Home from "./pages/Home";
import MustAuthenticated from "./components/must-authenticated";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MustAuthenticated />}>
          <Route path="/" element={<DefaultLayout />}>
            <Route index element={<Home />} />
          </Route>
        </Route>
        {/* another route */}
      </Routes>
    </BrowserRouter>
  );
}

export default App;
