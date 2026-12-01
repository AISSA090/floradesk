export async function getplants() {
    try {
        const reponse= await fetch("./data/plants.json")
        if (!reponse.ok){
            throw new Error("failed to get the  data");
        }
         const data= await reponse.json();
         return data

    } catch (error) {
        throw error;
    }
 }  
