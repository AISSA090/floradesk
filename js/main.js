import { getplants , gatmeteo} from "./api.js";
import { setplants, getallplants, totalplants, allplants, totalprice } from "./store.js";
import { displayplants , renderKPIs , renderWeather} from "./ui.js";
async function affiche() {
  const data = await getplants();
  setplants(data);

  displayplants(getallplants());
  renderKPIs(totalplants(), allplants(), totalprice());
}
const cityselection=document.getElementById("city-select")
async function updateWeather() {
  const [lat, lon] = cityselection.value.split(",");
  const weather = await gatmeteo(lat, lon);
  renderWeather(weather);
}

cityselection.addEventListener("change", updateWeather);
affiche();