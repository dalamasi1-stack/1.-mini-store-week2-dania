
import { getProducts } from "./api.js";

const productsContainer = document.getElementById("products-container");
const detailsContainer = document.getElementById("product-details");
const searchInput = document.getElementById("search-input");
const categoryFilter = document.getElementById("category-filter");

let allProducts = [];

// Loading State
function showLoading() {
    productsContainer.innerHTML = `
        <p class="text-blue-600">Loading products...</p>
    `;
}

// Error State
function showError(error) {
    productsContainer.innerHTML = `
        <p class="text-red-600">
            Failed to load products: ${error.message}
        </p>
    `;
}

// Empty State
function showEmpty() {
    productsContainer.innerHTML = `
        <p class="text-gray-500">
            No products found.
        </p>
    `;
}

// Display Categories
function renderCategories(products) {
    const categories = [...new Set(
        products.map(product => product.category)
    )];

    categoryFilter.innerHTML =
        '<option value="all">All Categories</option>';

    categories.forEach(category => {
        categoryFilter.innerHTML += `
            <option value="${category}">
                ${category}
            </option>
        `;
    });
}

// Display Products
function renderProducts(products) {

    if (products.length === 0) {
        showEmpty();
        return;
    }

    productsContainer.innerHTML = products.map(product => `
        <div class="bg-white rounded-xl shadow p-4">

            <img
                src="${product.thumbnail}"
                alt="${product.title}"
                class="w-full h-48 object-cover rounded-lg">

            <h3 class="font-bold text-lg mt-4">
                ${product.title}
            </h3>

            <p class="text-green-600 font-bold mt-2">
                $${product.price}
            </p>

            <button
                data-id="${product.id}"
                class="details-btn bg-gray-900 text-white px-4 py-2 rounded-lg mt-4 w-full hover:bg-gray-700">
                View Details
            </button>

        </div>
    `).join("");
}

// Search and Filter
function filterProducts() {

    const searchValue = searchInput.value.toLowerCase().trim();
    const selectedCategory = categoryFilter.value;

    const filteredProducts = allProducts.filter(product => {

        const matchesSearch = product.title
            .toLowerCase()
            .includes(searchValue);

        const matchesCategory =
            selectedCategory === "all" ||
            product.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    renderProducts(filteredProducts);
}

// Product Details
function showProductDetails(product) {

    detailsContainer.classList.remove("hidden");

    detailsContainer.innerHTML = `
        <div class="bg-white rounded-xl shadow p-6 mt-8">

            <button id="close-details"
                class="text-red-500 mb-4">
                Close X
            </button>

            <img src="${product.thumbnail}"
                class="w-48 h-48 object-cover rounded-lg mb-4">

            <h2 class="text-2xl font-bold">
                ${product.title}
            </h2>

            <p class="text-gray-600 mt-3">
                ${product.description}
            </p>

            <p class="text-green-600 font-bold text-xl mt-3">
                $${product.price}
            </p>

            <p class="text-gray-500 mt-2">
                Category: ${product.category}
            </p>

        </div>
    `;

    document.getElementById("close-details")
        .addEventListener("click", () => {
            detailsContainer.classList.add("hidden");
            detailsContainer.innerHTML = "";
        });
}

// Product Click Event
productsContainer.addEventListener("click", event => {

    const button = event.target.closest(".details-btn");

    if (!button) return;

    const product = allProducts.find(
        item => item.id === Number(button.dataset.id)
    );

    if (product) {
        showProductDetails(product);
    }
});

// Search Events
searchInput.addEventListener("input", filterProducts);
categoryFilter.addEventListener("change", filterProducts);

// Load Products
async function loadProducts() {

    showLoading();

    try {

        allProducts = await getProducts();

        renderCategories(allProducts);
        renderProducts(allProducts);

    } catch (error) {

        showError(error);

    }
}

loadProducts(); 