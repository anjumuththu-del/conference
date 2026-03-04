import API from "./api";

export const getUsers = async () => {
  return await API.get("/users");
};

export const createUser = async (data) => {
  return await API.post("/users", data);
};