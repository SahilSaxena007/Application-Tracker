import { useState } from "react";
import axios from "../api/client";

export default function AddCompanyModal({
    onClose,
    onAdd,   // 👈 new prop
  }: {
    onClose: () => void;
    onAdd: (company: any) => void;
  }) {
    const [form, setForm] = useState({ name: "", role: "", tier: 1, status: "not applied" });
    const [suggestions, setSuggestions] = useState<any[]>([]);
  
    async function handleChange(e: any) {
      const { name, value } = e.target;
      setForm({ ...form, [name]: name === "tier" ? Number(value) : value });
  
      if (name === "name" && value.length > 1) {
        const res = await axios.get(`/companies/autocomplete?query=${value}`);
        setSuggestions(res.data);
      }
    }
  
    async function handleSubmit() {
      const res = await axios.post("/companies", form);
      onAdd(res.data); // 👈 update parent immediately
      onClose();
    }
  
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
        <div className="bg-white p-6 rounded w-96">
          <h2 className="text-xl mb-4">Add Company</h2>
          <input
            name="name"
            placeholder="Company Name"
            onChange={handleChange}
            className="border p-2 w-full mb-2"
          />
          <input
            name="role"
            placeholder="Role"
            onChange={handleChange}
            className="border p-2 w-full mb-2"
          />
          <select name="tier" onChange={handleChange} className="border p-2 w-full mb-2">
            {[1, 2, 3, 4].map((n) => (
              <option key={n} value={n}>
                Tier {n}
              </option>
            ))}
          </select>
          <button onClick={handleSubmit} className="bg-blue-600 text-white px-4 py-2 rounded">
            Save
          </button>
          <button onClick={onClose} className="ml-2">
            Cancel
          </button>
        </div>
      </div>
    );
  }
  
