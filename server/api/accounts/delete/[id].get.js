import service from '../../../services/accounts.service'

export default defineApiHandler(async (event) => service.deleteOne(intParam(event, 'id')))
