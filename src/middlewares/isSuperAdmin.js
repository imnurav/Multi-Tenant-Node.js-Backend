import { ROLES } from "../constants/index.js";

export const isSuperAdmin = (req, res, next) => {
  if (!req.user || req.user.role !== ROLES.SUPER_ADMIN) {
    return res
      .status(403)
      .json({ message: "Access denied: Super Admins only" });
  }
  next();
};
