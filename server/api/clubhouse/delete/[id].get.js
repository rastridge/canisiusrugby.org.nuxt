import service from '../../../services/clubhouse.service'

export default defineApiHandler(async (event) => service.deleteOne(intParam(event, 'id')))
