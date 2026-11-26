import "./Search.css";
import { useState } from "react";
import { Link } from "react-router";
import { useSearchParams } from "react-router-dom";
import { useSelector } from "react-redux";
import {
  selectAllProducts,
  selectProductsStatus,
} from "../../store/ProductsSlice";
import searchHelper from "../../utils/searchHelper";

export default function SearchResult() {
  const allProducts = useSelector(selectAllProducts);
  const status = useSelector(selectProductsStatus);

  const [searchParams] = useSearchParams();
  const searchText = (searchParams.get("searchText") || "").trim();
  const matchedProducts = searchHelper(allProducts, searchText);

  if (!searchText) {
    return (
      <div className="searchResults">
        <div className="emptySearchStr">
          <h3>Search text is empty. What are u looking for?</h3>
        </div>
      </div>
    );
  }

  if (status === "idle" || status === "loading") return <p>Loading...</p>;

  if (status === "failed") return <p>Something went wrong.</p>;

  return (
    <>
      <div className="searchResults">
        <ul>
          {matchedProducts.map((product) => {
            return (
              <li className="productCard" key={product.id}>
                <Link state={product} to={`/products/${product.id}`}>
                  <img src={product.images?.[0]} />
                  <h3 className="productTitle">{product.title}</h3>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
}
