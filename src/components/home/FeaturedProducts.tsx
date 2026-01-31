import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import ProductCard from "@/components/product/ProductCard";
import { getNewArrivals, getTrendingProducts } from "@/data/products";
import { Button } from "@/components/ui/button";

interface FeaturedProductsProps {
  type: "new" | "trending";
}

const FeaturedProducts = ({ type }: FeaturedProductsProps) => {
  const products = type === "new" ? getNewArrivals() : getTrendingProducts();
  const title = type === "new" ? "New Arrivals" : "Trending Now";
  const subtitle =
    type === "new"
      ? "Fresh styles just in"
      : "What everyone's wearing";

  return (
    <section className="py-20 bg-muted/30">
      <div className="container">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-12"
        >
          <div>
            <span className="text-gold text-sm tracking-[0.3em] uppercase font-medium">
              {subtitle}
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold mt-2 text-navy">
              {title}
            </h2>
          </div>
          <Link to={`/${type === "new" ? "new-arrivals" : "trending"}`}>
            <Button
              variant="ghost"
              className="mt-4 md:mt-0 group text-navy hover:text-gold"
            >
              View All
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
        </motion.div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {products.slice(0, 4).map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
