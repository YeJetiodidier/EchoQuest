export const DEEPSEEK_CONFIG = {

  apiKey:
    process.env.DEEPSEEK_API_KEY || "",

  model:
    process.env.DEEPSEEK_MODEL ||
    "deepseek-v4-flash",

  baseUrl:
    process.env.DEEPSEEK_API_BASE_URL ||
    "https://api.deepseek.com"

};