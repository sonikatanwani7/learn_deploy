import { useState, useEffect } from "react";

import CategoryCard from "../categoryCard/CategoryCard";
import { selectAllProducts }  from "../../store/productsSlice.js";
import { useSelector } from "react-redux";



export default function Dashboard() {
  const [categoriesData, setCategoriesData] = useState([]);



  // async function fetchCards() {
  //   const url = "https://dummyjson.com/products?limit=500&skip=0";
  //   try {
  //     const response = await fetch(url, {
  //       method: "GET",
  //       headers: {
  //         "Content-Type": "application/json",
  //       },
  //     });
  //     const pData = await response.json();
  //     const categoryDataMap = new Map();
  //     pData.products.forEach((product) => {
  //       if (!categoryDataMap.has(product.category)) {
  //         let products = [];
  //         products.push(product);
  //         categoryDataMap.set(product.category, products);
  //       } else {
  //         let products = categoryDataMap.get(product.category);
  //         products.push(product);
  //         categoryDataMap.set(product.category, products);
  //       }
  //     });
  //   //   console.log([...categoryDataMap.values()]);

  //     setCategoriesData([...categoryDataMap.values()]);
  //   } catch (err) {
  //     throw new Error(err);
  //   }
  // }

  // useEffect(() => {
  //   fetchCards();
  // }, []);


//const products = useSelector(state => state.products.products);
// selectAllProducts directly exported as a selector from productsSlice.js file now
const products = useSelector(selectAllProducts);
console.log('products in store:', products);

useEffect(()=>{
const categoryDataMap = new Map();
     products.forEach((product) => {
        if (!categoryDataMap.has(product.category)) {
          let products = [];
          products.push(product);
          categoryDataMap.set(product.category, products);
        } else {
          let products = categoryDataMap.get(product.category);
          products.push(product);
          categoryDataMap.set(product.category, products);
        }
      });


      setCategoriesData([...categoryDataMap.values()]);

}, [products])

    
  return (
    <>
      <ul className="categoryCardList">
        {categoriesData.map((card, index) => {//  this is each categories array list 
          return (
            <CategoryCard card={card} key={index} /> // it will be a better way..  right now data is  not real..
          );
        })}
      </ul>
    </>
  );
}
