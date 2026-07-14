import { useState } from "react";

export default function AddTableModal({
  open,
  onClose,
  setTables,
}) {
  const [tableNo, setTableNo] = useState("");
  const [seats, setSeats] = useState(4);

  if (!open) return null;

  const saveTable = () => {
    if (!tableNo.trim()) return;

    setTables((prev) => [
      ...prev,
      {
        id: Date.now(),
        tableNo,
        seats: Number(seats),
        status: "Available",
      },
    ]);

    setTableNo("");
    setSeats(4);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center">

      <div className="bg-white rounded-2xl p-6 w-full max-w-md">

        <h2 className="text-2xl font-bold mb-6">Add Table</h2>

        <input
          value={tableNo}
          onChange={(e) => setTableNo(e.target.value)}
          placeholder="Table Number (e.g. T-11)"
          className="w-full border rounded-xl p-3 mb-4"
        />

        <input
          type="number"
          value={seats}
          onChange={(e) => setSeats(e.target.value)}
          className="w-full border rounded-xl p-3 mb-6"
        />

        <div className="flex justify-end gap-3">

          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-gray-200"
          >
            Cancel
          </button>

          <button
            onClick={saveTable}
            className="px-5 py-2 rounded-xl bg-blue-600 text-white"
          >
            Save Table
          </button>

        </div>

      </div>

    </div>
  );
}