export const isSuperOrSubAdmin = (req, res, next) => {
  const role = req.user?.role;
  if (role !== "super_admin" && role !== "sub_admin") {
    return res.status(403).json({ message: "Access denied (admins only)" });
  }
  next();
};
