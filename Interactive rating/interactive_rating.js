const selected_rating = document.querySelectorAll(".rating button");
const submit = document.querySelector(".submit_button");
const submittedState = document.querySelector(".submitted_state");
const presubmitState = document.querySelector(".pre_submit_state");
const ratingDisplay = document.querySelector(".selected_rating");
let selectedRating = null;
for (const buttons of selected_rating) {
    buttons.addEventListener("click", (e) => {
        // console.log("clicked");
        // e.preventDefault();
        for (const button of selected_rating) {
            button.classList.remove("active");
        }
        selectedRating = buttons.textContent;
        buttons.classList.add("active");
        // console.log(selectedRating);

    });
}
submit.addEventListener("click", (e) => {
    if (selectedRating !== null) {
        presubmitState.classList.add("hide");
        submittedState.classList.add("show");
        ratingDisplay.textContent = selectedRating;
        // console.log("submitted");
        // console.log(selectedRating);
    }
});