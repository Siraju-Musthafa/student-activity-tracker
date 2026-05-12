import { useState } from "react";
import {createActivityService} from '../services/activity.service'
import toast from "react-hot-toast";

function ActivityForm({ fetchActivities, fetchSummary }) {

  const [formData, setFormData] = useState({
    name: "",
    activity: "",
    hours: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (
      !formData.name ||
      !formData.activity ||
      Number(formData.hours) <= 0
    ) {
      toast.error("All fields are required");
      return;
    }

    try {

      setLoading(true);
      await createActivityService({...formData,hours: Number(formData.hours)})
      setFormData({
        name: "",
        activity: "",
        hours: "",
      });
      await fetchActivities();
      await fetchSummary();

      toast.success("Activity added successfully");

    } catch (error) {
      toast.error(error.message);

    } finally {

      setLoading(false);
    }
  };

  return (

    <div className="bg-white p-6 rounded-xl shadow-md mb-8">

      <h2 className="text-2xl font-semibold mb-6">
        Add Activity
      </h2>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 md:grid-cols-4 gap-4"
      >
        <input
          type="text"
          name="name"
          placeholder="Student Name"
          value={formData.name}
          onChange={handleChange}
          className="border p-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
        />
        <input
          type="text"
          name="activity"
          placeholder="Activity"
          value={formData.activity}
          onChange={handleChange}
          className="border p-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
        />
        <input
          type="number"
          min="1"
          name="hours"
          placeholder="Hours"
          value={formData.hours}
          onChange={handleChange}
          className="border p-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 text-white rounded-lg px-4 py-3 hover:bg-blue-700 transition"
        >
          {loading ? "Adding..." : "Add Activity"}
        </button>

      </form>
    </div>
  );
}

export default ActivityForm;