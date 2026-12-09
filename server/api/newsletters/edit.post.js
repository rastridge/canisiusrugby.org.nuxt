import service from '../../services/newsletters.service'

export default defineApiHandler(async (event) => service.editOne(await readBody(event)))
