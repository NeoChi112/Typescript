export function validateToken(token: string, audience: string): boolean {
  return token.length > 0 && audience.length > 0;
}
