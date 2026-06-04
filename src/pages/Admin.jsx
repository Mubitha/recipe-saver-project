import { useEffect, useState } from "react";
import API from "../api/axiosConfig.jsx";

export default function Admin() {
  const [data, setData] = useState({ users: [], logins: [], contacts: [] });
  const [active, setActive] = useState("users");

  useEffect(() => {
    const fetchData = async () => {
      const [users, logins, contacts] = await Promise.all([
        API.get("/admin/users"),
        API.get("/admin/logins"),
        API.get("/admin/contacts"),
      ]);
      setData({ users: users.data, logins: logins.data, contacts: contacts.data });
    };
    fetchData();
  }, []);

  const renderTable = (records) => (
    <table className="min-w-full border border-gray-200 bg-white rounded-lg">
      <thead>
        <tr className="bg-pink-100">
          {Object.keys(records[0] || {}).map((key) => (
            <th key={key} className="border px-3 py-2 text-left text-sm">{key}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {records.map((r, i) => (
          <tr key={i} className="hover:bg-pink-50">
            {Object.values(r).map((val, idx) => (
              <td key={idx} className="border px-3 py-1 text-sm">{val}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );

  return (
    <div className="p-6 bg-pink-50 min-h-screen">
      <h2 className="text-2xl font-semibold text-pink-700 text-center mb-4">Admin Dashboard</h2>
      <div className="flex justify-center gap-4 mb-6">
        {["users", "logins", "contacts"].map((t) => (
          <button
            key={t}
            onClick={() => setActive(t)}
            className={`py-2 px-4 rounded-full ${
              active === t ? "bg-pink-600 text-white" : "bg-white text-pink-700 border border-pink-400"
            }`}
          >
            {t.toUpperCase()}
          </button>
        ))}
      </div>
      {renderTable(data[active])}
    </div>
  );
}
