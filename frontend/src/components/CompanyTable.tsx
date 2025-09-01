import React from "react";

interface Company {
  id: number;
  name: string;
  role: string;
  status: string;
  tier: number;
}

interface Props {
  companies: Company[];
  tier: number;
}

export default function CompanyTable({ companies, tier }: Props) {
  const filtered = companies.filter((c) => c.tier === tier);

  return (
    <div className="border rounded p-2">
      <h2 className="font-bold mb-2">Tier {tier}</h2>

      {filtered.length === 0 ? (
        <p className="text-gray-500 text-sm">No companies in this tier yet.</p>
      ) : (
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-gray-100">
              <th className="border px-2 py-1 text-left">Company</th>
              <th className="border px-2 py-1 text-left">Role</th>
              <th className="border px-2 py-1 text-left">Status</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((c) => (
              <tr key={c.id} className="hover:bg-gray-50">
                <td className="border px-2 py-1">{c.name}</td>
                <td className="border px-2 py-1">{c.role}</td>
                <td className="border px-2 py-1 capitalize">{c.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
