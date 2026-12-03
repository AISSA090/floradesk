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
const nameinput=document.getElementById("plant-name")
const nameerror=document.getElementById("error-name")
const category=document.getElementById("plant-category")
const exposition=document.getElementById("plant-exposition")
const expositionerror=document.getElementById("error-exposition")
const  quantite=document.getElementById("quantite")
const  errorquantite=document.getElementById("error-quantite")
const prix=document.getElementById("Prix")
const errorprix=document.getElementById("error-Prix")
const image=document.getElementById("url-image")
const errorimage=document.getElementById("error-image")
const form=document.getElementById("plant-form")
form.addEventListener("submit",function(e){
 e.preventDefault();

})
