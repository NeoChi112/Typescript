import { validateToken } from "../auth/token-validator";
export function getBilling(token: string) {
  return validateToken(token) ? { balance: 0 } : null;
}
