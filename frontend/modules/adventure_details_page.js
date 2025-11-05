import config from "../conf/index.js";

//Implementation to extract adventure ID from query params
function getAdventureIdFromURL(search) {
  // TODO: MODULE_ADVENTURE_DETAILS
  // 1. Get the Adventure Id from the URL
 return new URLSearchParams(search).get('adventure')
  // Place holder for functionality to work in the Stubs
  return null;

}
//Implementation of fetch call with a paramterized input based on adventure ID
async function fetchAdventureDetails(adventureId) {
  // TODO: MODULE_ADVENTURE_DETAILS
  // 1. Fetch the details of the adventure by making an API call
  try{
    const res = await fetch(`${config.backendEndpoint}/adventures/detail?adventure=${adventureId}`);
    const data=await res.json()
    return data;
  }catch(e){
     return null;
  }


  // Place holder for functionality to work in the Stubs
  return null;
}

//Implementation of DOM manipulation to add adventure details to DOM
function addAdventureDetailsToDOM(adventure) {
  // TODO: MODULE_ADVENTURE_DETAILS
  // 1. Add the details of the adventure to the HTML DOM

  document.getElementById("adventure-name").append(adventure.name);
  document.getElementById("adventure-subtitle").append(adventure.subtitle);


  for(var i=0;i<adventure.images.length;i++){

    var div=document.createElement("div");
    var img=document.createElement("img");

    img.setAttribute("class","activity-card-image");
    img.src=adventure.images[i];

    div.append(img);
    document.getElementById("photo-gallery").append(div);


   }
   document.getElementById("adventure-content").append(adventure.content);
}

//Implementation of bootstrap gallery component
function addBootstrapPhotoGallery(images) {
  // TODO: MODULE_ADVENTURE_DETAILS
  // 1. Add the bootstrap carousel to show the Adventure images
  document.getElementById('photo-gallery').innerHTML = `<div id="carouselExampleIndicators" class="carousel slide">
  <div class="carousel-indicators">
    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="0" class="active" aria-current="true" aria-label="Slide 1"></button>
    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="1" aria-label="Slide 2"></button>
    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="2" aria-label="Slide 3"></button>
  </div>
  <div class="carousel-inner"  id="carousel-inner">
  </div>
  <button class="carousel-control-prev" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="prev">
    <span class="carousel-control-prev-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Previous</span>
  </button>
  <button class="carousel-control-next" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="next">
    <span class="carousel-control-next-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Next</span>
  </button>
</div>`
  const carouselInner = document.getElementById('carousel-inner')
  images.forEach((imageSrc,i)=>{
    const div = document.createElement('div');
    div.className = `carousel-item${i===0 ? ' active': '' }`;
    div.innerHTML = `<img
    class="activity-card-image"  src=${imageSrc}/>`;
    carouselInner.append(div);
  });
}

//Implementation of conditional rendering of DOM based on availability
function conditionalRenderingOfReservationPanel(adventure) {
  // TODO: MODULE_RESERVATIONS
  // 1. If the adventure is already reserved, display the sold-out message.
    if (adventure.available) {
      // Show the reservation panel
      document.getElementById("reservation-panel-available").style.display = "block";
      document.getElementById("reservation-panel-sold-out").style.display = "none";
      document.getElementById("reservation-person-cost").innerHTML = adventure.costPerHead;
    } else {
      // Show the sold-out panel
      document.getElementById("reservation-panel-available").style.display = "none";
      document.getElementById("reservation-panel-sold-out").style.display = "block";
    }
  }


//Implementation of reservation cost calculation based on persons
function calculateReservationCostAndUpdateDOM(adventure, persons) {
  // TODO: MODULE_RESERVATIONS
  // 1. Calculate the cost based on number of persons and update the reservation-cost field
  document.getElementById('reservation-cost').textContent =adventure.costPerHead*persons;

}

function captureFormSubmit(adventure) {
  // TODO: MODULE_RESERVATIONS
  // 1. Capture the query details and make a POST API call using fetch() to make the reservation
  // 2. If the reservation is successful, show an alert with "Success!" and refresh the page. If the reservation fails, just show an alert with "Failed!".
  // name, date, person, adventure
  const Form=document.getElementById("myForm");

    Form.addEventListener("submit",async(e)=>{
      e.preventDefault();
    

    const data={
      name:Form.elements["name"].value,
      date:new Date(Form.elements["date"].value),
      person:Form.elements["person"].value,
      adventure:adventure["id"]
   }
   console.log(data);
   try{
     const url=config.backendEndpoint+"/reservations/new";

     const res=await fetch(url,{
       method:"POST",
      headers: {'Content-Type': 'application/json'},
       body:JSON.stringify(data)
     });
    alert("success");
    window.location.reload(); 

   }
   catch(error){
     console.log(error);
     alert("failed");

   }
  
 
});


}

//Implementation of success banner after reservation
function showBannerIfAlreadyReserved(adventure) {
  // TODO: MODULE_RESERVATIONS
  // 1. If user has already reserved this adventure, show the reserved-banner, else don't
  if(adventure.reserved){
    document.getElementById("reserved-banner").style.display="block";
  }
    else{
      document.getElementById("reserved-banner").style.display="none";
    }
}

export {
  getAdventureIdFromURL,
  fetchAdventureDetails,
  addAdventureDetailsToDOM,
  addBootstrapPhotoGallery,
  conditionalRenderingOfReservationPanel,
  captureFormSubmit,
  calculateReservationCostAndUpdateDOM,
  showBannerIfAlreadyReserved,
};
