export default function EmptyState({ 
  title = "No data found", 
  message = "There's nothing here yet", 
  icon = "📭" 
}) {
  return (
    <div className="flex flex-col items-center justify-center min-h-96 py-12">
      <div className="text-6xl mb-4">{icon}</div>
      <h2 className="text-2xl font-bold text-gray-800 mb-2">{title}</h2>
      <p className="text-gray-600 text-center max-w-md">{message}</p>
    </div>
  );
}
