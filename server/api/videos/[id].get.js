import service from '../../services/videos.service'

export default defineApiHandler(async (event) => service.getOne(intParam(event, 'id')))
