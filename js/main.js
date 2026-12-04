import { getplants , gatmeteo} from "./api.js";
import {setplants,getallplants,totalplants,allplants,totalprice,addPlant,deletePlant,updatePlant,loadSavedPlants,searchtrifilter} from "./store.js";
import { displayplants , renderKPIs , renderWeather , showStatus } from "./ui.js";
function refreshUI() {
  displayplants(getallplants());
  renderKPIs(totalplants(), allplants(), totalprice());
}
async function affiche() {
    
    try {
        let data = loadSavedPlants();
        if (!data) {
          showStatus("app-status", "loading", "Chargement du catalogue...");
          const fetched = await getplants();
          data = setplants(fetched);
          showStatus("app-status", "success", "Catalogue chargé !");
        }
    } catch (error) {
        showStatus("app-status", "error", "Erreur : impossible de charger plants.json.");
    }
  displayplants(getallplants());
  renderKPIs(totalplants(), allplants(), totalprice());
}
const cityselection=document.getElementById("city-select")
async function updateWeather() {
  const [lat, lon] = cityselection.value.split(",");
  showStatus("weather-status", "loading", "Chargement de la météo...");

try {
      const weather = await gatmeteo(lat, lon);
      renderWeather(weather);
      
      showStatus("weather-status", "success", "Météo mise à jour !");
  } catch (error) {
    renderWeather(null)
    showStatus("weather-status", "error", "Erreur : météo indisponible.");
}
}
cityselection.addEventListener("change", updateWeather);
affiche();
updateWeather();
const nameinput=document.getElementById("plant-name")
const nameerror=document.getElementById("error-name")
const category=document.getElementById("plant-category")
const exposition=document.getElementById("plant-exposition")
const expositionerror=document.getElementById("error-exposition")
const  quantite=document.getElementById("quantite")
const  errorquantite=document.getElementById("error-quantite")
const prix=document.getElementById("Prix")
const errorprix=document.getElementById("error-prix")
const image=document.getElementById("url-image")
const errorimage=document.getElementById("error-image")
const form=document.getElementById("plant-form")
const plantsGrid = document.getElementById("plants-grid");
let editingId = null;
const nameregex=/^[a-zA-ZÀ-ÿ '-]{2,40}$/
const qtyRegex =/^[0-9]{1,}$/
const priceRegex =/^[0-9]{1,}(\.[0-9]{1,2})?$/
const urlRegex = /^https?:\/\/.{3,}$/
const deleteModal = document.getElementById("delete-modal");
const deleteModalText = document.getElementById("delete-modal-text");
const cancelDeleteBtn = document.getElementById("cancel-delete");
const confirmDeleteBtn = document.getElementById("confirm-delete");
let pendingDeleteId = null;

cancelDeleteBtn.addEventListener("click", () => {
  pendingDeleteId = null;
  deleteModal.close();
});

confirmDeleteBtn.addEventListener("click", () => {
  if (!pendingDeleteId) return;
  deletePlant(pendingDeleteId);
  if (editingId === pendingDeleteId) {
    editingId = null;
    form.reset();
  }
  pendingDeleteId = null;
  deleteModal.close();
  refreshUI();
});

plantsGrid.addEventListener("click", function (e) {
  const btn = e.target.closest("button[data-action]");
  if (!btn) return;
  
  const id = btn.dataset.id;
  
  if (btn.dataset.action === "delete") {
      const plant = getallplants().find((p) => p.id === id);
      if (!plant) return;
      pendingDeleteId = id;
      deleteModalText.textContent = `Voulez-vous vraiment supprimer "${plant.name}" ?`;
      deleteModal.showModal();
}

  if (btn.dataset.action === "edit") {
    const plant = getallplants().find((p) => p.id === id);
    if (!plant) return;

    editingId = id;
    nameinput.value = plant.name;
    category.value = plant.category;
    exposition.value = plant.exposition;
    quantite.value = plant.quantity;
    prix.value = plant.price;
    image.value = plant.image || "";
  }
});
form.addEventListener("submit", function (e) {
  e.preventDefault();
  let isValid = true;

  if (!nameregex.test(nameinput.value.trim())) {
    nameerror.textContent = "Nom invalide (2 à 40 lettres).";
    isValid = false;
  } else {
    nameerror.textContent = "";
  }

  if (exposition.value.trim() === "") {
    expositionerror.textContent = "Choisissez une exposition.";
    isValid = false;
  } else {
    expositionerror.textContent = "";
  }

  if (!qtyRegex.test(quantite.value.trim())) {
    errorquantite.textContent = "La quantité doit être un entier >= 0.";
    isValid = false;
  } else {
    errorquantite.textContent = "";
  }

  if (!priceRegex.test(prix.value.trim()) || Number(prix.value) <= 0) {
    errorprix.textContent = "Le prix doit être supérieur à 0.";
    isValid = false;
  } else {
    errorprix.textContent = "";
  }
const imgVal = image.value.trim();
  if (imgVal !== "" && !urlRegex.test(imgVal)) {
    errorimage.textContent = "URL invalide (doit commencer par http:// ou https://).";
    isValid = false;
  } else {
    errorimage.textContent = "";
  }

  if (!isValid) return;

  
  const newPlant = {
    name: nameinput.value.trim(),
    category: category.value,
    exposition: exposition.value,
    quantity: Number(quantite.value),
    price: Number(prix.value),
    image: image.value.trim()
  };
if (editingId) {
    updatePlant(editingId, newPlant);
    editingId = null;
  } else {
    addPlant(newPlant);
  }

  refreshUI();
  form.reset();
});
const cancelBtn = document.getElementById("button-annuler");

cancelBtn.addEventListener("click", function () {
  editingId = null;
  form.reset();
  nameerror.textContent = "";
  expositionerror.textContent = "";
  errorquantite.textContent = "";
  errorprix.textContent = "";
  errorimage.textContent = "";
});
 const searchiput=document.getElementById("search")
 const categoryselct =document.getElementById("categories")
 const  tri=document.getElementById("sort-select")
function searchoutput(){
    const filtered = searchtrifilter(categoryselct.value,searchiput.value,tri.value);
    displayplants(filtered)
}
categoryselct.addEventListener('change',searchoutput)
searchiput.addEventListener('input',searchoutput)
tri.addEventListener('change',searchoutput)