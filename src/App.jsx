import { Outlet } from "react-router-dom";
import Navbar from "./components/NavBar";
import "./App.css";

function App() {
  return (
    <div className="app">
      <Navbar />
      <div className="main">
        <Outlet />
      </div>
    </div>
  );
}

export default App;