import axiosinstance from "../Axios/Axiosinstance";

export const signup = (values: RegisterTypes) => {
  return axiosinstance.post("/users/signup", values, {
    headers: { "Content-Type": "application/json" },
  });
};

export const login = (values: LoginTypes) => {
  return axiosinstance.post("/users/signin", values, {
    headers: { "Content-Type": "application/json" },
  });
};
