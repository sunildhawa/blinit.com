import ProductCard from "../components/website/Product";

const products = [
  {
    id: 1,
    name: "Laptop",
    price: 45000,
    desc: "Powerful performance laptop"
  },
  {
    id: 2,
    name: "Mobile",
    price: 18000,
    desc: "Latest smartphone device"
  },
  {
    id: 3,
    name: "Headphones",
    price: 2500,
    desc: "Noise cancelling headphones"
  },
  {
    id: 4,
    name: "Smart Watch",
    price: 3500,
    desc: "Fitness tracking watch"
  }
];

export default function ProductsPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold mb-8">Our Products</h1>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((item) => (
          <ProductCard key={item.id} product={item} />
        ))}
      </div>
    </div>
  );
}
