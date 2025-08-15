import Joi from "joi";

export const chamberSchema = Joi.object({
  name: Joi.string().required(),
  type: Joi.string().required(),
  warehouse_id: Joi.number().integer().required(),
});
