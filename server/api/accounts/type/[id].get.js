import service from '../../../services/accounts.service'

export default defineApiHandler(async (event) => service.getType(intParam(event, 'id')))
