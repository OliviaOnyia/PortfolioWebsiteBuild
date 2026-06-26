// TECHNICAL ART PROJECTS
const projects = {
    pythonTools: [
        "PythonToolDev.html",
        "PythonToolDev2.html"
    ],

    blueprints: [
        "UnrealBluePrints.html",
        "UnrealBluePrints2.html"
    ],

    fullProjects: [ 
        "FullProjects.html",
        "FullProjects2.html"
    ]
};

//---------
// get current page
//---------
const currentpage =
    window.location.pathname.split("/").pop();

//------
// get project group
//------
const projectGroup =
    document.body.dataset.projectGroup;

// get that specific array
const projectList =
    projects[projectGroup];

//--------
// find current project
//-------
const currentIndex =
    projectList.indexOf(currentpage);

//buttons
const previousButton =
    document.getElementById("previous-project");

const nextButton =
    document.getElementById("next-project");

//----------
// previous button
//-------
if (currentIndex > 0) {
    previousButton.href =
        projectList[currentIndex -1];
} 
else {
    previousButton.style.opacity = ".3";

    previousButton.style.pointerEvents ="none";
}

//----------
//next button 
//-------
if (currentIndex < projectList.length -1){

    nextButton.href =
        projectList[currentIndex + 1];
}
else {
    nextButton.style.opacity =".3";
    nextButton.style.pointerEvents = "none";
}


// 3D ART PROJECTS
const artistProjects = [
    "forest_scene.html",
    "castle_ruins.html",
    "creature_sculpt.html"
];


