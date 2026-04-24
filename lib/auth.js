import jwt from "jsonwebtoken";
const SECRET = "local_secret_key_123";

export const signToken = (p) => jwt.sign(p, SECRET, { expiresIn: "1h" });
export const verifyToken = (t) => {
  try {
    return jwt.verify(t, SECRET);
  } catch {
    return null;
  }
};
