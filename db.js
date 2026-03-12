let db;
const request = indexedDB.open("InventarioDB", 1);

// Create the database schema
request.onupgradeneeded = (event) => {
    db = event.target.result;
    if (!db.objectStoreNames.contains("productos")) {
        db.createObjectStore("productos", { keyPath: "id", autoIncrement: true });
    }
};

request.onsuccess = (event) => {
    db = event.target.result;
    console.log("IndexedDB: InventarioDB abierta con éxito");
    renderProducts(); // Show data on startup
};

request.onerror = (event) => {
    console.error("Error en IndexedDB:", event.target.errorCode);
};

// Function to save a new product
function saveProduct(name, quantity) {
    const transaction = db.transaction(["productos"], "readwrite");
    const store = transaction.objectStore("productos");
    const nuevoProducto = { name, quantity: parseInt(quantity) };
    
    const addRequest = store.add(nuevoProducto);
    
    addRequest.onsuccess = () => {
        console.log("Producto guardado exitosamente");
        renderProducts();
    };
}

// Function to read all products and update the UI
function renderProducts() {
    const list = document.getElementById("product-list");
    if (!list) return;

    const transaction = db.transaction(["productos"], "readonly");
    const store = transaction.objectStore("productos");
    const getAllRequest = store.getAll();

    getAllRequest.onsuccess = () => {
        list.innerHTML = "";
        getAllRequest.result.forEach(prod => {
            const li = document.createElement("li");
            li.innerHTML = `<strong>${prod.name}</strong> - Cantidad: ${prod.quantity}`;
            list.appendChild(li);
        });
    };
}