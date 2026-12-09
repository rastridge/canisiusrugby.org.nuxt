import service from '../../services/newsletters.service'

// Tracking pixel embedded in sent newsletters:
// <img src="<API_URL>/newsletters/track?account_id=..&newsletter_id=..">
export default defineEventHandler(async (event) => {
	try {
		await service.trackNewsletter(getQuery(event))
	} catch (err) {
		console.error('trackNewsletter failed:', err?.message || err)
	}
	const gif = await useStorage('assets:server').getItemRaw('trackingpixel.gif')
	setResponseHeaders(event, { 'Content-Type': 'image/gif', 'Cache-Control': 'no-store' })
	return Buffer.from(gif)
})
