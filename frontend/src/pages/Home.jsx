import { useEffect, useState } from "react";

import {
  fetchActivitiesService ,
  fetchSummaryService,
} from "../services/activity.service";

import ActivityForm from "../components/ActivityForm";
import ActivityTable from "../components/ActivityTable";
import SummaryCard from "../components/SummaryCard";

function Home() {

  const [activities, setActivities] = useState([]);

  const [summary, setSummary] = useState({});

  const [loading, setLoading] = useState(true);

 const fetchActivities = async () => {
  try {
    const data = await fetchActivitiesService ();
    setActivities(data);
  } catch (error) {
    console.log(error);
  }
};

  // FETCH SUMMARY
 const fetchSummary = async () => {
  try {
    const data = await fetchSummaryService();
    setSummary(data);
  } catch (error) {
    console.log(error);
  }
};

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      await fetchActivities();
      await fetchSummary();
      setLoading(false);
    };
    loadData();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Title */}
        <h1 className="text-4xl font-bold text-center mb-8">
          Student Activity Tracker
        </h1>

        <ActivityForm
          fetchActivities={fetchActivities}
          fetchSummary={fetchSummary}
        />
        {loading ? (
          <p className="text-center text-gray-500">Loading...</p>
        ) : (
          <>
            <SummaryCard summary={summary} />
            <ActivityTable
              activities={activities}
              fetchActivities={fetchActivities}
              fetchSummary={fetchSummary}
            />
          </>
        )}
      </div>
    </div>
  );
}

export default Home;