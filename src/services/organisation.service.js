import { getGlobalModels } from "../config/globalDb.js";
import {
  createOrgDatabase,
  dropOrgDb,
  getOrgDb,
} from "../config/orgDatabase.js";
import { PAN_STATUS, ROLES } from "../constants/index.js";

function getModels() {
  const { Organisation, User, PanVerification } = getGlobalModels();
  return { Organisation, User, PanVerification };
}
export const createOrgService = async (file, data, createdBy) => {
  const { Organisation, User } = getModels();
  const org = await Organisation.create({
    ...data,
    created_by: createdBy.id,
    pan_card_file: file.path,
  });

  if (org && createdBy.role == ROLES.SUB_ADMIN) {
    const user = await User.findByPk(createdBy.id);
    user.org_id = org.id;
    await user.save();
  }
  return org;
};

export const getAllOrgsService = async () => {
  const { Organisation } = getModels();
  return await Organisation.findAll();
};

export const uploadPanService = async (userId, pan_card_file) => {
  const { User, Organisation } = getModels();
  const user = await User.findByPk(userId);
  if (!user) throw new Error("User not found");

  const org = await Organisation.findByPk(user.org_id);
  if (!org) throw new Error("Organisation not found");

  if (org.pan_status === PAN_STATUS.APPROVED) {
    throw new Error("PAN already verified. Request re-upload.");
  }

  org.pan_card_file = pan_card_file;
  org.pan_status = PAN_STATUS.PENDING;
  await org.save();

  return org;
};

export const verifyPanService = async (orgId, status, rejection_reason) => {
  const { Organisation } = getModels();
  const org = await Organisation.findByPk(orgId);
  if (!org) throw new Error("Organisation not found");

  if (org.pan_status === PAN_STATUS.APPROVED) {
    throw new Error("PAN is already approved for this organisation");
  }
  if (status === PAN_STATUS.REJECTED && !rejection_reason?.trim()) {
    throw new Error("Rejection reason is required when PAN is rejected");
  }
  if (status === PAN_STATUS.APPROVED) {
    const dbName = `tenant_db_${org.name.split(" ")[0].toLowerCase()}_${
      org.id
    }`;
    await createOrgDatabase(dbName);
    await getOrgDb(dbName);
    org.db_name = dbName;
  }

  org.pan_status = status;
  org.rejection_reason =
    status === PAN_STATUS.REJECTED ? rejection_reason : null;
  await org.save();

  return org;
};

export const requestPanReuploadService = async (userId, reason) => {
  const { User } = getModels();

  const user = await User.findByPk(userId);
  return await PanVerification.create({
    org_id: user.org_id,
    requested_by: userId,
    reason,
    status: "pending",
  });
};

export const deleteOrgService = async (orgId) => {
  const { Organisation } = getModels();

  const org = await Organisation.findByPk(orgId);
  if (!org) throw new Error("Organisation not found");
  if (org.db_name) await dropOrgDb(org.db_name);
  await org.destroy();
};
