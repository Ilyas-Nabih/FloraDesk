let plants = [];
const formulaire = document.getElementById("plant-form")



function KPI(list){
  let reference = 0;
  let prixTotal = 0;
  let quantiteTotal = 0;
  let stockCritique = 0;
  const p = document.getElementById("ref-article")
  reference = list.filter((plant) => (plant.quantity !== 0) )
  p.textContent = reference.length + " Référence"

  const p2 = document.getElementById("quant-article")
  
  quantiteTotal = list.reduce((sum, plant) => sum + plant.quantity, 0);
  console.log(quantiteTotal)
  p2.textContent = quantiteTotal + " Unité"
  
  const p3 = document.getElementById("prix-tot-article");
  prixTotal = list.reduce((sum, plant) => sum + plant.quantity * plant.price, 0);
  p3.textContent = prixTotal.toFixed(2) + " DH"

  const p4 = document.getElementById("sto-crit-article");
  stockCritique = list.filter((plant) => plant.quantity <= 5).length;
  p4.textContent = stockCritique + " Plante"
}


function afficherCarte() {
  const conteneur = document.getElementById("conteneur")
  conteneur.innerHTML = ""

  plants.forEach((plant)=>{
    
    const article = document.createElement("article")
    article.classList.add("flex", "flex-col", "gap-3", "rounded-xl", "border", "border-[#DDE3D6]", "bg-white", "p-4")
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
    span1.classList.add("shrink-0", "rounded-full", "bg-[#E3F1E6]","border","border-[#9fcfa9]", "px-2.5", "py-0.5", "text-xs", "font-semibold", "text-[#1F5A31]", "mt-1")
    span1.textContent = "En stock"
    
    if (plant.quantity <= 5) {
      span1.className = "rounded-full border border-[#B45309] bg-red-100 px-2.5 py-0.5 text-xs font-semibold text-[#8A3B04]"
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
    b2.textContent = `  ${totalPrix.toFixed(2)} DH`
    span3.append(b2)
    div2.appendChild(span3)
  })
  KPI(plants)
}

formulaire.addEventListener("submit", ajouterPlante);

function ajouterPlante(event) {
  event.preventDefault();
  const nom = document.getElementById("name").value.trim();
  const genre = document.getElementById("category").value;
  const prix = document.getElementById("price").value.trim().replace(",", ".");
  const quantite = document.getElementById("quantity").value.trim();
  const image = document.getElementById("image").value.trim();
  
  const nouvPlante = {
    "id": "plt-" + (plants.length + 1),
    "name": nom,
    "category": genre,
    "quantity": Number(quantite),
    "price": Number(prix),
    "image": `${image}`,
  };
  plants.push(nouvPlante);
  console.log(nouvPlante)
  afficherCarte(plants);
  formulaire.reset();
}

async function fetchPlants() {
  try {
    const response = await fetch("js/plants.json");
    if (!response.ok) {
      throw new Error(`Could not fetch data (HTTP ${response.status})`);
    }

    const data = await response.json();
    plants = data.plants;
    afficherCarte()
    console.log(plants);
  } catch (error) {
    console.error("Failed to fetch plants:", error);
  }
}

fetchPlants();
