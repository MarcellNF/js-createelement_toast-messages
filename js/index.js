console.clear();

const toastContainer = document.querySelector('[data-js="toast-container"]');
const addButton = document.querySelector('[data-js="add-button"]');
const clearButton = document.querySelector('[data-js="clear-button"]');

addButton.addEventListener("click", () => {
   const date = new Date().toDateString();
   const message = `Neue Nachricht erhalten am ${date}`;

   const toast = document.createElement("li");
   toast.classList.add("toast-container__message");
   toast.textContent = message;
   toastContainer.append(toast);
});

clearButton.addEventListener("click", () => {
  toastContainer.innerHTML = "";
});
