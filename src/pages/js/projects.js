// TECHNICAL ART PROJECTS
const technicalProjects = [
    "water_shader.html",
    "terrain_generator.html",
    "hologram_effect.html",
    "procedural_foliage.html"
];

// 3D ART PROJECTS
const artistProjects = [
    "forest_scene.html",
    "castle_ruins.html",
    "creature_sculpt.html"
];

// Get current filename
const currentPage = window.location.pathname.split("/").pop();

let projectList = [];

// Determine which category we're in
if (document.body.classList.contains("technical-page")) {
    projectList = technicalProjects;
}
else if (document.body.classList.contains("artist-page")) {
    projectList = artistProjects;
}

//find current project
const currentIndex = projectList.indexOf(currentPage);

const previousButton = document.getElementById("previous-project");
const nextButton = document.getElementById("next-project");

//set previous button
if (currentIndex > 0) {

    previousButton.href = projectList[currentIndex - 1];

}
else {

    previousButton.style.opacity = "0.3";
    previousButton.style.pointerEvents = "none";

}

//set next button 
if (currentIndex < projectList.length - 1) {

    nextButton.href = projectList[currentIndex + 1];

}
else {

    nextButton.style.opacity = "0.3";
    nextButton.style.pointerEvents = "none";

}