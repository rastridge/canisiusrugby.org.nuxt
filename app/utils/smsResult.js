// Builds the popup body for the result of POST /api/sms/send.
// AppDialog renders text with v-html, so escape everything from the server.
const escapeHtml = (s) =>
	String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])

/** @param {{ sent: number, failed?: {to: string, error: string}[], skipped?: number }} result */
export function smsResultHtml({ sent = 0, failed = [], skipped = 0 } = {}) {
	let html = `<p><strong>${sent}</strong> message${sent === 1 ? '' : 's'} sent.</p>`
	if (skipped) {
		html += `<p>${skipped} recipient${skipped === 1 ? '' : 's'} skipped (missing or invalid phone number, or duplicate).</p>`
	}
	if (failed.length) {
		html += `<p class="text-danger mb-1"><strong>${failed.length}</strong> failed:</p><ul class="small">`
		html += failed.map((f) => `<li>${escapeHtml(f.to)}: ${escapeHtml(f.error)}</li>`).join('')
		html += '</ul>'
	}
	return html
}

export function smsErrorHtml(err) {
	return `<p class="text-danger">${escapeHtml(err?.message ?? err)}</p>`
}
