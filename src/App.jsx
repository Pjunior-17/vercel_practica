import { useState, useCallback } from "react";
import SearchBox from "./components/SearchBox";
import { products } from "./data";
import ProductList from "./components/ProductList";
function App() {
 const [cart, setCart] = useState([]);
 const addToCart = useCallback((product) => {
 setCart(prevCart => [...prevCart, product]);
 }, []);

  const [search, setSearch] = useState("");
 const searchProducts = useCallback((value) => {
 setSearch(value);
 }, []);

 return (
 <div>
 <h1>E-commerce</h1>
 <h2>Cart: {cart.length}</h2>
 <ProductList
 products={products}
 addToCart={addToCart}
 />

<h1>Product Search</h1>
 <SearchBox onSearch={searchProducts} />
 <p>Searching: {search}</p>

 </div>




 );
}
export default App;
