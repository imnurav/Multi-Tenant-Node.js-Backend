import { getGlobalModels } from "../config/globalDb.js";

export const createPanVerificationRequest = async (org_id, user_id, reason) => {
  const { PanVerification } = getGlobalModels();

  return await PanVerification.create({
    org_id,
    requested_by: user_id,
    reason,
    status: "pending",
  });
};

export const fetchPendingRequests = async () => {
  const { PanVerification } = getGlobalModels();

  return await PanVerification.findAll({ where: { status: "pending" } });
};

export const markRequestAsProcessed = async (id) => {
  const { PanVerification } = getGlobalModels();

  const request = await PanVerification.findByPk(id);
  if (!request) throw new Error("Request not found");

  request.status = "processed";
  await request.save();
  return request;
};
