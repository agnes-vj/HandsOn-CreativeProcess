
// const filmCardButton = document.querySelector(".film-card button");
// //console.log("My buttons",filmCard);
// filmCardButton.addEventListener("click", function () {
//        filmCardButton.textContent = "Added";
//        const filmCard = filmCardButton.closest(".film-card");
//        filmCard.classList.add("film-card--selected");
//     });


    

const filmCardButtons = document.querySelectorAll(".film-card button");
//console.log("My buttons",filmCard);
filmCardButtons.forEach( (button) => button.addEventListener("click", () => {
       button.textContent = "Added";
        const filmCard = button.closest(".film-card");
       filmCard.classList.toggle("film-card--selected");
       })
    );
