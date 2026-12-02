export async function getplants() {
    try {
        const reponse= await fetch("./data/plants.json")
        if (!reponse.ok){
            throw new Error("failed to get the  data");
        }
         const data= await reponse.json();
         return data.plants

    } catch (error) {
        throw error;
    }
 }  
 export async function gatmeteo(lat,lon) {
    let url=`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`
    try {
        const reponse= await fetch (url)
        if(!reponse.ok){
            throw new Error("failed to get the data")
        }
     const data= await reponse.json();
     return data.current_weather
    } catch (error) {
        throw error   
    }
 }
