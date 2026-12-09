import service from '../../services/videos.service'

export default defineApiHandler(async (event) => service.addOne(await readBody(event)))
