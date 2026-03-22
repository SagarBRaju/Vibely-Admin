import axiosClient from "./AxiosClient";

export const loginApi = async (payload) => {
  const response = await axiosClient.post("/admin/auth/login", payload);
  return response.data;
};

export const resetPasswordApi = async ({
  email,
  password,
  confirmPassword,
}) => {
  const res = await axiosClient.post("/admin/auth/reset-password", {
    email,
    password,
    confirmPassword,
  });
  return res.data;
};

export const requestAdminAccessApi = async ({
  email,
  password,
  confirmPassword,
}) => {
  const res = await axiosClient.post("/admin/auth/reset-password", {
    email,
    password,
    confirmPassword,
  });
  return res.data;
};
