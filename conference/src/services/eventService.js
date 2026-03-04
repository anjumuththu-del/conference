import API from "./api";

export const getEvents = async () => {
  return await API.get("/events");
};

export const createEvent = async (data) => {
  return await API.post("/events", data);
};

export const deleteEvent = async (id) => {
  return await API.delete(`/events/${id}`);
};