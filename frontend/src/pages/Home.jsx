import Hero from "../components/Hero";
import ProductCollection from "../components/ProductCollection";
import About from "../components/About";
import { useState, useEffect } from "react";
import { getProducts } from "../services/productService";

function Home() {

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        getProducts()
            .then((data) => {
                setProducts(data.map(product => ({
                    ...product,
                    image: product.imageUrl
                })));
            })
            .catch(() => {
                setError("Unable to load products");
            })
            .finally(() => {
                setLoading(false);
            });
    }, []);

    const coffees = products.filter(
        product => product.category === "Coffee"
            && product.available
    );

    const pastries = products.filter(
        product => ["Pastry", "Snack"].includes(product.category)
            && product.available
    );

    return (
        <main>
            <Hero />

            {loading && <p>Loading products...</p>}
            {error && <p>{error}</p>}

            {!loading && !error && (
                <>
                    <ProductCollection
                        id="menu"
                        subtitle="CRAFTED WITH PASSION"
                        title="Our Signature Brews"
                        description="A little luxury in every cup."
                        products={coffees}
                    />

                    <ProductCollection
                        id="pastries"
                        subtitle="EXCLUSIVELY VIORRA"
                        title="The Art of Indulgence"
                        description="House-made pastries, crafted exclusively for you."
                        products={pastries}
                    />
                </>
            )}

            <About />
        </main>
    );
}

export default Home;