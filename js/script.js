
let plants = []
async function fetchPlants(list) {
  try {
    const response = await fetch("https://simplonline-v3-prod.s3.eu-west-3.amazonaws.com/media/file/json/plants-6b0d32d85833e672994559.json");
    if (!response.ok) {
      
      throw new Error(`erreur could not fetch data ${response.status}`);
    
    }
    
    list = await response.json();
    
  } catch (error) {
    console.error("Failed to fetch plants:", error);
  }
}
fetchPlants(plants)
