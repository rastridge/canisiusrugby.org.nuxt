/** Extract the video id from a YouTube URL (replaces vue-youtube-embed's getIdFromURL). */
export function getIdFromURL(url) {
	if (!url) return ''
	const m = String(url).match(
		/(?:youtube(?:-nocookie)?\.com\/(?:[^/\n\s]+\/\S+\/|(?:v|e(?:mbed)?|shorts|live)\/|\S*?[?&]v=)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
	)
	return m ? m[1] : /^[a-zA-Z0-9_-]{11}$/.test(url) ? url : ''
}
