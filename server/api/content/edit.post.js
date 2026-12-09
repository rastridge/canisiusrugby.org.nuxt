import service from '../../services/content.service'

export default defineApiHandler(async (event) => service.editOne(await readBody(event)))
