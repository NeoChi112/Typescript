import { validateToken } from "../auth/token-validator";
export function getOrders(token: string) {
  return validateToken(token) ? [] : null;
}
