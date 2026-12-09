import service from '../../services/clubhouse.service'

export default defineApiHandler(async (event) => service.getOne(intParam(event, 'id')))
