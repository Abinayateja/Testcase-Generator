import { ApiError } from "../utils/ApiError.js";

export const validate = (schema) => (req, _res, next) => {
  const result = schema(req.body);
  if (!result.valid) {
    next(new ApiError(400, "Invalid request payload", result.errors));
    return;
  }
  req.body = result.data;
  next();
};
