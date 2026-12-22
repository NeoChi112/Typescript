export function validateToken(token: string): boolean {
  return token.trim().length > 0;
}
