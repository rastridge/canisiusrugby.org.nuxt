import service from '../../services/users.service'

export default defineApiHandler(async (event) => service.authenticate(await readBody(event)))
