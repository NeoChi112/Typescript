import { validateToken } from "../auth/token-validator";
export function handleCheckout(token: string) {
  return validateToken(token) ? 200 : 401;
}
