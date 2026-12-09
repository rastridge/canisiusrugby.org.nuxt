import service from '../../services/sms.service'

export default defineApiHandler(async (event) => service.changeStatus(await readBody(event)))
