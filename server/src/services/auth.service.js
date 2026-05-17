import bcrypt from "bcryptjs";
import { User } from "../models/User.js";
import { ApiError } from "../utils/ApiError.js";
import { signToken } from "../utils/jwt.js";

function publicUser(user) {
  return { id: user._id, name: user.name, email: user.email };
}

export async function signup({ name, email, password }) {
  const existing = await User.findOne({ email });
  if (existing) throw new ApiError(409, "An account already exists for this email");

  const hashed = await bcrypt.hash(password, 12);
  const user = await User.create({ name, email, password: hashed });
  return { user: publicUser(user), token: signToken(user._id) };
}

export async function login({ email, password }) {
  const user = await User.findOne({ email });
  if (!user) throw new ApiError(401, "Invalid email or password");

  const matches = await bcrypt.compare(password, user.password);
  if (!matches) throw new ApiError(401, "Invalid email or password");
  return { user: publicUser(user), token: signToken(user._id) };
}
