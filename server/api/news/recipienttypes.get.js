import service from '../../services/news.service'

export default defineApiHandler(() => service.getNewsLetterRecipientTypes())
