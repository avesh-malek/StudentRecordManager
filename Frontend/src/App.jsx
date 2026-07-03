import { Navigate, Route, Routes } from "react-router-dom";
import Navbar from "./components/Layout/Navbar.jsx";
import Home from "./pages/Home.jsx";

const App = () => {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
};

export default App;
