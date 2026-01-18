export default function Challenge01_TotalPrice() {
  const cart = [
    { price: 10, qty: 2 },
    { price: 5, qty: 3 },
  ];

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return <h3>Total Price: ${total}</h3>;
}
