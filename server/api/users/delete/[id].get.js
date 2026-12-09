import service from '../../../services/users.service'

export default defineApiHandler(async (event) => service.deleteOne(intParam(event, 'id')))
