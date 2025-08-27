import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Stock from "./pages/Stock";
import AddProduct from "./pages/AddProduct";
import SellProduct from "./pages/SellProduct";
function App() {
  return (
    <Router>
      <div className="flex">
        {/* Sidebar */}
        <aside className="w-48 h-screen bg-gray-800 text-white p-4">
          <h2 className="text-lg font-bold mb-6">Shop Dashboard</h2>
          <nav className="flex flex-col gap-3">
            <Link to="/" className="hover:text-gray-300">Dashboard</Link>
            <Link to="/stock" className="hover:text-gray-300">Stock</Link>
            <Link to="/add-product" className="hover:text-gray-300">Add Product</Link>
            <Link to="/sell-product" className="hover:text-gray-300">Sell Product</Link>
          </nav>
        </aside>

        {/* Pages */}
        <main className="flex-1 p-6 bg-gray-100">
       <Routes>
  <Route path="/" element={<Dashboard />} />
  <Route path="/stock" element={<Stock />} />
  <Route path="/add-product" element={<AddProduct />} />
  <Route path="/sell-product" element={<SellProduct />} />
</Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
