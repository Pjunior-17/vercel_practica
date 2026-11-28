import { useState, useMemo } from "react";

function ShoppingCart() {
 const [cart, setCart] = useState([
 { id: 1, name: "Laptop", price: 2500, quantity: 1 },
 { id: 2, name: "Mouse", price: 80, quantity: 2 },
 { id: 3, name: "Keyboard", price: 150, quantity: 1 }
 ]);
 const total = useMemo(() => {
 console.log("Calculating total...");
 return cart.reduce((sum, product) => {
 return sum + product.price * product.quantity;
 }, 0);
 }, [cart]);
 return (
 <div>
 <h2>Shopping Cart</h2>
 <h3>Total: ${total}</h3>
 </div>
 );
}

export default ShoppingCart;
