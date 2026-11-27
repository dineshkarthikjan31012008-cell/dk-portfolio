export interface VerifiedCredential {
  id: string;
  title: string;
  issuer: string;
  category: 'Certification' | 'Achievement';
  verificationNote?: string;
  credentialUrl?: string;
}

/**
 * Registry of strictly verified achievements and certifications.
 * Left empty intentionally until official certificate files or verified
 * credential records are provided—no fabricated entries are included.
 */
export const VERIFIED_CREDENTIALS: VerifiedCredential[] = [];
