
const API_URL = "https://dummyjson.com/products";

export async function getProducts() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error(`Error: ${response.status}`);
        }

        const data = await response.json();

        return data.products;

    } catch (error) {
        throw error;
    }
}
