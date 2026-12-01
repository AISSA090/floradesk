import { getplants } from "./api.js";
import { displayplants } from "./ui.js";
const data = await getplants();
displayplants(data)