import { getGlobalModels } from "../config/globalDb.js";
import { ROLES, STATUS } from "../constants/index.js";
import { comparePassword, hashPassword } from "../utils/hash.js";
import { generateToken } from "../utils/token.js";

export const loginService = async (email, password) => {
  const { User } = getGlobalModels();
  const user = await User.findOne({ where: { email } });
  if (!user) throw new Error("User not found");
  const match = await comparePassword(password, user.password);
  if (!match) throw new Error("Invalid password");
  const token = generateToken(user);
  return { token, user };
};

export const changePasswordService = async (
  userId,
  oldPassword,
  newPassword
) => {
  const { User } = getGlobalModels();

  const user = await User.findByPk(userId);
  if (!user) throw new Error("User not found");

  const valid = await comparePassword(oldPassword, user.password);
  if (!valid) throw new Error("Incorrect old password");

  const hashed = await hashPassword(newPassword);
  user.password = hashed;
  await user.save();

  return { message: "Password updated successfully" };
};

export const createSubAdminUser = async ({ name, email, password, org_id }) => {
  const { User } = getGlobalModels();
  const hashed = await hashPassword(password);
  return await User.create({
    name,
    email,
    password: hashed,
    role: ROLES.SUB_ADMIN,
    status: STATUS.ACTIVE,
    org_id,
  });
};

export const fetchAllSubAdmins = async () => {
  const { User } = getGlobalModels();
  return await User.findAll({
    where: { role: ROLES.SUB_ADMIN },
    attributes: { exclude: ["password"] },
  });
};
