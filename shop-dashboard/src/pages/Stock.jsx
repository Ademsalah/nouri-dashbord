import { useEffect, useState } from "react";
import axios from "axios";

export default function Stock() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:3000/products")
      .then(res => setProducts(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Stock</h1>
      <table className="w-full bg-white shadow rounded">
        <thead>
          <tr className="bg-gray-200">
            <th className="p-2">Nom</th>
            <th className="p-2">Prix Achat</th>
            <th className="p-2">Prix Vente</th>
            <th className="p-2">Quantité</th>
          </tr>
        </thead>
        <tbody>
          {products.map(p => (
            <tr key={p.id} className="border-b">
              <td className="p-2">{p.name}</td>
              <td className="p-2">{p.prix_achat} DT</td>
              <td className="p-2">{p.prix_vente} DT</td>
              <td className="p-2">{p.quantite_stock}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
