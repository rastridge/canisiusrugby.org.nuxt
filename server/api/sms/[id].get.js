import service from '../../services/sms.service'

export default defineApiHandler(async (event) => service.getOne(intParam(event, 'id')))
