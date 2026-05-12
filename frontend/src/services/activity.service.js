import {
  getActivitiesRepo,
  getSummaryRepo,
  createActivityRepo,
  deleteActivityRepo,
} from "../repositories/activity.repository";

export const fetchActivitiesService  = async () => {
  try {
    const response = await getActivitiesRepo();
    return response.data.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.message ||
      "Failed to fetch activities"
    );
  }
};



export const fetchSummaryService = async () => {
  try {
    const response = await getSummaryRepo();
    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.message ||
      "Failed to fetch summary"
    );
  }
};


export const createActivityService = async (data) => {
  try {
    const response = await createActivityRepo(data);
    return response.data;
  } catch (error) {
    console.log(error);
    throw new Error(
      error.response?.data?.message ||
      "Failed to create activity"
    );
  }
};


// DELETE ACTIVITY
export const deleteActivityService = async (id) => {

  try {

    const response = await deleteActivityRepo(id);

    return response.data;

  } catch (error) {

    console.log(error);

    throw new Error(
      error.response?.data?.message ||
      "Failed to delete activity"
    );
  }
};