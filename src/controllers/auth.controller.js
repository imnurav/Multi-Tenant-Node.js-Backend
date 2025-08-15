import {
  changePasswordService,
  createSubAdminUser,
  fetchAllSubAdmins,
  loginService,
} from "../services/auth.service.js";

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const { token, user } = await loginService(email, password);
    res.json({ token, user });
  } catch (error) {
    const status = error.message.includes("not found") ? 404 : 401;
    res.status(status).json({ message: "Login error", error: error.message });
  }
};

export const changePassword = async (req, res) => {
  try {
    const { oldPassword, newPassword } = req.body;
    const userId = req.user.id;
    const result = await changePasswordService(
      userId,
      oldPassword,
      newPassword
    );
    res.json(result);
  } catch (error) {
    const status = error.message.includes("not") ? 404 : 400;
    res
      .status(status)
      .json({ message: "Password change failed", error: error.message });
  }
};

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
