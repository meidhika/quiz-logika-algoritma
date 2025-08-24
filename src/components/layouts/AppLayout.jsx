import { Link, useLocation } from "react-router-dom";

export default function AppLayout({ children }) {
  const location = useLocation();

  const tabs = [
    { id: 1, label: "Soal 1", path: "/soal1" },
    { id: 2, label: "Soal 2", path: "/soal2" },
    { id: 3, label: "Soal 3", path: "/soal3" },
    { id: 4, label: "Soal 4", path: "/soal4" },
  ];

  return (
    <div className="min-h-screen flex flex-col items-center justify-start p-6 bg-gray-50">
      <div className="flex space-x-4 mb-6">
        {tabs.map((tab) => (
          <Link
            key={tab.id}
            to={tab.path}
            className={`px-4 py-2 rounded-xl border ${
              location.pathname === tab.path
                ? "bg-blue-600 text-white border-blue-600"
                : "bg-white text-gray-600 border-gray-300 hover:bg-gray-100"
            }`}
          >
            {tab.label}
          </Link>
        ))}
      </div>

      <div className="flex flex-col items-center justify-center p-6 w-full lg:w-1/2">
        {children}
      </div>
    </div>
  );
}
