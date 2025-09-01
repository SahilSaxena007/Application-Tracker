import { useEffect, useState } from "react";
import axios from "../api/client";
import AddCompanyModal from "../components/AddCompanyModal";
import CompanyTable from "../components/CompanyTable";

export default function Tracker() {
  const [companies, setCompanies] = useState<any[]>([]);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    axios.get("/companies").then((res) => setCompanies(res.data));
  }, []);

  return (
    <div>
      <button
        className="bg-blue-600 text-white px-4 py-2 rounded"
        onClick={() => setShowModal(true)}
      >
        + Add Company
      </button>

      {showModal && (
  <AddCompanyModal
    onClose={() => setShowModal(false)}
    onAdd={(newCompany) => setCompanies((prev) => [...prev, newCompany])}
  />
)}


      <div className="grid grid-cols-2 gap-4 mt-6">
        {[1, 2, 3, 4].map((tier) => (
          <CompanyTable key={tier} companies={companies} tier={tier} />
        ))}
      </div>
    </div>
  );
}
