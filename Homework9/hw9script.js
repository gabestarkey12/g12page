const treats = [
    {
        name: "Pumpkin Roll",
        description: "A delicious pumpkin cake rolled with a sweet cream cheese filling.",
        image: "pumpkinroll2.png",
        alt: "Pumpkin roll with cream cheese filling",
        link: "https://tatecooks.com/pumpkin-roll/"
    },
    {
        name: "Sweet Potato Pie",
        description: "A classic fall dessert made with sweet potatoes and warm spices.",
        image: "sweetpotatopie.png",
        alt: "Sweet potato pie",
        link: "https://theforkedspoon.com/sweet-potato-pie/"
    },
    {
        name: "Apple Pie",
        description: "A homemade pie filled with apples and cinnamon.",
        image: "applepie.png",
        alt: "Apple pie",
        link: "https://www.loveandlemons.com/apple-pie-recipe/"
    },
    {
        name: "Apple Cider Donuts",
        description: "Soft donuts made with apple cider and coated in cinnamon sugar.",
        image: "appleciderdonut.png",
        alt: "Apple cider donuts",
        link: "https://cheflindseyfarr.com/apple-cider-donut-recipe/"
    },
    {
        name: "Hot Cocoa",
        description: "A warm chocolate drink that is perfect for a cold fall day.",
        image: "hotcocoa.png",
        alt: "A cup of hot cocoa",
        link: "https://www.cookingclassy.com/hot-chocolate/"
    }
];

const treatList = document.getElementById("treatList");
const searchInput = document.getElementById("searchInput");
const searchButton = document.getElementById("searchButton");

function displayTreats() {
    for (let i = 0; i < treats.length; i++) {

        const treat = treats[i];

        const listItem = document.createElement("li");
        listItem.className = "photobox";

        const image = document.createElement("img");
        image.src = treat.image;
        image.alt = treat.alt;

        const treatInfo = document.createElement("div");
        treatInfo.className = "treat-info";

        const heading = document.createElement("h2");
        heading.textContent = treat.name;

        const description = document.createElement("p");
        description.textContent = treat.description;

        const recipeParagraph = document.createElement("p");
        const recipeLink = document.createElement("a");

        recipeLink.href = treat.link;
        recipeLink.textContent = "View Recipe";
        recipeLink.target = "_blank";

        recipeParagraph.appendChild(recipeLink);

        treatInfo.appendChild(heading);
        treatInfo.appendChild(description);
        treatInfo.appendChild(recipeParagraph);

        listItem.appendChild(image);
        listItem.appendChild(treatInfo);

        treatList.appendChild(listItem);
    }
}

function searchTreats() {
    const searchedString = searchInput.value.toLowerCase();

    for (let i = 0; i < treats.length; i++) {
        const treatName = treats[i].name.toLowerCase();
        const treatDescription = treats[i].description.toLowerCase();

        if (treatName.includes(searchedString) ||
            treatDescription.includes(searchedString)) {
            treatList.children[i].classList.remove("hidden");
        } else {
            treatList.children[i].classList.add("hidden");
        }
    }
}

displayTreats();

searchButton.addEventListener("click", searchTreats);

searchInput.addEventListener("keyup", function(event) {
    if (event.key === "Enter") {
        searchTreats();
    }
});
