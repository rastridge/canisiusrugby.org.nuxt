import service from '../../services/newsletters.service'

export default defineApiHandler(async (event) => service.addOne(await readBody(event)))
