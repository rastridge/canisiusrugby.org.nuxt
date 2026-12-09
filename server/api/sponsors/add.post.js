import service from '../../services/sponsors.service'

export default defineApiHandler(async (event) => service.addOne(await readBody(event)))
