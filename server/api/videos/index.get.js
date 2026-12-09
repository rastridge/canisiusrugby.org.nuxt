import service from '../../services/videos.service'

export default defineApiHandler(() => service.getAll())
