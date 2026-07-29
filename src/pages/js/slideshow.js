// Get every slide in the hero banner
const slides = document.querySelectorAll(".slide");

let currentSlide = 0;

// Show one slide
function showSlide(index){

    slides.forEach(slide => {

        slide.classList.remove("active");

        // Pause any videos
        if(slide.tagName === "VIDEO"){

            slide.pause();
            slide.currentTime = 0;

        }

    });

    // Select the active slide
    const activeSlide = slides[index];

    activeSlide.classList.add("active");

    // Play video if this slide is a video
    if(activeSlide.tagName === "VIDEO"){

        activeSlide.play();

    }

}

// Move to next slide
function nextSlide(){

    currentSlide++;

    if(currentSlide >= slides.length){

        currentSlide = 0;

    }

    showSlide(currentSlide);

}

// When a video finishes, move to the next slide
slides.forEach(slide => {

    if(slide.tagName === "VIDEO"){

        slide.addEventListener("ended", nextSlide);

    }

});

// Start the slideshow
showSlide(currentSlide);

// Only auto-advance images
setInterval(() => {

    if(slides[currentSlide].tagName !== "VIDEO"){

        nextSlide();

    }

}, 5000);






// //get everyslide in the hero banner
// const slides = document.querySelectorAll(".slide");

// let currentSlide =0;

// //shows active adn inactive
// function showSlide(index){
//     slides.forEach(slide => {
//         slide.classList.remove("active");
//         //pause any videos
//         if(slide.tagName === "VIDEO"){
//             slide.pause();
//             slide.currentTime = 0;
//         }

//     });

    
//     slides[index].classList.add("active");
// } 

//  const activeSlide = slides[index];
//  activeSlide.classList.add("active");

//  //if the active slide is a video..
//  if(activeSlide.tagName === "VIDEO"){
//     activeSlide.play();
//  }

// //move to the next image
// function nextSlide(){
//     currentSlide++; 
//     if(currentSlide >= slides.length){
//         currentSlide = 0;
//     }
//     showSlide(currentSlide);

// } 

// //set the time length of slideshow
// setInterval(nextSlide,5000);


// const img = document.createElement("img");
// img.src = heroMedia.src;
// img.classList.add("slide");

// const video = document.createElement("video");
// video.src = heroMedia.src;
// video.classList.add("slide");
// video.autoplay = true;
// video.muted = true;
// video.loop = false;
// video.playsInline = true; 
// document.querySelector(".slides");



// const heroMedia =[
//     {
//         type:"image",
//         src:"images/HeroBanner/Screenshot 2025-12-13 234009.png"
//     },
//     {
//         type:"image",
//         src:"images/HeroBanner/WIP_Day02_Buoy_01.png"
//     },
//     {
//         type:"image",
//         src:"images/HeroBanner/WIP_Day02_Buoy_wireframe_01.png"
//     },
//     {
//         type:"video",
//         src:"videos/OceanWaterAndSunRayTesting.mp4"
//     },
//     {
//         type:"image",
//         src:"images/HeroBanner/WIP_Day03_Icicles_material.png"
//     }
// ];