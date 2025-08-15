import Joi from "joi";

export const mobileSettingSchema = Joi.object({
  page: Joi.string().required(),
  field_key: Joi.string().required(),
  label: Joi.string().required(),
  placeholder: Joi.string().allow(""),
  validation_rules: Joi.object().required(),
  error_message: Joi.string().allow(""),
});
