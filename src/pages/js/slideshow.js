//get everyslide in the hero banner
const slides = document.querySelectorAll(".slide");

let currentSlide =0;

//shows active adn inactive
function showSlide(index){
    slides.forEach(slide => {
        slide.classList.remove("active");

    });

    slides[index].classList.add("active");
} 

//move to the next image
function nextSlide(){
    currentSlide++; 
    if(currentSlide >= slides.length){
        currentSlide = 0;
    }
    showSlide(currentSlide);

} 

//set teh time length of slideshow
setInterval(nextSlide,5000);