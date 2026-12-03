const addButtons = document.querySelectorAll(".film-card button");

addButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filmCard = button.closest(".film-card");
    const isSelected = filmCard.classList.toggle("film-card--selected");

    button.textContent = isSelected ? "Added" : "Add to programme";
  });
});
