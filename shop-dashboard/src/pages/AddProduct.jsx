import { useState } from "react";
import axios from "axios";

export default function AddProduct() {
  const [form, setForm] = useState({
    name: "",
    prix_achat: "",
    prix_vente: "",
    quantite_stock: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:3000/products", form);
      alert("Produit ajouté avec succès !");
      setForm({ name: "", prix_achat: "", prix_vente: "", quantite_stock: "" });
    } catch (err) {
      console.error(err);
      alert("Erreur lors de l'ajout");
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Ajouter Produit</h1>
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow w-96">
        <input 
          type="text" name="name" placeholder="Nom"
          value={form.name} onChange={handleChange}
          className="w-full p-2 mb-3 border rounded"
        />
        <input 
          type="number" name="prix_achat" placeholder="Prix Achat"
          value={form.prix_achat} onChange={handleChange}
          className="w-full p-2 mb-3 border rounded"
        />
        <input 
          type="number" name="prix_vente" placeholder="Prix Vente"
          value={form.prix_vente} onChange={handleChange}
          className="w-full p-2 mb-3 border rounded"
        />
        <input 
          type="number" name="quantite_stock" placeholder="Quantité"
          value={form.quantite_stock} onChange={handleChange}
          className="w-full p-2 mb-3 border rounded"
        />
        <button type="submit" className="bg-blue-600 text-white p-2 rounded w-full">
          Ajouter
        </button>
      </form>
    </div>
  );
}
