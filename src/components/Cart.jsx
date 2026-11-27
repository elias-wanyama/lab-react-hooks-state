function Cart({ cartItems }) {
  return (
    <div>
      <h2>Shopping Cart</h2>

      {cartItems.map((item, index) => (
        <p key={`${item.id}-${index}`}>
          {item.name} is in your cart
        </p>
      ))}
    </div>
  );
}

export default Cart;

