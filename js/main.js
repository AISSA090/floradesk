import { getplants } from "./api.js";
import { setplants, getallplants, totalplants, allplants, totalprice } from "./store.js";
import { displayplants , renderKPIs } from "./ui.js";
async function affiche() {
  const data = await getplants();
  setplants(data);

  displayplants(getallplants());
  renderKPIs(totalplants(), allplants(), totalprice());
}

affiche();