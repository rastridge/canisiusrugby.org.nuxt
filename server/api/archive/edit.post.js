import service from '../../services/archive.service'

export default defineApiHandler(async (event) => service.editOne(await readBody(event)))
