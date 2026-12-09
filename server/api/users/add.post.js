import service from '../../services/users.service'

export default defineApiHandler(async (event) => service.addOne(await readBody(event)))
