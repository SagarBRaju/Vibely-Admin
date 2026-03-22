import axiosClient from "./axiosClient";

/* ============================
   GET ALL ADMINS
============================ */
export const getAdminsApi = async () => {
  const res = await axiosClient.get("/admin/admin-users");

  return {
    status: res.data?.status,
    data: res.data?.data || [],
  };
};

/* ============================
   CREATE ADMIN
============================ */
export const createAdminApi = async (payload) => {
  const res = await axiosClient.post("/admin/admin-users", {
    email: payload.email,
    roles: payload.roles || ["ADMIN"],
  });

  return res.data;
};

/* ============================
   UPDATE ADMIN (FULL UPDATE)
============================ */
export const updateAdminApi = async (payload) => {
  const res = await axiosClient.put("/admin/admin-users", {
    email: payload.email,
    roles: payload.roles,
    enabled: payload.enabled,
    blocked: payload.blocked,
    approved: payload.approved,
  });

  return res.data;
};

/* ============================
   DELETE ADMIN
============================ */
export const deleteAdminApi = async (userId) => {
  const res = await axiosClient.delete(`/admin/admin-users/${userId}`);

  return res.data;
};
