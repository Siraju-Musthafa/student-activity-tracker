import toast from "react-hot-toast";
import {deleteActivityService} from '../services/activity.service'

function ActivityTable({
  activities,
  fetchActivities,
  fetchSummary,
}) {
  const handleDelete = async (id) => {
    try {
      await deleteActivityService(id);
      toast.success("Activity deleted");
      await fetchActivities();
      await fetchSummary();
    } catch (error) {
      toast.error("Delete failed",error);
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-md">
      <h2 className="text-2xl font-semibold mb-6">
        Activity List
      </h2>
      {
        activities.length === 0 ? (
          <p className="text-gray-500">
            No activities added yet
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3">
                    Student
                  </th>
                  <th className="text-left p-3">
                    Activity
                  </th>
                  <th className="text-left p-3">
                    Hours
                  </th>
                  <th className="text-left p-3">
                    Action
                  </th>

                </tr>

              </thead>

              <tbody>

                {
                  activities.map((item) => (

                    <tr
                      key={item.id}
                      className="border-b"
                    >

                      <td className="p-3">
                        {item.name}
                      </td>

                      <td className="p-3">
                        {item.activity}
                      </td>

                      <td className="p-3">
                        {item.hours}
                      </td>

                      <td className="p-3">

                        <button
                          onClick={() => handleDelete(item.id)}
                          className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                        >
                          Delete
                        </button>

                      </td>

                    </tr>
                  ))
                }

              </tbody>

            </table>

          </div>
        )
      }

    </div>
  );
}

export default ActivityTable;