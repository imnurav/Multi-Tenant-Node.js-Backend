export const isSubAdmin = (req, res, next) => {
  if (req.user?.role !== "sub_admin") {
    return res.status(403).json({ message: "Access denied (sub admin only)" });
  }
  next();
};
