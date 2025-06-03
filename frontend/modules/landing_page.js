import config from "../conf/index.js";

async function init() {
  console.log('init')
  //Fetches list of all cities along with their images and description
  let cities = await fetchCities();

  //Updates the DOM with the cities
  cities.forEach((key) => {
    addCityToDOM(key.id, key.city, key.description, key.image);
  });
}

//Implementation of fetch call
async function fetchCities() {
  // TODO: MODULE_CITIES
  // 1. Fetch cities using the Backend API and return the data
  try{
    const results= await fetch(config.backendEndpoint+"/cities")
    const data = await results.json();
    return data


  }catch(e){
    return null;
  }

}

//Implementation of DOM manipulation to add cities
function addCityToDOM(id, city, description, image) {
  // TODO: MODULE_CITIES
  // 1. Populate the City details and insert those details into the DOM
  const tile=document.createElement('div')
  tile.className="col-6 col-lg-3 mb-3"
  tile.innerHTML=`<a href="pages/adventures/?city=${id}" id="${id}">
  <div class="tile">
    <div class="text-center tile-text">
      <h5>${city}</h5>
      <p>${description}</p>
    </div>

     <img class="img-responsive" src="${image}"/>
  </div>
</a>`

  document.getElementById('data').append(tile)
}

export { init, fetchCities, addCityToDOM };
