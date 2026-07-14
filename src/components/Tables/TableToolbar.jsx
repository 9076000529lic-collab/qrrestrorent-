export default function TableToolbar({ onAdd }) {
  return (
    <div className="bg-white rounded-2xl shadow p-5 mb-6 flex justify-end">

      <button
        onClick={onAdd}
        className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl"
      >
        + Add Table
      </button>

    </div>
  );
}