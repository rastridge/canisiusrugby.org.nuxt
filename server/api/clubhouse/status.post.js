import service from '../../services/clubhouse.service'

export default defineApiHandler(async (event) => service.changeStatus(await readBody(event)))
