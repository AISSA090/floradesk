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
  const index = plants.findIndex((p) => p.id === id);
  if (index !== -1) {
    plants[index] = { ...plants[index], ...updatedData };
    localStorage.setItem("floradesk_plants", JSON.stringify(plants));
  }
}
export function searchtrifilter(category, search, tri) {
  let result = [...plants];

  if (category !== "") {
    result = result.filter((plant) => plant.category === category);
  }
  const searched  = search.trim().toLowerCase();
  if (searched !== "") {
    result = result.filter((plant) => plant.name.toLowerCase().includes(searched));
  }
  if (tri === "name-asc") {
    result.sort((a, b) => a.name.localeCompare(b.name));
  } else if (tri === "name-desc") {
    result.sort((a, b) => b.name.localeCompare(a.name));
  } else if (tri === "price-asc") {
    result.sort((a, b) => a.price - b.price);
  } else if (tri === "price-desc") {
    result.sort((a, b) => b.price - a.price);
  } else if (tri === "stock-asc") {
    result.sort((a, b) => a.quantity - b.quantity);
  } else if (tri === "stock-desc") {
    result.sort((a, b) => b.quantity - a.quantity);
  }

  return result;
}