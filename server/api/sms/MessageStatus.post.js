import service from '../../services/sms.service'

export default defineApiHandler(async (event) => service.messageStatus(await readBody(event)))
