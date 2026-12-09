import service from '../../../services/sms.service'

export default defineApiHandler(async (event) => service.deleteOne(intParam(event, 'id')))
