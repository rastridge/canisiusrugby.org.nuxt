import service from '../../services/users.service'

export default defineApiHandler(async (event) => service.getOne(intParam(event, 'id')))
