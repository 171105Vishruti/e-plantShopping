import { useSelector, useDispatch } from "react-redux";
import { removeItem, updateQuantity } from "../redux/CartSlice";

function CartItem() {
  const items = useSelector(state => state.cart.items);
  const dispatch = useDispatch();

  const handleDecrease = (item) => {
    if (item.quantity === 1) {
      dispatch(removeItem(item.id));
    } else {
      dispatch(updateQuantity({ id: item.id, quantity: item.quantity - 1 }));
    }
  };

  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div>
      <h2>Shopping Cart</h2>

      {items.map(item => (
        <div key={item.id}>
          <img src={item.img} width="50" alt={item.name} />

          <h4>{item.name}</h4>
          <p>₹{item.price}</p>

          <p>Qty: {item.quantity}</p>
          <p>Total: ₹{item.price * item.quantity}</p>

          <button onClick={() =>
            dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))
          }>
            +
          </button>

          <button onClick={() => handleDecrease(item)}>
            -
          </button>

          <button onClick={() => dispatch(removeItem(item.id))}>
            Delete
          </button>
        </div>
      ))}

      <h3>Grand Total: ₹{total}</h3>

      <button onClick={() => alert("Coming Soon")}>
        Checkout
      </button>

      <button onClick={() => window.location.reload()}>
        Continue Shopping
      </button>
    </div>
  );
}

export default CartItem;
