import {
  createPanVerificationRequest,
  fetchPendingRequests,
  markRequestAsProcessed,
} from "../services/pan.service.js";

export const requestPANVerification = async (req, res) => {
  try {
    const request = await createPanVerificationRequest(
      req.user.org_id,
      req.user.id,
      req.body.reason
    );
    res.status(201).json(request);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getPendingRequests = async (_req, res) => {
  try {
    const requests = await fetchPendingRequests();
    res.json(requests);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const markRequestProcessed = async (req, res) => {
  try {
    const request = await markRequestAsProcessed(req.params.id);
    res.json({ message: "Marked as processed", request });
  } catch (error) {
    const status = error.message === "Request not found" ? 404 : 500;
    res.status(status).json({ error: error.message });
  }
};
