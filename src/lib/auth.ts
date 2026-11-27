import { createHash } from 'crypto';

// Hash password with salt using SHA-256
export function hashPassword(password: string, salt = 'leticia_cms_salt_2026'): string {
  return createHash('sha256')
    .update(password + salt)
    .digest('hex');
}

// Generate simple secure session token
export function createSessionToken(userId: string, email: string): string {
  const payload = JSON.stringify({
    userId,
    email,
    exp: Date.now() + 7 * 24 * 60 * 60 * 1000 // 7 days
  });
  const encoded = Buffer.from(payload).toString('base64url');
  const signature = createHash('sha256')
    .update(encoded + 'leticia_secret_jwt_key_2026')
    .digest('hex');
  return `${encoded}.${signature}`;
}

// Verify session token
export function verifySessionToken(token: string): { userId: string; email: string } | null {
  try {
    const [encoded, signature] = token.split('.');
    if (!encoded || !signature) return null;

    const expectedSig = createHash('sha256')
      .update(encoded + 'leticia_secret_jwt_key_2026')
      .digest('hex');

    if (signature !== expectedSig) return null;

    const payloadStr = Buffer.from(encoded, 'base64url').toString('utf8');
    const data = JSON.parse(payloadStr);

    if (data.exp && Date.now() > data.exp) {
      return null; // Expired
    }

    return { userId: data.userId, email: data.email };
  } catch {
    return null;
  }
}
