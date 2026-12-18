const checkboxes = document.querySelectorAll(".checklist-item input");

const progressText = document.getElementById("progressText");
const progressFill = document.getElementById("progressFill");

const resetButton = document.getElementById("resetButton");



function updateProgress() {

    let completed = 0;


    for (let i = 0; i < checkboxes.length; i++) {

        if (checkboxes[i].checked) {
            completed++;
        }

    }


    const percentage = (completed / checkboxes.length) * 100;


    progressText.textContent =
        completed + " of " + checkboxes.length + " habits completed";

    progressFill.style.width = percentage + "%";

}



for (let i = 0; i < checkboxes.length; i++) {

    checkboxes[i].addEventListener("change", updateProgress);

}



resetButton.addEventListener("click", function() {

    for (let i = 0; i < checkboxes.length; i++) {

        checkboxes[i].checked = false;

    }

    updateProgress();

});



updateProgress();
