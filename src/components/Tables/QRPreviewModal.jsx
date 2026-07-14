import QRCode from "react-qr-code";

export default function QRPreviewModal({
  table,
  onClose,
}) {
  if (!table) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

      <div className="bg-white rounded-2xl p-6 w-full max-w-sm text-center">

        <h2 className="text-2xl font-bold mb-5">

          {table.tableNo}

        </h2>

        <QRCode
          value={`http://localhost:5173/menu/${table.id}`}
          size={220}
        />

        <div className="flex gap-3 mt-6">

          <button
            className="flex-1 bg-green-600 text-white py-3 rounded-xl"
          >
            Download QR
          </button>

          <button
            onClick={onClose}
            className="flex-1 bg-gray-300 py-3 rounded-xl"
          >
            Close
          </button>

        </div>

      </div>

    </div>
  );
}