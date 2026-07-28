import { defaultVsixPath, inspectVsix } from './vsix.ts';

const archivePath = process.argv[2] ?? defaultVsixPath();
const entries = inspectVsix(archivePath);
console.log(`inspected VSIX runtime allowlist: ${entries.join(', ')}`);
