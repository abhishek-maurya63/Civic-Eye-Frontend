import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import MainRoutes from "./mainroutes/Mainroutes";

function App() {
  return (
    <div className="App">
      <Navbar />
      <MainRoutes />
    </div>
  );
}

export default App;
