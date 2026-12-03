import { readFile } from 'fs/promises';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));

export async function fileToArray(fileName: string): Promise<string[]> {
  const filePath = join(__dirname, fileName);
  const content: string = await readFile(filePath, 'utf-8');
  
  const lines: string[] = content.split(/\r?\n/).filter(Boolean);
  
  return lines;
}