import service from '../../services/memberinfo.service'

// Returns the generated Avery label sheet as a PDF document.
export default defineApiHandler(async (event) => {
	const pdf = await service.makeLabels(await readBody(event))
	setResponseHeader(event, 'Content-Type', 'application/pdf')
	return pdf
})
