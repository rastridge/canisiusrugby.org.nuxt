import service from '../../../services/payments.service'

export default defineApiHandler(async (event) => service.deleteOne(intParam(event, 'id')))
