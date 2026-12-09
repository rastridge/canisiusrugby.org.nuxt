import service from '../../services/users.service'

export default defineApiHandler(async (event) => service.getAppPerms(await readBody(event)))
