import { useState, useMemo, useCallback } from "react";
function Store() {
 const [products, setProducts] = useState([
 { id: 1, name: "Laptop", category: "Computers", price: 3000 },
 { id: 2, name: "Mouse", category: "Accessories", price: 100 },
 { id: 3, name: "Monitor", category: "Computers", price: 1200 }
 ]);
 const [discount, setDiscount] = useState(10);
 // Memorizar productos con descuento
 const discountedProducts = useMemo(() => {
 return products.map(product => ({
 ...product,
 finalPrice: product.price * (1 - discount / 100)
 }));
 }, [products, discount]);
 // Memorizar función para cambiar el descuento
 const changeDiscount = useCallback((value) => {
 setDiscount(Number(value));
 }, []);
 return (
 <div>
 <h2>Promotions</h2>
 <label>Discount: {discount}%</label>
 <input
 type="range"
 min="0"
 max="50"
 value={discount}
 onChange={e => changeDiscount(e.target.value)}
 />
 {discountedProducts.map(product => (
 <div key={product.id}>
 <h3>{product.name}</h3>
 <p>Original: ${product.price}</p>
 <p>Discounted: ${product.finalPrice}</p>
 </div>
 ))}
 </div>
 );
}

export default Store;
