const orderForm = document.querySelector("form");

function formSubmit(event) {
    event.preventDefault();
    const data = new FormData(event.target);
    const dataObject = Object.fromEntries(data.entries());
    dataObject.toppings = data.getAll("toppings");
    console.log(dataObject);
    orderForm.reset();

    // event.preventDefault();
    // orderForm.classList.add("hide");
    // thanks.classList.remove("hide");
}

orderForm.addEventListener("submit", formSubmit);