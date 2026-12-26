import micromatch from 'micromatch';

export function matchGlob(list: string[], pattern: string[]): string[]
{
	return micromatch(list, pattern)
}

export default matchGlob
