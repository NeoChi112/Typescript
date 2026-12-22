import { validateToken } from "../auth/token-validator";
export function getProfile(token: string) {
  return validateToken(token) ? { name: "user" } : null;
}
