import service from '../../services/clubhouse.service'

export default defineApiHandler(() => service.getAll())
