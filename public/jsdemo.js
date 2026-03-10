import

"use strict";

const styleSwitch = document.getElementById("styleSwitch");
const stylesheet = document.getElementById("pagestyle");

styleSwitch.addEventListener("click", function(){

if(stylesheet.getAttribute("href") === "basestyle.css"){
stylesheet.setAttribute("href","cssdemo.css");
}
else{
stylesheet.setAttribute("href","basestyle.css");
}

// Experience Question Function

document.getElementById("calcBtn").addEventListener("click", function () {
    const years = Number(document.getElementById("years").value);
    const projects = Number(document.getElementById("projects").value);
    const result = document.getElementById("skillResult");

    // Reset styles
    result.style.color = "";
    result.style.fontWeight = "bold";

    if (years < 0 || projects < 0) {
        result.textContent = "Values cannot be negative.";
        result.style.color = "red";
        return;
    }

    const score = (years * 2) + (projects * 3);
    let level = "";
    let colour = "";

    if (score < 10) {
        level = "Beginner";
        colour = "#d9534f"; // red
    } else if (score < 25) {
        level = "Intermediate";
        colour = "#f0ad4e"; // amber
    } else if (score < 40) {
        level = "Advanced";
        colour = "#5bc0de"; // blue
    } else {
        level = "Expert";
        colour = "#5cb85c"; // green
    }

    result.textContent = `Skill Level: ${level} (Score: ${score})`;
    result.style.color = colour;
});
// Idea generator
document.getElementById("ideaBtn").addEventListener("click", generateIdea);

function generateIdea() {
    const ideas = [
        "Build and structure a personal portfolio website",
        "Create a simple password manager",
        "Develop a to do list app with local storage",
        "Make a weather dashboard using an API",
        "Design a network topology visualizer",
        "Create a cybersecurity quiz game" 
    ];

    const randomIdea = ideas[Math.floor(Math.random() * ideas.length)];
    document.getElementById("ideaOutput").textContent = randomIdea;
}

});