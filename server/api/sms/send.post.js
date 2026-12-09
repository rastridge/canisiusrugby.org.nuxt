import service from '../../services/sms.service'

export default defineApiHandler(async (event) => service.sendSMS(await readBody(event)))
