import {
  createSubAdminUser,
  fetchAllSubAdmins,
} from "../services/user.service.js";

export const createSubAdmin = async (req, res) => {
  try {
    const user = await createSubAdminUser(req.body);
    res.status(201).json(user);
  } catch (error) {
    res.status(500).json({
      message: "Error creating sub admin",
      error: error.message,
    });
  }
};

export const getAllUsers = async (req, res) => {
  try {
    const users = await fetchAllSubAdmins();
    res.json(users);
  } catch (error) {
    res.status(500).json({
      message: "Error fetching users",
      error: error.message,
    });
  }
};
