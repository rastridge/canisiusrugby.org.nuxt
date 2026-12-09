import service from '../../services/newsletters.service'

export default defineApiHandler(async (event) => service.sendNewsletter(await readBody(event)))
