import service from '../../services/stats.service'

export default defineApiHandler(() => service.getTeamStatsBySeason())
