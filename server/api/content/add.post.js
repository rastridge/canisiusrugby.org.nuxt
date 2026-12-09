import service from '../../services/content.service'

export default defineApiHandler(async (event) => service.addOne(await readBody(event)))
