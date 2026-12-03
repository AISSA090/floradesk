let plants = [];

export function loadSavedPlants() {
  const saved = localStorage.getItem("floradesk_plants");
  if (saved) {
    plants = JSON.parse(saved);
    return plants;
  }
  return null;
}

export function setplants(data) {
  plants = [...data];
  localStorage.setItem("floradesk_plants", JSON.stringify(plants));
  return plants;
}

export function getallplants() {
  return plants;
}

export function totalplants() {
  return getallplants().length;
}

export function allplants() {
  let counter = 0;
  getallplants().forEach((plant) => {
    counter += Number(plant.quantity);
  });
  return counter;
}

export function totalprice() {
  return getallplants().reduce((total, plant) => {
    return total + Number(plant.price) * Number(plant.quantity);
  }, 0);
}

export function addPlant(plantData) {
  const lastId = plants.length > 0 ? Number(plants[plants.length - 1].id.slice(4)) : 0;
  const newPlant = {
    id: `plt-${lastId + 1}`,
    ...plantData,
  };
  plants.push(newPlant);
  localStorage.setItem("floradesk_plants", JSON.stringify(plants));
  return newPlant;
}

export function deletePlant(id) {
  plants = plants.filter((p) => p.id !== id);
  localStorage.setItem("floradesk_plants", JSON.stringify(plants));
}

export function updatePlant(id, updatedData) {
  const index = plants.findIndex((p) => p.i   d === id);
  if (index !== -1) {
    plants[index] = { ...plants[index], ...updatedData };
    localStorage.setItem("floradesk_plants", JSON.stringify(plants));
  }
}