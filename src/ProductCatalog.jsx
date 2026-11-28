import { useState, useMemo } from "react";

function ProductCatalog({ products }) {
 const [category, setCategory] = useState("All");
 const [maxPrice, setMaxPrice] = useState(5000);
 const filteredProducts = useMemo(() => {
 console.log("Filtering products...");
 return products.filter(product => {
 const matchesCategory =
 category === "All" ||
 product.category === category;
 const matchesPrice =
 product.price <= maxPrice;
 return matchesCategory && matchesPrice;
 });
 }, [products, category, maxPrice]);
 return (
 <div>
 <select
 value={category}
 onChange={e => setCategory(e.target.value)}
 >
 <option value="All">All</option>
 <option value="Computers">Computers</option>
 <option value="Accessories">Accessories</option>
 </select>
 <input
 type="range"
 min="0"
 max="10000"
 value={maxPrice}
 onChange={e => setMaxPrice(Number(e.target.value))}
 />
 <h3>Products: {filteredProducts.length}</h3>
 {filteredProducts.map(product => (
 <div key={product.id}>
 {product.name} - ${product.price}
 </div>
 ))}
 </div>
 );
}
export default ProductCatalog;