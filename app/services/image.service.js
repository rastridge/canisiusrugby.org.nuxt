import { API, request } from './api'

export const imageService = {
	getWofImage,
	setAdImage,
	setClubImage,
	setNewsImage
}

function getWofImage(file) {
	const fD = new FormData()
	fD.append('file', file)

	const requestOptions = {
		url: `${API}/image/wof-image`,
		method: 'POST',
		data: fD
	}
	return request(requestOptions)
}

function setClubImage(file) {
	const fD = new FormData()
	fD.append('file', file)

	const requestOptions = {
		url: `${API}/image/clubhouse-image`,
		method: 'POST',
		data: fD
	}
	return request(requestOptions)
}

function setAdImage(file) {
	const fD = new FormData()
	fD.append('file', file)

	const requestOptions = {
		url: `${API}/image/ad-image`,
		method: 'POST',
		data: fD
	}
	return request(requestOptions)
}

// images embedded in news stories and newsletters
function setNewsImage(file) {
	const fD = new FormData()
	fD.append('file', file)

	const requestOptions = {
		url: `${API}/image/news-newsletters`,
		method: 'POST',
		data: fD
	}
	return request(requestOptions)
}
