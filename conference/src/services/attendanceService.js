import API from "./api";

export const markAttendance = async (data) => {
  return await API.post("/attendance", data);
};

export const getAttendance = async () => {
  return await API.get("/attendance");
};