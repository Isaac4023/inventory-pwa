// Register Service Worker
if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("./sw.js")
            .then(reg => console.log("SW: Registrado", reg))
            .catch(err => console.error("SW: Error de registro", err));
    });
}

// Handle Form Logic
const inventoryForm = document.getElementById("inventory-form");

if (inventoryForm) {
    inventoryForm.addEventListener("submit", (e) => {
        e.preventDefault();
        
        const name = document.getElementById("prod-name").value;
        const qty = document.getElementById("prod-qty").value;

        // Call function from db.js
        if (typeof saveProduct === "function") {
            saveProduct(name, qty);
            inventoryForm.reset();
        } else {
            console.error("Error: db.js no ha cargado correctamente.");
        }
    });
}