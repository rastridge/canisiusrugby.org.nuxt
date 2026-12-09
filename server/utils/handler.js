// Wraps a route handler so errors are reported like the original express
// error-handler: thrown strings -> 400 { message }, anything else -> 500.
export function defineApiHandler(fn) {
	return defineEventHandler(async (event) => {
		try {
			const result = await fn(event)
			// express res.json(undefined) sent an empty 200; keep that behaviour
			return result === undefined ? null : result
		} catch (err) {
			if (typeof err === 'string') {
				throw createError({ statusCode: 400, message: err })
			}
			if (err?.statusCode) throw err
			console.error(err)
			throw createError({ statusCode: 500, message: err?.message || 'Server error' })
		}
	})
}

/** Read a numeric route param, rejecting anything that is not an integer. */
export function intParam(event, name) {
	const value = getRouterParam(event, name)
	if (!/^-?\d+$/.test(value ?? '')) {
		throw createError({ statusCode: 400, message: `Invalid ${name}` })
	}
	return value
}

/** Read the uploaded multipart field `file`. */
export async function readUploadedFile(event, field = 'file') {
	const parts = await readMultipartFormData(event)
	const file = parts?.find((p) => p.name === field && p.filename)
	if (!file) {
		throw createError({ statusCode: 400, message: 'Please upload a file' })
	}
	return file
}
