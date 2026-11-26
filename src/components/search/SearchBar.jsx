import search from "../../assets/search.png";
import "./Search.css";
import { useEffect, useState, useRef } from "react";
import { useSearchParams } from "react-router-dom";
import { Link, useNavigate } from "react-router";
import { useSelector } from "react-redux";
import {
  selectAllProducts,
  selectProductsStatus,
} from "../../store/ProductsSlice";
import searchHelper from "../../utils/searchHelper";

export default function SearchBar() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [searchBoxText, setSearchBoxText] = useState(
    searchParams.get("searchText") || "",
  );
  let searchURL = `/search?searchText=${encodeURIComponent(searchBoxText.trim())}`;
  const allProducts = useSelector(selectAllProducts);
  const status = useSelector(selectProductsStatus);
  const [isOpen, setIsOpen] = useState(false);

  const formRef = useRef(null);

  useEffect(() => {
    setSearchBoxText(searchParams.get("searchText") || "");
    setIsOpen(false);
  }, [searchParams]);

  const [debouncedText, setDebouncedText] = useState(searchBoxText);

  // Style A -  calculates debounced text after delay and when user pauses.. just sets up a debouncedText value which will be used to fetch matchig products.
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedText(searchBoxText);
    }, 300);

    return () => {
      clearTimeout(timer);
    };
  }, [searchBoxText]);
  const suggestions = searchHelper(allProducts, debouncedText).slice(0, 5);

  useEffect(() => {
    function handleMouseDown(e) {
      if (formRef.current && !formRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleMouseDown);
    return () => document.removeEventListener("mousedown", handleMouseDown);
  }, []);

  function handleSubmit(e) {
    e.preventDefault();
    setIsOpen(false);
    navigate(`${searchURL}`);
  }

  return (
    <>
      <form
        ref={formRef}
        onKeyDown={(e) => setIsOpen(e.key === "Escape" ? false : true)}
        className="searchBox"
        role="search"
        onSubmit={(e) => handleSubmit(e)}
      >
        <input
          className="searchBoxText"
          type="text"
          placeholder="What are u looking for?"
          value={searchBoxText}
          onChange={(e) => {
            setSearchBoxText(e.target.value);
            console.log(
              "searchbox value for isopen check",
              e.target.value.trim(),
            );
            setIsOpen(!e.target.value.trim() ? false : true);
          }}
        />
        {isOpen && suggestions.length > 0 && (
          <ul>
            {suggestions.map((item) => (
              <li key={item.id}>
                <Link
                  onClick={() => setIsOpen(false)}
                  to={`/products/${item.id}`}
                >
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        )}

        <button type="submit" className="searchButton" aria-label="search">
          <img src={search} />
        </button>
      </form>
    </>
  );
}
