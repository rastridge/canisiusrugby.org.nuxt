import service from '../../services/videos.service'

export default defineApiHandler(async (event) => service.editOne(await readBody(event)))
