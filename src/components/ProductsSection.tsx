import { useState } from "react";
import { Bone, Target, Stethoscope, Activity } from "lucide-react";
import ProductCard from "./ProductCard";
import { products, categories } from "@/data/products";

const ProductsSection = () => {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const whatsappLink =
    "https://wa.me/5511985109056?text=Olá! Gostaria de mais informações sobre os produtos da C3 Surgical Market.";

  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case "Bone":
        return Bone;
      case "Target":
        return Target;
      case "Stethoscope":
        return Stethoscope;
      case "Activity":
        return Activity;
      default:
        return Bone;
    }
  };

  const getColorClasses = (color: string) => {
    switch (color) {
      case "primary":
        return "bg-primary/10 text-primary border-primary/20 hover:bg-primary/20";
      case "accent":
        return "bg-accent/10 text-accent border-accent/20 hover:bg-accent/20";
      case "trust":
        return "bg-trust-green/10 text-trust-green border-trust-green/20 hover:bg-trust-green/20";
      default:
        return "bg-primary/10 text-primary border-primary/20 hover:bg-primary/20";
    }
  };

  const filteredProducts = activeCategory
    ? products.filter((p) => p.category === activeCategory)
    : products;

  return (
    <section id="produtos" className="py-20 md:py-28 bg-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-gradient-to-bl from-primary/5 to-transparent rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-1/4 h-1/4 bg-gradient-to-tr from-accent/5 to-transparent rounded-full blur-3xl" />

      <div className="container mx-auto relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">
            Catálogo de Produtos
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-4 mb-6">
            Equipamentos de alta tecnologia para sua prática cirúrgica
          </h2>
          <p className="text-muted-foreground text-lg">
            Explore nosso portfólio completo de instrumentos e dispositivos
            médicos certificados, desenvolvidos para oferecer precisão e
            segurança.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          <button
            onClick={() => setActiveCategory(null)}
            className={`px-5 py-2.5 rounded-full font-medium text-sm transition-all border ${
              activeCategory === null
                ? "bg-primary text-primary-foreground border-primary shadow-md"
                : "bg-card text-muted-foreground border-border hover:border-primary/50 hover:text-foreground"
            }`}
          >
            Todos os Produtos
          </button>
          {categories.map((category) => {
            const Icon = getCategoryIcon(category.icon);
            const isActive = activeCategory === category.id;

            return (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-5 py-2.5 rounded-full font-medium text-sm transition-all border flex items-center gap-2 ${
                  isActive
                    ? "bg-primary text-primary-foreground border-primary shadow-md"
                    : `${getColorClasses(category.color)} border`
                }`}
              >
                <Icon className="w-4 h-4" />
                {category.name}
              </button>
            );
          })}
        </div>

        {/* Category Description */}
        {activeCategory && (
          <div className="text-center mb-10 animate-fade-in">
            <div className="inline-flex items-center gap-3 bg-card border border-border rounded-2xl px-6 py-3">
              {(() => {
                const cat = categories.find((c) => c.id === activeCategory);
                if (!cat) return null;
                const Icon = getCategoryIcon(cat.icon);
                return (
                  <>
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center ${getColorClasses(
                        cat.color
                      )}`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="text-left">
                      <h3 className="font-semibold text-foreground">
                        {cat.name}
                      </h3>
                      <p className="text-muted-foreground text-sm">
                        {cat.description}
                      </p>
                    </div>
                  </>
                );
              })()}
            </div>
          </div>
        )}

        {/* Products Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product, index) => (
            <div
              key={product.id}
              className="animate-fade-in"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <ProductCard
                name={product.name}
                description={product.description}
                indication={product.indication}
                images={product.images}
                whatsappLink={whatsappLink}
              />
            </div>
          ))}
        </div>

        {/* Products count */}
        <div className="text-center mt-10">
          <p className="text-muted-foreground text-sm">
            Exibindo{" "}
            <span className="font-semibold text-foreground">
              {filteredProducts.length}
            </span>{" "}
            {filteredProducts.length === 1 ? "produto" : "produtos"}
            {activeCategory && " nesta categoria"}
          </p>
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;
