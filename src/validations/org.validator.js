import Joi from "joi";
const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;

export const createOrgSchema = Joi.object({
  name: Joi.string().trim().required().messages({
    "string.base": "Name must be a string",
    "string.empty": "Name is required",
    "any.required": "Name is required",
  }),
  pan_card: Joi.string().length(10).regex(panRegex).required().messages({
    "string.length": "PAN card must be exactly 10 characters",
    "string.pattern.base": "PAN card format should be like AAAAA9999A",
    "any.required": "PAN card is required",
  }),
});
