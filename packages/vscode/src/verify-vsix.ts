import { verifyVsix } from './vsix.ts';

const entries = verifyVsix();
console.log(`verified VSIX runtime allowlist: ${entries.join(', ')}`);
