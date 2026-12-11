import service from "../../services/memberinfo.service";

export default defineApiHandler(() => service.getAllCurrent());
