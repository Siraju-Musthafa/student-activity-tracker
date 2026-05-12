function SummaryCard({ summary }) {

  return (

    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <div className="bg-white p-6 rounded-xl shadow-md">
        <h3 className="text-gray-500 text-sm mb-2">
          Total Entries
        </h3>
        <p className="text-3xl font-bold">
          {summary.total_entries || 0}
        </p>
      </div>
      <div className="bg-white p-6 rounded-xl shadow-md">
        <h3 className="text-gray-500 text-sm mb-2">
          Total Hours
        </h3>
        <p className="text-3xl font-bold">
          {summary.total_hours || 0}
        </p>
      </div>
      <div className="bg-white p-6 rounded-xl shadow-md">

        <h3 className="text-gray-500 text-sm mb-2">
          Most Active User
        </h3>
        <p className="text-2xl font-bold">
          {summary.most_active_user || "N/A"}
        </p>
      </div>
    </div>
  );
}

export default SummaryCard;