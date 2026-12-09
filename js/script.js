let plants = [];
const formulaire = document.getElementById("plant-form")
let idmodification = null;


function KPI(list){
  let reference = 0;
  let prixTotal = 0;
  let quantiteTotal = 0;
  let stockCritique = 0;
  const p = document.getElementById("ref-article")
  reference = list.filter((plant) => (plant.quantity !== 0))
  p.textContent = reference.length + " Référence"

  const p2 = document.getElementById("quant-article")

  quantiteTotal = list.reduce((sum, plant) => sum + plant.quantity, 0);
  console.log(quantiteTotal)
  p2.textContent = quantiteTotal + " Unité"

  const p3 = document.getElementById("prix-tot-article");
  prixTotal = list.reduce((sum, plant) => sum + plant.quantity * plant.price, 0);
  p3.textContent = prixTotal.toFixed(2).replace(".", ",") + " DH"

  const p4 = document.getElementById("sto-crit-article");
  stockCritique = list.filter((plant) => plant.quantity <= 5).length;
  p4.textContent = stockCritique + " Plante"
}



function afficherCarte(list) {
  const conteneur = document.getElementById("conteneur")
  conteneur.innerHTML = ""

  list.forEach((plant) => {

    const article = document.createElement("article")
    article.classList.add("flex", "flex-col", "gap-3", "rounded-xl", "border", "border-[#DDE3D6]", "bg-white", "p-4", "hover:border", "hover:border-green-600")
    conteneur.appendChild(article)

    const img = document.createElement("img")
    img.classList.add("h-[200px]", "w-full", "rounded-[8px]")
    img.src = `${plant.image}`
    article.appendChild(img)

    const div1 = document.createElement("div")
    div1.classList.add("flex", "items-start", "justify-between", "gap-2")
    article.appendChild(div1)

    const h2 = document.createElement("h2")
    h2.classList.add("text-lg", "font-bold")
    h2.textContent = plant.name
    div1.appendChild(h2)

    const span1 = document.createElement("span")
    span1.classList.add("shrink-0", "rounded-full", "bg-[#E3F1E6]", "border", "border-[#9fcfa9]", "px-2.5", "py-0.5", "text-xs", "font-semibold", "text-[#1F5A31]", "mt-1")
    span1.textContent = "En stock"

    if (plant.quantity <= 5) {
      span1.className = "rounded-full border border-[#B45309] bg-red-100 px-2.5 py-0.5 text-xs font-semibold text-[#8A3B04] shrink-0 mt-1"
      span1.textContent = "Stock critique"
    }
    div1.appendChild(span1)

    const p = document.createElement("p")
    p.textContent = plant.category
    p.classList.add("text-sm", "text-[#4A5B4E]")
    article.appendChild(p)

    const div2 = document.createElement("div")
    div2.classList.add("flex", "items-center", "justify-between", "gap-2", "text-sm")
    article.appendChild(div2)

    const span2 = document.createElement("span")
    const b1 = document.createElement("b")
    b1.textContent = `${plant.quantity}`
    span2.append(b1, " unités")
    div2.appendChild(span2)

    const span3 = document.createElement("span")
    span3.textContent = `${plant.price} DH / unité`
    const b2 = document.createElement("b")
    let totalPrix = plant.price * plant.quantity;
    b2.textContent = `  ${totalPrix.toFixed(2).replace(".", ",")} DH`
    span3.append(b2)
    div2.appendChild(span3)

    const div3 = document.createElement("div")
    div3.className = "mt-auto flex items-center justify-between border-t border-[#DDE3D6] pt-1"
    article.appendChild(div3)

    const modifierBtn = document.createElement("button")
    modifierBtn.className = "h-11 px-2 text-sm font-semibold text-[#03a85b] border border-[#2F6B3F] rounded-full px-8 hover:bg-[#03a85b] hover:text-white hover:border-[#03a85b] mt-2"
    modifierBtn.textContent = "Modifier"
    modifierBtn.addEventListener("click", (e) => {
      e.preventDefault();
      modifierPlante(plant.id)
    })
    div3.appendChild(modifierBtn)

    const supprimerBtn = document.createElement("button")
    supprimerBtn.className = "h-11 px-2 text-sm font-semibold text-[#9B1C1C] border border-[#9B1C1C] rounded-full px-6 hover:bg-[#9B1C1C] hover:text-white mt-2"
    supprimerBtn.textContent = "Supprimer"
    supprimerBtn.addEventListener("click", () => {
      if (confirm(`voulez-vous vraiment supprimer ${plant.name}`)) {
        supprimerPlante(plant.id)
      }
    })

    div3.appendChild(supprimerBtn)
  })

}

formulaire.addEventListener("submit", ajouterPlante);

function validationDesChamps(event) {
  let valid = true;
  const champ = event ? event.target : null;

  const validName = /^[\p{L}' ]{2,50}$/u;
  const validQuantity = /^\d+$/;
  const validPrice = /^\d+([.,]\d{1,2})?$/;
  const validURL = /^$|^https?:\/\/\S+\.\S+$/i;

  const nom = document.getElementById("name");
  const quantite = document.getElementById("quantity");
  const prix = document.getElementById("price");
  const image = document.getElementById("image");

  const nomErreur = document.getElementById("name-error");
  const quantiteErreur = document.getElementById("quantity-error");
  const prixErreur = document.getElementById("price-error");
  const imageErreur = document.getElementById("image-error");

  if (!champ || champ === nom) {
    if (validName.test(nom.value.trim())) {
      nom.setAttribute("aria-invalid", "false");
      nomErreur.textContent = "";
      nomErreur.classList.add("hidden");
    } else {
      nom.setAttribute("aria-invalid", "true");
      nomErreur.textContent = "Le nom doit contenir entre 2 et 50 caractères.";
      nomErreur.classList.remove("hidden");
      valid = false;
    }
  }

  if (!champ || champ === quantite) {
    if (validQuantity.test(quantite.value.trim())) {
      quantite.setAttribute("aria-invalid", "false");
      quantiteErreur.textContent = "";
      quantiteErreur.classList.add("hidden");
    } else {
      quantite.setAttribute("aria-invalid", "true");
      quantiteErreur.textContent = "Entrez un nombre entier, 0 ou plus.";
      quantiteErreur.classList.remove("hidden");
      valid = false;
    }
  }

  if (!champ || champ === prix) {
    const valeurPrix = prix.value.trim().replace(",", ".");
    if (validPrice.test(valeurPrix) && Number(valeurPrix) > 0) {
      prix.setAttribute("aria-invalid", "false");
      prixErreur.textContent = "";
      prixErreur.classList.add("hidden");
    } else {
      prix.setAttribute("aria-invalid", "true");
      prixErreur.textContent = "Prix invalide, ex. 12,90.";
      prixErreur.classList.remove("hidden");
      valid = false;
    }
  }

  if (!champ || champ === image) {
    if (validURL.test(image.value.trim())) {
      image.setAttribute("aria-invalid", "false");
      imageErreur.textContent = "";
      imageErreur.classList.add("hidden");
    } else {
      image.setAttribute("aria-invalid", "true");
      imageErreur.textContent = "Entrez un lien commençant par http:// ou https://";
      imageErreur.classList.remove("hidden");
      valid = false;
    }
  }

  return valid;
}

function reinitialiserFormulaire() {
  idmodification = null;
  formulaire.reset();

  document.getElementById("name").disabled = false;
  document.getElementById("image").disabled = false;
  document.getElementById("image").classList.remove("hidden");
  document.getElementById("img-label").classList.remove("hidden");
  document.getElementById("image-hint").classList.remove("hidden");
  document.getElementById("name-hint").classList.remove("hidden");
  document.getElementById("name-label").textContent = "Nom *";


  document.getElementById("form-title").textContent = "Ajouter une plante";
  document.getElementById("sous-tit").classList.remove("hidden");
  document.getElementById("cancel-btn").classList.add("hidden");
  document.getElementById("name-error").classList.add("hidden");
  document.getElementById("quantity-error").classList.add("hidden");
  document.getElementById("price-error").classList.add("hidden");
  document.getElementById("image-error").classList.add("hidden");
  document.getElementById("sub-btn").textContent = "Ajouter";
}

document.getElementById("cancel-btn").addEventListener("click", (e) => {
  e.preventDefault();
  reinitialiserFormulaire();
});

function ajouterPlante(event) {
  event.preventDefault();
  const nom = document.getElementById("name");
  const genre = document.getElementById("category");
  const prix = document.getElementById("price");
  const quantite = document.getElementById("quantity");
  const image = document.getElementById("image");

  if (!validationDesChamps(nom, prix, quantite, image)) return;
  
  if (idmodification) {
    const plant = plants.find((item) => item.id === idmodification);
    if (plant) {
      plant.category = genre.value;
      plant.price = Number(prix.value.trim().replace(",", "."));
      plant.quantity = Number(quantite.value.trim());
    }
    reinitialiserFormulaire();
    afficherCarte();            
    alert("La plante a été modifiée avec succès !");
  } else {
    const nouvPlante = {
      id: "plt-" + Date.now(),
      name: nom.value.trim(),
      category: genre.value,
      quantity: Number(quantite.value.trim()),
      price: Number(prix.value.trim().replace(",", ".")),
      image: `${image.value.trim()}` || "https://placehold.co/600x400" ,
    };
    plants.push(nouvPlante);
    afficherCarte();            
    alert("La plante a été ajoutée avec succès !");
  }

  appliquerTout();          
  KPI(plants);
  filtrerParCategorie(plants);
}


function supprimerPlante(id) {
  plants = plants.filter((p) => p.id !== id);
  appliquerTout();          
  KPI(plants);
}

function rechercherPlante() {
  const rechercheInput = document.getElementById("search")
  rechercheInput.addEventListener("input", appliquerTout);   
}

function filtrerParCategorie(plantes) {
  const filtreInput = document.getElementById("category-filter");

  plantes.forEach((plante) => {
    const option = document.createElement("option");
    option.textContent = `${plante.category}`;
    option.value = `${plante.category}`;

    let bool = true;
    document.querySelectorAll("#category-filter option").forEach((elem) => {
      if (plante.category === elem.value) {
        bool = false;
      }
    });

    if (bool) {
      filtreInput.appendChild(option);
    }
  });

  filtreInput.addEventListener("change", appliquerTout);     
}




function trierPlantes(list, critere) {
  const copie = [...list];
  switch (critere) {
    case "name-asc":      return copie.sort((a, b) => a.name.localeCompare(b.name, "fr"));
    case "name-desc":     return copie.sort((a, b) => b.name.localeCompare(a.name, "fr"));
    case "price-asc":     return copie.sort((a, b) => a.price - b.price);
    case "price-desc":    return copie.sort((a, b) => b.price - a.price);
    case "quantity-asc":  return copie.sort((a, b) => a.quantity - b.quantity);
    case "quantity-desc": return copie.sort((a, b) => b.quantity - a.quantity);
    default:              return copie;
  }
}


function reinitialiserFiltres() {
  document.getElementById("search").value = "";
  document.getElementById("category-filter").value = "";
  document.getElementById("sort").value = "";

  appliquerTout();
}
document.getElementById("reset-btn").addEventListener("click", reinitialiserFiltres);


function appliquerTout() {
  const recherche = document.getElementById("search").value.trim().toLowerCase();
  const categorie = document.getElementById("category-filter").value;
  const critere = document.getElementById("sort").value;

  let resultat = plants.filter((plant) =>
    plant.name.toLowerCase().includes(recherche) &&
    (categorie === "" || plant.category === categorie)
  );

  resultat = trierPlantes(resultat, critere);
  afficherCarte(resultat);
}


function supprimerPlante(id) {
  plants = plants.filter((p) => p.id !== id);
  afficherCarte(plants);
  KPI(plants);
}


function modifierPlante(id) {
  const nomErreur = document.getElementById("name-error");
  const quantiteErreur = document.getElementById("quantity-error");
  const prixErreur = document.getElementById("price-error");
  const imageErreur = document.getElementById("image-error");
  nomErreur.classList.add("hidden");
  quantiteErreur.classList.add("hidden");
  prixErreur.classList.add("hidden");
  imageErreur.classList.add("hidden");
  formulaire.reset();
  const plant = plants.find((item) => item.id === id);
  if (!plant) return;

  const nom = document.getElementById("name");
  const genre = document.getElementById("category");
  const prix = document.getElementById("price");
  const quantite = document.getElementById("quantity");
  const image = document.getElementById("image");
  const ajoutBtn = document.getElementById("sub-btn");
  const annulerBtn = document.getElementById("cancel-btn");
  const ajoutTitre = document.getElementById("form-title");
  const sousTit = document.getElementById("sous-tit"); 
  const imgLabel = document.getElementById("img-label");
  const imgHint = document.getElementById("image-hint");
  const nameHint = document.getElementById("name-hint");
  const nameLabel = document.getElementById("name-label");

  idmodification = plant.id;


  nom.disabled = true;
  image.disabled = true;
  image.classList.add("hidden");
  imgLabel.classList.add("hidden");
  imgHint.classList.add("hidden");
  nameHint.classList.add("hidden");
  nameLabel.textContent = "Nom";

  
  ajoutTitre.textContent = "Modification";
  sousTit.classList.add("hidden");
  annulerBtn.classList.remove("hidden");
  ajoutBtn.textContent = "Enregistrer";


  nom.value = plant.name;
  genre.value = plant.category;
  prix.value = plant.price;
  quantite.value = plant.quantity;
}



async function fetchPlants() {
  try {
    const response = await fetch("js/plants.json");
    if (!response.ok) {
      throw new Error(`on n'a pas pu fetcher les donnees (HTTP ${response.status})`);
    }

    const data = await response.json();
    plants = data.plants;
    appliquerTout()
    rechercherPlante(plants)
    KPI(plants)
    filtrerParCategorie(plants)
    console.log(plants);
  } catch (error) {
    console.error("Failed to fetch plants:", error);
  }
}

fetchPlants();


const city = document.querySelector("#city")
const Ville = document.querySelector("#Ville")
const temperature = document.getElementById("temperature")
const meteoDetails = document.getElementById("meteo-details")
const conseilArrosage = document.getElementById("conseil-arrosage")


function conseil(temp) {
  if (temp >= 35) return "Chaleur extrême : arrosez tôt le matin et en soirée, et ombrez les jeunes plants."
  if (temp >= 30) return "Forte chaleur : arrosez tôt le matin ou en soirée."
  if (temp >= 20) return "Température douce : maintenez votre arrosage habituel."
  if (temp > 5)   return "Temps frais : réduisez l'arrosage, le sol sèche moins vite."
  return "Risque de froid : arrosez peu, en milieu de journée, et protégez les plantes sensibles."
}

async function fetchMeteo(city) {
  if (!city) {
    Ville.textContent = "";
    temperature.textContent = "-- °C"
    meteoDetails.textContent = ""
    conseilArrosage.textContent = ""
    return;
  }

  try {
    Ville.textContent = "Chargement…"
    meteoDetails.textContent = "Chargement…"
    temperature.textContent = "Chargement…"
    conseilArrosage.textContent = "Chargement…"
    const response = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=fr&format=json&countryCode=MA`
    );
    const data = await response.json();

    if (!data.results || data.results.length === 0) {
      Ville.textContent = "Ville introuvable";
      return;
    }

    
  const { latitude, longitude } = data.results[0]

  console.log(latitude);
  console.log(longitude)

    

    Ville.textContent = `${data.results[0].name} · ${data.results[0].country}`;

  

       const response2 = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m,precipitation,weather_code,relative_humidity_2m`)
       
       const data2 = await response2.json()
       
       
      const current  =  data2.current

      console.log(current);

      const {temperature_2m, wind_speed_10m, relative_humidity_2m, precipitation} = current
      console.log(temperature_2m);
      console.log(wind_speed_10m);
      console.log(relative_humidity_2m);
      console.log(precipitation);

      temperature.textContent = `${temperature_2m} °C`
      meteoDetails.textContent = `Vent : ${wind_speed_10m} km/h · Humidité : ${relative_humidity_2m}% · Pluie : ${precipitation} mm`
      conseilArrosage.textContent = conseil(temperature_2m)
 
      // const {} = current
      
       

  
  } catch (error) {
    console.error(error);
    Ville.textContent = "Erreur de connexion";
    meteoDetails.textContent = ""
    temperature.textContent = ""
    conseilArrosage.textContent = ""
  }

 
}
city.addEventListener("change", () => {
  fetchMeteo(city.value);
});