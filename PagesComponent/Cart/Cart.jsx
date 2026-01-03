import { useDispatch, useSelector } from "react-redux";
import CartBanner from "./component/cartBanner";
import TableComponent from "./component/TableComponent";
import TotalCartComp from "./component/TotalCartComp";
import { useState } from "react";
import axios from "axios";
import { resetCart } from "../../redux/cartSlice";

const Cart = () => {
  const dispatch = useDispatch(); // To dispatch actions
  const [loading, setLoading] = useState(false);
  const { product: allproducts } = useSelector((state) => state.cartProuduct);
  const cartProducts = allproducts.map((item) => ({
    productId: item._id,
    quantity: item.qty,
  }));
  const orderNow = async () => {
    setLoading(true); // Start loading
    try {
      await axios.post(
        "https://africanbbg-backend-production.up.railway.app/api/user/order",
        { products: cartProducts },
        {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        }
      );
      // Access the products inside the 'response' array
      dispatch(resetCart());
    } catch (error) {
      alert("Failed to fetch products. Please try again later.");
      console.error(error);
    } finally {
      setLoading(false); // End loading
    }
  };
  return (
    <>
      {loading && "loading"}
      <CartBanner
        heading={"Cart View"}
        subheadingOne={"Home"}
        subHeadingTwo={"Cart View"}
      />
      <TableComponent />
      <TotalCartComp orderNow={orderNow} />
    </>
  );
};

export default Cart;
