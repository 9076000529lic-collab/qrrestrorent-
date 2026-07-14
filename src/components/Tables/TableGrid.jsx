import { useState } from "react";
import QRCode from "react-qr-code";
import QRPreviewModal from "./QRPreviewModal";

export default function TableGrid({ tables }) {

  const [selectedTable, setSelectedTable] = useState(null);

  return (

    <>
      <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-6">

        {tables.map((table) => (

          <div
            key={table.id}
            className="bg-white rounded-2xl shadow p-5"
          >

            <h2 className="text-xl font-bold">

              {table.tableNo}

            </h2>

            <p className="text-gray-500 mt-1">

              {table.seats} Seats

            </p>

            <span
              className={`inline-block mt-3 px-3 py-1 rounded-full text-sm ${
                table.status === "Available"
                  ? "bg-green-100 text-green-700"
                  : table.status === "Occupied"
                  ? "bg-red-100 text-red-700"
                  : "bg-yellow-100 text-yellow-700"
              }`}
            >
              {table.status}
            </span>

            <div className="mt-5 flex justify-center">

              <QRCode
                value={`http://localhost:5173/menu/${table.id}`}
                size={120}
              />

            </div>

            <button
              onClick={() => setSelectedTable(table)}
              className="w-full mt-5 bg-blue-600 text-white py-2 rounded-xl"
            >
              View QR
            </button>

          </div>

        ))}

      </div>

      <QRPreviewModal
        table={selectedTable}
        onClose={() => setSelectedTable(null)}
      />
    </>
  );

}