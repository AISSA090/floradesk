
 export function displayplants(data){
    const  plants=document.getElementById("plants-grid")
    plants.replaceChildren();
   if (!plants || plants.length === 0) {
        const emptyMsg = document.createElement("p");
        emptyMsg.className = "col-span-full text-center text-slate-500 py-8";
        emptyMsg.textContent = "Aucune plante trouvée.";
        grid.appendChild(emptyMsg);
        return;
    }
    data.forEach(plant => {
        const card=document.createElement("article")
        card.className = "bg-white rounded-xl border border-stone-200 overflow-hidden shadow-sm flex flex-col";
        const img=document.createElement("img")
        img.src = plant.image;
        img.alt = plant.name;
        img.className = "w-full h-40 object-cover";

        const body = document.createElement("div");
        body.className = "p-4 flex-1 flex flex-col justify-between gap-3";

        const title = document.createElement("h3");
        title.className = "font-semibold text-slate-900";
        title.textContent = plant.name;

        const details = document.createElement("p");
        details.className = "text-xs text-slate-600";
        details.textContent = `${plant.category} • ${plant.price} DH • Stock : ${plant.quantity}`;
        body.append(title,details)
        if (Number(plant.quantity)<=5){
            const badge = document.createElement("span");
            badge.className = "inline-block w-fit text-[11px] font-medium bg-red-100 text-red-700 px-2 py-0.5 rounded-full";
            badge.textContent = "Stock critique";
            body.appendChild(badge);
        }
        const actions = document.createElement("div");
        actions.className = "flex gap-2 pt-2 border-t border-stone-100";

        const editBtn = document.createElement("button");
        editBtn.type = "button";
        editBtn.dataset.id = plant.id;
        editBtn.dataset.action = "edit";
        editBtn.className = "text-xs px-2.5 py-1 rounded bg-amber-100 text-amber-800";
        editBtn.textContent = "Modifier";

        const deleteBtn = document.createElement("button");
        deleteBtn.type = "button";
        deleteBtn.dataset.id = plant.id;
        deleteBtn.dataset.action = "delete";
        deleteBtn.className = "text-xs px-2.5 py-1 rounded bg-red-100 text-red-700";
        deleteBtn.textContent = "Supprimer";

        actions.append(editBtn, deleteBtn);
        body.appendChild(actions);
        card.append(img, body);
        plants.appendChild(card);
    });
 }
 export function renderKPIs(species, units, total) {
  document.getElementById("especs-stock").textContent = species;
  document.getElementById("total-plants").textContent = units;
  document.getElementById("estimated-value").textContent = `${total} DH`;
}