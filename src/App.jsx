import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Inventory from "./pages/Inventory";
import RemovedItems from "./pages/RemovedItems";
import RemainingItems from "./pages/RemainingItems";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/inventory" element={<Inventory />} />
        <Route path="/removed-items" element={<RemovedItems />} />
        <Route path="/remaining-items" element={<RemainingItems />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;