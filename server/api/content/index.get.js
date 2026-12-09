import service from '../../services/content.service'

export default defineApiHandler(() => service.getAll())
