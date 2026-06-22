// STRING
let pizzaName = "Chicken Fajita Pizza";
// NUMBER
let pizzaPrice = 1200;
// BOOLEAN
let available = true;
// OBJECT
let pizza = {
    name: pizzaName,
    description: "Loaded with chicken, cheese and special sauce.",
    price: pizzaPrice,
    available: available
};
// ARRAY
let flavors = [
    "Chicken Fajita",
    "Chicken Tikka",
    "Pepperoni",
    "Cheese Lover",
    "BBQ Pizza",
    "Veggie Supreme",
    "Margherita",
    "Spicy Sausage",
    "Mexican Fiesta",
    "Hawaiian",
    "Paneer Makhani",
    "Double Cheese Burst"
];
const pizzaNameEl = document.getElementById("pizzaName");
const pizzaDescriptionEl = document.getElementById("pizzaDescription");
const pizzaPriceEl = document.getElementById("pizzaPrice");
const totalEl = document.getElementById("total");
const resultEl = document.getElementById("result");
const flavorEl = document.getElementById("flavor");
const sizeEl = document.getElementById("size");
const qtyEl = document.getElementById("qty");
pizzaNameEl.innerText = pizza.name;
pizzaDescriptionEl.innerText = pizza.description;
flavors.forEach((flavor) => {
    const option = document.createElement("option");
    option.value = flavor;
    option.innerText = flavor;
    flavorEl.appendChild(option);
});
function updatePrice() {
    const sizePrice = Number(sizeEl.value);
    const currentPrice = pizza.price + sizePrice;
    pizzaPriceEl.innerText = "Rs. " + currentPrice;
}
function updateTotal() {
    const sizePrice = Number(sizeEl.value);
    const quantity = Number(qtyEl.value);
    const totalPrice = (pizza.price + sizePrice) * quantity;
    totalEl.innerText = "Total: Rs. " + totalPrice;
}
function updatePriceAndTotal() {
    updatePrice();
    updateTotal();
}
updatePriceAndTotal();
flavorEl.addEventListener("change", updatePriceAndTotal);
sizeEl.addEventListener("change", updatePriceAndTotal);
qtyEl.addEventListener("change", updateTotal);
qtyEl.addEventListener("input", updateTotal);
function placeOrder() {
    var _a;
    const sizePrice = Number(sizeEl.value);
    const quantity = Number(qtyEl.value);
    const selectedFlavor = flavorEl.value;
    const totalPrice = (pizza.price + sizePrice) * quantity;
    const selectedSizeLabel = ((_a = sizeEl.selectedOptions[0]) === null || _a === void 0 ? void 0 : _a.text) || "Regular";
    totalEl.innerText = "Total: Rs. " + totalPrice;
    resultEl.innerHTML = `✅ <strong>${selectedFlavor} Pizza</strong> added to cart!<br>Size: ${selectedSizeLabel} · Quantity: ${quantity}<br><span style="color:#e63946;">Order total: Rs. ${totalPrice}</span>`;
}
export {};
