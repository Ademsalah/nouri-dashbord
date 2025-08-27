import { useEffect, useState } from "react";
import axios from "axios";

export default function SellProduct() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({
    productId: "",
    quantite: "",
    prix_vente: ""
  });
  const [ticket, setTicket] = useState(null);

  // Load products
  useEffect(() => {
    axios.get("http://localhost:3000/products")
      .then(res => setProducts(res.data))
      .catch(err => console.error(err));
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:3000/stock/out", form);
      setTicket(res.data);
      alert("Vente effectuée !");
      setForm({ productId: "", quantite: "", prix_vente: "" });
    } catch (err) {
      console.error(err);
      alert("Erreur lors de la vente");
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Vendre Produit</h1>
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow w-96 mb-6">
        <select
          name="productId"
          value={form.productId}
          onChange={handleChange}
          className="w-full p-2 mb-3 border rounded"
        >
          <option value="">-- Choisir Produit --</option>
          {products.map(p => (
            <option key={p.id} value={p.id}>{p.name}</option>
          ))}
        </select>
        <input 
          type="number" name="quantite" placeholder="Quantité"
          value={form.quantite} onChange={handleChange}
          className="w-full p-2 mb-3 border rounded"
        />
        <input 
          type="number" name="prix_vente" placeholder="Prix Vente (DT)"
          value={form.prix_vente} onChange={handleChange}
          className="w-full p-2 mb-3 border rounded"
        />
        <button type="submit" className="bg-red-600 text-white p-2 rounded w-full">
          Vendre
        </button>
      </form>

      {ticket && (
        <div className="bg-gray-100 p-4 rounded shadow w-96">
          <h2 className="text-lg font-bold mb-2">Ticket Vente</h2>
          <p><strong>Produit:</strong> {ticket.product?.name}</p>
          <p><strong>Quantité:</strong> {form.quantite}</p>
          <p><strong>Prix Vente Unitaire:</strong> {form.prix_vente} DT</p>
          <p><strong>Total:</strong> {form.quantite * form.prix_vente} DT</p>
          <hr className="my-2" />
          <p><strong>Caisse du jour:</strong> {ticket.caisse?.montant_total} DT</p>
        </div>
      )}
    </div>
  );
}
