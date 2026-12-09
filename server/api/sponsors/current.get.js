import service from '../../services/sponsors.service'

export default defineApiHandler(() => service.getAllCurrent())
