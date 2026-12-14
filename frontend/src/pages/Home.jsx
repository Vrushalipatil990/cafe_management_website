import Hero from "../components/Hero";
import ProductCollection from "../components/ProductCollection";
import { coffees, pastries } from "../data/Products";
import About from "../components/About";

function Home() {
  return (
    <main>
      <Hero />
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
      <About />
    </main>
  );
}

export default Home;