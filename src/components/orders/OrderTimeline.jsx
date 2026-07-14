const steps = [
  "Pending",
  "Accepted",
  "Preparing",
  "Ready",
  "Delivered",
];

export default function OrderTimeline({ currentStatus }) {
  const currentIndex = steps.indexOf(currentStatus);

  return (
    <div className="flex justify-between items-center my-6">
      {steps.map((step, index) => (
        <div key={step} className="flex-1 text-center">
          <div
            className={`mx-auto h-10 w-10 rounded-full flex items-center justify-center font-bold text-white
              ${
                index <= currentIndex
                  ? "bg-green-600"
                  : "bg-gray-300"
              }`}
          >
            {index + 1}
          </div>

          <p className="text-sm mt-2">{step}</p>
        </div>
      ))}
    </div>
  );
}