import { memo } from "react";

const ProductCard = memo(function ProductCard({
 product,
 addToCart
}) {
 return (
 <div>
    <h3>{product.name}</h3>
    <p>${product.price}</p>
    <button onClick={() => addToCart(product)}>
    Add to cart
    </button>
 </div>
 );
});

export default ProductCard;