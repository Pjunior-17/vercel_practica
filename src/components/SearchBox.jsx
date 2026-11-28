import { memo } from "react";

const SearchBox = memo(function SearchBox({ onSearch }) {
 return (
 <input
 type="text"
 placeholder="Search products..."
 onChange={e => onSearch(e.target.value)}
 />
 );
});

export default SearchBox;
