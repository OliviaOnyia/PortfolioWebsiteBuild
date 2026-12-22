//get the gallery name from the HTML body
const galleryName = document.body.dataset.gallery;
console.log(galleryName);

//get the gallery data
const currentGallery = galleries[galleryName];
console.log(currentGallery);

//get HTML elements
const thumbnailGrid = document.querySelector(".thumbnail-grid");

const mainImage = document.getElementById("main-image");

//make sure the gallery exists
if (!currentGallery){
    console.error("Gallery not found:",galleryName);
}

//build thumbnails
currentGallery.forEach((item, index) => {

    const img = document.createElement("img");

    img.src = item.thumb;
    img.alt = item.title;

    img.classList.add("thumb");

    img.dataset.full = item.full;

    thumbnailGrid.appendChild(img);

    //set the first image
       if(index === 0){

        mainImage.src = item.full;
        mainImage.alt = item.title;

    }

    //thumbnail click
    img.addEventListener("click", () => {

    mainImage.src = item.full;
    });

 
});