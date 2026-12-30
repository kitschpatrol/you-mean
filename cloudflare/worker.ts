import { suggestify } from '../src/index'

// Defined in vite.config.ts
declare const VERSION_INFO: unknown

const responseHeaders = {
	'access-control-allow-origin': '*',
	'content-type': 'application/json; charset=utf-8',
}

export default {
	async fetch(request: Request): Promise<Response> {
		const url = new URL(request.url)

		if (url.pathname === '/api/you-mean/version.json') {
			return Response.json(VERSION_INFO, { headers: { 'cache-control': 'no-store' } })
		}

		if (url.pathname !== '/api/you-mean') {
			// The route pattern needs a trailing wildcard to match query strings,
			// so stray paths under /api/you-mean land here too. The zone has no
			// origin server to pass them on to, so answer from the worker.
			return new Response('Not found', { status: 404 })
		}

		const response: Record<string, unknown> = {}
		const text = url.searchParams.get('text')

		// Validate query
		if (text === null || text.length === 0) {
			response.status = 'error'
			response.reason = 'You need to pass a URL-encoded "text" query parameter'
		} else {
			// Suggestify
			try {
				const youMeant = await suggestify(text)
				response.status = 'success'
				response.youSaid = text
				response.youMeant = youMeant
			} catch (error) {
				response.status = 'error'
				response.reason = error instanceof Error ? error.message : 'Unknown error'
			}
		}

		return Response.json(response, {
			headers: responseHeaders,
			status: 200,
		})
	},
}
