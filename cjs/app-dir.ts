import { existsSync } from 'node:fs'
import { join }       from 'node:path'
import { normalize }  from 'node:path'

export const appDir = normalize(__dirname + (existsSync(__dirname + '/../../../../node_modules') ? '/../../../..' : '/..'))

export function resolveFilePath(baseDir: string, path: string): string
{
	return path.startsWith('//')
		? normalize(path.slice(1))
		: join(baseDir, path)
}
