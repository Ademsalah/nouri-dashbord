import { useEffect, useState } from "react";
import axios from "axios";

export default function Dashboard() {
  const [caisse, setCaisse] = useState(0);

  useEffect(() => {
    axios.get("http://localhost:3000/caisse/today")
      .then(res => setCaisse(res.data.total))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
      <div className="bg-green-100 p-6 rounded shadow">
        <h2 className="text-lg">Caisse du jour</h2>
        <p className="text-2xl font-bold">{caisse} DT</p>
      </div>
    </div>
  );
}
