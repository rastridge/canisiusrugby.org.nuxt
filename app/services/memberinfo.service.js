import { API, request } from './api'
import { authHeader } from '~/helpers'

export const memberinfoService = {
	getAll,
	makeLabels2
}

// Authorization Required
function makeLabels2(labelType, member_type_id) {
	const requestOptions = {
		url: `${API}/memberinfo/makelabels`,
		method: 'POST',
		headers: authHeader(),
		data: {
			labelType,
			member_type_id
		},
		responseType: 'blob'
	}
	// the server returns the PDF itself; resolve with an object URL the page
	// can window.open()
	return request(requestOptions).then((pdf) => URL.createObjectURL(pdf))
}

// NO Authorization Required

function getAll() {
	const requestOptions = {
		url: `${API}/memberinfo`,
		headers: authHeader(),
		method: 'GET'
	}
	return request(requestOptions)
}
