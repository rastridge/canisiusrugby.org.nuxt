import service from '../../services/archive.service'

export default defineApiHandler(async (event) => service.addOne(await readBody(event)))
