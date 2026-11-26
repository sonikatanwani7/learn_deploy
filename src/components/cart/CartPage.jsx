import { CartRow } from "./CartRow";
import { CartSummary } from "./CartSummary";
import { useCart } from "../../context/CartContext";
import { useSelector } from "react-redux";
import { selectAllProducts } from "../../store/ProductsSlice";
import { selectProductsStatus } from "../../store/ProductsSlice";

export default function CartPage() {
  const { cartItems } = useCart();
  const allProducts = useSelector(selectAllProducts);
  const status = useSelector(selectProductsStatus);

  if (!cartItems?.length) {
    return (
      <div className="emptyCart">
        <h3>Cart is empty</h3>
      </div>
    );
  }

  if (status === "idle" || status === "loading") return <p>Loading...</p>; // not to display anything until we got products from store

  if (status === "failed") return <p>Something went wrong.</p>;

  const cartProducts = cartItems?.map((item) => {
    const product = allProducts?.find((product) => product.id == item.id);
    return { product, quantity: item.quantity };
  });

  return (
    <>
      {status === "succeeded" &&
        cartProducts?.map((item) => {
          return <CartRow key={item.product.id} product={item}></CartRow>;
        })}

      <CartSummary cartProducts={cartProducts} />
    </>
  );
}

/*
ok Think about these before writing code:

1. Which tool joins them? For each cart item you look up one product by id. Which array method finds one match, and which one turns the list of items into a list of rows?
    > finds or filter.. map
2. What if a product isn't found? For example, the store hasn't loaded yet, or an id was removed. What should the row do?
if it is empty -> dont show that row ... keep it blank.. consitinal rendering. with product found the only
3. Where is the joined list stored? Apply the rule you now know well: can it be calculated in the render body from cartItems and allProducts, or does it need its own state?
joined list is stored in CartPage itself. summary just needs cartItems to calculate total. CartRow just needs single product details that wol be sent by CartPage
4. Which states can the page be in? You said it should show loading while the products load. Think about the order of the checks, like in SearchResult. What should an empty cart show, and does that need to wait for the products?
ok, if status from products from store not loaded then it will show ... loadig.
if  
5. The total is the sum of price * quantity for the rows. Which array method did you just use in the header, and could it work here?
reduce

Step 2: wiring

* A route for the page, for example /cart, in App.jsx.
* The cart icon in the header becomes a Link to it. Keep the count next to it.
* done with this

Order to build in

1. The route and a page that only prints "Cart" (to check the wiring).
2. The rows with title, price and quantity, from the join. ..
3. The total.
4. The loading and empty states.

*/
