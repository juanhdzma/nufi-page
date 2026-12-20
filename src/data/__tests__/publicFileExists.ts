import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

export const publicFileExists = (assetPath: string) =>
  existsSync(fileURLToPath(new URL(`../../../public${assetPath}`, import.meta.url)));
