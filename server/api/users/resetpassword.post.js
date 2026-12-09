import service from '../../services/users.service'

export default defineApiHandler(async (event) => service.resetPassword(await readBody(event)))
