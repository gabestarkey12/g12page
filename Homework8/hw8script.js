// List of fall treats
const treats = [
    {
        name: "Pumpkin Roll",
        description: "A pumpkin roll is a classic fall dessert made with a soft pumpkin spice cake rolled around a sweet cream cheese filling. Its combination of warm spices and creamy filling makes it a perfect treat for autumn.",
        image: "pumpkinroll2.png",
        alt: "A pumpkin roll on a white tray with two slices in front.",
        link: "https://tatecooks.com/pumpkin-roll/",
        recipe: "Pumpkin Roll Recipe"
    },

    {
        name: "Sweet Potato Pie",
        description: "Sweet potato pie is a smooth and creamy dessert with a naturally sweet filling and a flaky crust. Its warm spices and rich flavor make it a popular treat during the fall season.",
        image: "sweetpotatopie.png",
        alt: "A golden orange sweet potato pie with a slice missing.",
        link: "https://theforkedspoon.com/sweet-potato-pie/",
        recipe: "Sweet Potato Pie Recipe"
    },

    {
        name: "Apple Pie",
        description: "Apple pie is a traditional fall favorite filled with sliced apples, cinnamon, and sugar inside a golden crust. It is especially delicious when served warm and makes a great dessert for family gatherings.",
        image: "applepie.png",
        alt: "A whole apple pie on a tan cloth with apples nearby.",
        link: "https://www.loveandlemons.com/apple-pie-recipe/",
        recipe: "Apple Pie Recipe"
    },

    {
        name: "Apple Cider Donuts",
        description: "Apple cider donuts are soft, flavorful donuts made with apple cider and fall spices. They are often coated in cinnamon sugar and are a favorite snack to enjoy during a visit to an apple orchard.",
        image: "appleciderdonut.png",
        alt: "A stack of four apple cider donuts with an apple in the background.",
        link: "https://cheflindseyfarr.com/apple-cider-donut-recipe/",
        recipe: "Apple Cider Donut Recipe"
    },

    {
        name: "Hot Cocoa",
        description: "Hot cocoa is a warm and comforting drink that is perfect for chilly fall evenings. Made with chocolate and milk and topped with whipped cream, it is a delicious way to enjoy the colder weather.",
        image: "hotcocoa.png",
        alt: "A glass mug of hot cocoa topped with whipped cream and cocoa powder.",
        link: "https://www.cookingclassy.com/hot-chocolate/",
        recipe: "Hot Cocoa Recipe"
    }
];

// Get the HTML elements
const treatList = document.getElementById("treatList");
const searchInput = document.getElementById("searchInput");
const searchButton = document.getElementById("searchButton");


// Function to display all the treats
function displayTreats() {

    // Loop through the treats array
    for (let i = 0; i < treats.length; i++) {

        // Create a new list item
        const newTreat = document.createElement("li");
        newTreat.classList.add("photobox");

        // Create the image
        const treatImage = document.createElement("img");
        treatImage.src = treats[i].image;
        treatImage.alt = treats[i].alt;

        // Create a container for the text
        const treatInfo = document.createElement("div");
        treatInfo.classList.add("treat-info");

        // Create the treat title
        const treatTitle = document.createElement("h2");
        treatTitle.textContent = treats[i].name;

        // Create the treat description
        const treatDescription = document.createElement("p");
        treatDescription.textContent = treats[i].description;

        // Create the recipe link
        const recipeLink = document.createElement("a");
        recipeLink.href = treats[i].link;
        recipeLink.textContent = treats[i].recipe;

        // Add the link to a paragraph
        const recipeParagraph = document.createElement("p");
        recipeParagraph.appendChild(recipeLink);

        // Add the text elements to the text container
        treatInfo.appendChild(treatTitle);
        treatInfo.appendChild(treatDescription);
        treatInfo.appendChild(recipeParagraph);

        // Add the image and text to the list item
        newTreat.appendChild(treatImage);
        newTreat.appendChild(treatInfo);

        // Add the treat to the webpage
        treatList.appendChild(newTreat);
    }
}


// Function to search for treats
function searchTreats() {

    // Get the text entered in the search box
    const searchedString = searchInput.value;

    // Loop through all the treats
    for (let i = 0; i < treats.length; i++) {

        // Combine the treat name and description
        const treatText = treats[i].name + " " + treats[i].description;

        // Check if the treat contains the searched text
        if (treatText.toLowerCase().includes(searchedString.toLowerCase())) {

            // Display the treat
            treatList.children[i].classList.remove("hidden");

        } else {

            // Hide the treat
            treatList.children[i].classList.add("hidden");
        }
    }
}


// Display all treats when the page loads
displayTreats();

// Run the search function when the Search button is clicked
searchButton.addEventListener("click", searchTreats);

// Run the search function when Enter is pressed
searchInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        searchTreats();
    }

});
