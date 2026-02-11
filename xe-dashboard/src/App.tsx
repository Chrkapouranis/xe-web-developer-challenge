import { BrowserRouter as Router, Routes, Route, Link, Navigate } from "react-router-dom";
import CreateAdPage from "./pages/CreateAd";
import AdsListPage from "./pages/AdsList";
import EditAdPage from "./pages/EditAd";

export default function App() {
  return (
    <Router>
      <header className="bg-blue-500 text-white p-4 flex justify-center">
        <div className="w-40 flex justify-between">
          <Link to="/create" className="font-bold">
            New Ad
          </Link>
          <Link to="/ads" className="font-bold">
            Ads List
          </Link>
        </div>
      </header>

      <main className="bg-gray-100 min-h-screen p-4">
        <Routes>
          <Route path="/" element={<Navigate to="/create" replace />} />
          <Route path="/create" element={<CreateAdPage />} />
          <Route path="/ads" element={<AdsListPage />} />
          <Route path="/ads/:id/edit" element={<EditAdPage />} />
        </Routes>
      </main>
    </Router>
  );
}
