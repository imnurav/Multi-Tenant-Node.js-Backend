import {
  createOrgService,
  getAllOrgsService,
  uploadPanService,
  verifyPanService,
  requestPanReuploadService,
  deleteOrgService,
} from "../services/organisation.service.js";
import fs from "fs";

export const createOrganisation = async (req, res) => {
  try {
    const { file, body, user } = req;
    const org = await createOrgService(file, body, user);
    res.status(201).json(org);
  } catch (error) {
    if (req.file && req.file.path) {
      fs.unlink(req.file.path, (err) => {
        if (err) console.error("❌ Failed to delete orphaned file:", err);
      });
    }
    res.status(500).json({ error: error });
  }
};

export const getAllOrganisations = async (_req, res) => {
  try {
    const orgs = await getAllOrgsService();
    res.json(orgs);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const uploadPAN = async (req, res) => {
  try {
    const org = await uploadPanService(req.user.id, req.body.pan_card_file);
    res.json({ message: "PAN uploaded successfully", org });
  } catch (error) {
    const status = error.message.includes("verified") ? 400 : 404;
    res.status(status).json({ error: error.message });
  }
};

export const verifyPAN = async (req, res) => {
  try {
    const org = await verifyPanService(
      req.params.orgId,
      req.body.status,
      req.body.rejection_reason
    );
    res.json({
      message: `PAN ${req.body.status.toLowerCase()} successfully`,
      org,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const requestPANReupload = async (req, res) => {
  try {
    const request = await requestPanReuploadService(
      req.user.id,
      req.body.reason
    );
    res.status(201).json(request);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const deleteOrganisation = async (req, res) => {
  try {
    await deleteOrgService(req.params.id);
    res.json({ message: "Organisation deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
