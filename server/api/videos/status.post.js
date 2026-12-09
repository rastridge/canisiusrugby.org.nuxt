import service from '../../services/videos.service'

export default defineApiHandler(async (event) => service.changeStatus(await readBody(event)))
