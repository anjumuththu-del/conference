import API from "./api";

export const loginUser = async (data) => {
  return await API.post("/login", data);
};

export const logoutUser = () => {
  localStorage.removeItem("token");
};