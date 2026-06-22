// STRING
let pizzaName: string = "Chicken Fajita Pizza";

// NUMBER
let pizzaPrice: number = 1200;

// BOOLEAN
let available: boolean = true;

// OBJECT
let pizza: {
    name: string;
    description: string;
    price: number;
    available: boolean;
} = {
    name: pizzaName,
    description: "Loaded with chicken, cheese and special sauce.",
    price: pizzaPrice,
    available: available
};

// ARRAY
let flavors: string[] = [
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

const pizzaNameEl = document.getElementById("pizzaName") as HTMLElement;
const pizzaDescriptionEl = document.getElementById("pizzaDescription") as HTMLElement;
const pizzaPriceEl = document.getElementById("pizzaPrice") as HTMLElement;
const totalEl = document.getElementById("total") as HTMLElement;
const resultEl = document.getElementById("result") as HTMLElement;
const flavorEl = document.getElementById("flavor") as HTMLSelectElement;
const sizeEl = document.getElementById("size") as HTMLSelectElement;
const qtyEl = document.getElementById("qty") as HTMLInputElement;

pizzaNameEl.innerText = pizza.name;
pizzaDescriptionEl.innerText = pizza.description;

flavors.forEach((flavor) => {
    const option = document.createElement("option");
    option.value = flavor;
    option.innerText = flavor;
    flavorEl.appendChild(option);
});

function updatePrice(): void {
    const sizePrice: number = Number(sizeEl.value);
    const currentPrice: number = pizza.price + sizePrice;
    pizzaPriceEl.innerText = "Rs. " + currentPrice;
}

function updateTotal(): void {
    const sizePrice: number = Number(sizeEl.value);
    const quantity: number = Number(qtyEl.value);
    const totalPrice: number = (pizza.price + sizePrice) * quantity;
    totalEl.innerText = "Total: Rs. " + totalPrice;
}

function updatePriceAndTotal(): void {
    updatePrice();
    updateTotal();
}

updatePriceAndTotal();

flavorEl.addEventListener("change", updatePriceAndTotal);
sizeEl.addEventListener("change", updatePriceAndTotal);
qtyEl.addEventListener("change", updateTotal);
qtyEl.addEventListener("input", updateTotal);

function placeOrder(): void {

    const sizePrice: number = Number(sizeEl.value);
    const quantity: number = Number(qtyEl.value);
    const selectedFlavor: string = flavorEl.value;

    const totalPrice: number = (pizza.price + sizePrice) * quantity;
    const selectedSizeLabel = sizeEl.selectedOptions[0]?.text || "Regular";

    totalEl.innerText = "Total: Rs. " + totalPrice;
    resultEl.innerHTML = `✅ <strong>${selectedFlavor} Pizza</strong> added to cart!<br>Size: ${selectedSizeLabel} · Quantity: ${quantity}<br><span style="color:#e63946;">Order total: Rs. ${totalPrice}</span>`;
}