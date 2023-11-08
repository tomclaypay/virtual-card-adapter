import Joi from 'joi'

export const validationOptions = {
  abortEarly: true,
  allowUnknown: true
}

export const validationSchema = Joi.object({
  NODE_ENV: Joi.string()
    .trim()
    .valid('development', 'testing', 'staging', 'production')
    .default('development'),
  API_KEYS: Joi.string().trim().empty(false).required(),
  CARD_BASE_URL: Joi.string().trim().empty(false).required(),
  CARD_API_KEY: Joi.string().trim().empty(false).required(),
  CARD_PARTNER_CODE: Joi.string().trim().empty(false).required(),
  CARD_PUBLIC_KEY: Joi.string().trim().empty(false).required(),
  VIRTUAL_BASE_URL: Joi.string().trim().empty(false).required(),
  VIRTUAL_API_KEY: Joi.string().trim().empty(false).required(),
  VIRTUAL_PARTNER_CODE: Joi.string().trim().empty(false).required(),
  VIRTUAL_PUBLIC_KEY: Joi.string().trim().empty(false).required(),
  VIRTUAL_ACCOUNT_NAME: Joi.string().trim().empty(false).required(),
  VIRTUAL_BANK_CODE: Joi.string().trim().empty(false).required()
})
