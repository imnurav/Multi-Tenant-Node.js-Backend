import jwt from "jsonwebtoken";
import { getGlobalModels } from "../config/globalDb.js";

export const isAuthenticated = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader)
    return res.status(401).json({ message: "No token provided" });

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const { User, Organisation } = getGlobalModels();

    const user = await User.findByPk(decoded.id);
    if (!user) return res.status(401).json({ message: "User not found" });

    const org = user.org_id ? await Organisation.findByPk(user.org_id) : null;

    req.user = {
      id: user.id,
      role: user.role,
      org_id: user.org_id,
      org: org || null,
    };
    next();
  } catch (err) {
    return res
      .status(403)
      .json({ message: "Invalid token", error: err.message });
  }
};
