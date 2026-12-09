import service from '../../services/archive.service'

export default defineApiHandler(() => service.getAll())
