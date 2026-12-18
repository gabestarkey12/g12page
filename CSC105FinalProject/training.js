const drills = [
    {
        name: "Short Sprints",
        category: "speed",
        description: "Perform short explosive sprints over 10 to 20 meters. Focus on accelerating quickly and maintaining good sprinting form.",
        image: "images/sprints.jpg",
        alt: "Soccer player sprinting on a field"
    },

    {
        name: "Hill Sprints",
        category: "speed",
        description: "Sprint uphill over a short distance to challenge acceleration and lower-body power. Walk back down to recover.",
        image: "images/hillsprints.jpg",
        alt: "Athlete sprinting up a grassy hill"
    },

    {
        name: "Agility Ladder",
        category: "agility",
        description: "Use different footwork patterns through an agility ladder to improve coordination, foot speed, and body control.",
        image: "images/ladder.jpg",
        alt: "Soccer player practicing with an agility ladder"
    },

    {
        name: "Hurdle Jumps",
        category: "agility",
        description: "Jump over a series of low hurdles with controlled landings. Focus on quick ground contact and explosive movement.",
        image: "images/hurdles.jpg",
        alt: "Athlete jumping over training hurdles"
    },

    {
        name: "Romanian Deadlifts",
        category: "strength",
        description: "Strengthen the hamstrings and glutes using a controlled hip-hinge movement. Focus on technique throughout each repetition.",
        image: "images/deadlifts.jpg",
        alt: "Athlete performing a Romanian deadlift"
    },

    {
        name: "Hip Thrusts",
        category: "strength",
        description: "Build glute strength and hip extension power using controlled repetitions.",
        image: "images/hipthrust.jpg",
        alt: "Athlete performing a hip thrust"
    },

    {
        name: "One-on-One Defending",
        category: "defense",
        description: "Practice staying balanced, keeping an appropriate distance, and guiding an attacking player away from dangerous areas.",
        image: "images/defending.jpg",
        alt: "Soccer players competing for possession"
    },

    {
        name: "Defensive Footwork",
        category: "defense",
        description: "Practice lateral shuffling, backpedaling, and changing direction while maintaining a balanced defensive stance.",
        image: "images/footwork.jpg",
        alt: "Soccer player practicing defensive movement"
    }
];



const drillContainer = document.getElementById("drillContainer");
const filterButtons = document.querySelectorAll(".filter-button");
const noResults = document.getElementById("noResults");



function displayDrills(category) {

    drillContainer.innerHTML = "";

    let drillsFound = 0;

    for (let i = 0; i < drills.length; i++) {

        if (category === "all" || drills[i].category === category) {

            drillsFound++;

            const card = document.createElement("div");
            card.className = "drill-card";

            const image = document.createElement("img");
            image.src = drills[i].image;
            image.alt = drills[i].alt;

            const heading = document.createElement("h3");
            heading.textContent = drills[i].name;

            const categoryText = document.createElement("p");
            categoryText.className = "drill-category";
            categoryText.textContent = drills[i].category;

            const description = document.createElement("p");
            description.textContent = drills[i].description;

            card.appendChild(image);
            card.appendChild(heading);
            card.appendChild(categoryText);
            card.appendChild(description);

            drillContainer.appendChild(card);
        }
    }

    if (drillsFound === 0) {
        noResults.textContent = "No drills found.";
    } else {
        noResults.textContent = "";
    }
}



for (let i = 0; i < filterButtons.length; i++) {

    filterButtons[i].addEventListener("click", function() {

        const selectedCategory = filterButtons[i].getAttribute("data-category");

        displayDrills(selectedCategory);

		for (let j = 0; j < filterButtons.length; j++) {
		filterButtons[j].classList.remove("active-filter");
		filterButtons[j].setAttribute("aria-pressed", "false");
		}

		filterButtons[i].classList.add("active-filter");

		filterButtons[i].setAttribute("aria-pressed", "true");

    });
}



displayDrills("all");
