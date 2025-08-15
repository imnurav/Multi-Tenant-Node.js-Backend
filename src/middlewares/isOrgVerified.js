import { PAN_STATUS, ROLES } from "../constants/index.js";
import { getGlobalModels } from "../config/globalDb.js";

export const isOrgVerified = async (req, res, next) => {
  const { Organisation } = getGlobalModels();

  try {
    let org = req.user.org;
    if (req.user.role === ROLES.SUPER_ADMIN) {
      const orgId =
        req.query.orgId || req.body.orgId || req.headers["x-org-id"];

      if (!orgId)
        return res.status(400).json({
          message: "Organisation ID is required for Super Admin access.",
        });

      org = await Organisation.findByPk(orgId);
      if (!org)
        return res.status(404).json({ message: "Organisation not found." });
    }

    if (!org || org.pan_status !== PAN_STATUS.APPROVED) {
      return res
        .status(403)
        .json({ message: "Access denied. Organisation is not PAN verified." });
    }

    req.org = org;
    req.tenantDbName = org.db_name;
    next();
  } catch (error) {
    return res.status(500).json({
      message: "Failed to verify organisation.",
      error: error.message,
    });
  }
};
