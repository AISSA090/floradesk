let plants=[];
export function setplants(data){
    plants=[...data];
    return plants;
}
export function getallplants(){return plants;}
export function totalplants(){
    const plants=getallplants();
    return plants.length
}
export function allplants(){
    const plants=getallplants();
    let counter=0;
    plants.forEach(plant => {
        counter+=Number(plant.quantity)
    });
    return counter
}
export function totalprice(){
  const plants=getallplants();
   return plants.reduce((total,plant)=>{
        return total +(Number(plant.price)*Number(plant.quantity))
    },0)
}