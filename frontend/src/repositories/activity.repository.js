import API from "../api/activityApi";


// GET ACTIVITIES
export const getActivitiesRepo = () => {
  return API.get("/activities");
};


// GET SUMMARY
export const getSummaryRepo = () => {
  return API.get("/summary");
};


// CREATE ACTIVITY
export const createActivityRepo = (data) => {
  return API.post("/activities", data);
};


// DELETE ACTIVITY
export const deleteActivityRepo = (id) => {
  return API.delete(`/activities/${id}`);
};