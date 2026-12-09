import service from '../../../services/videos.service'

export default defineApiHandler(async (event) => service.deleteOne(intParam(event, 'id')))
