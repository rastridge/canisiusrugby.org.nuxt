import service from '../../../services/votes.service'

export default defineApiHandler(async (event) => service.deleteOne(intParam(event, 'id')))
