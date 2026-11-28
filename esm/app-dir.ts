import { existsSync }    from 'node:fs'
import { dirname }       from 'node:path'
import { join }          from 'node:path'
import { normalize }     from 'node:path'
import { fileURLToPath } from 'node:url'

const dirName = dirname(fileURLToPath(import.meta.url))
export const appDir = normalize(dirName + (existsSync(dirName + '/../../../../node_modules') ? '/../../../..' : '/..'))

export function resolveFilePath(baseDir: string, path: string): string
{
	return path.startsWith('//')
		? normalize(path.slice(1))
		: join(baseDir, path)
}
