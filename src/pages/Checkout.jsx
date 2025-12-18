export default function Checkout() {
  return (
    <form className="checkout">
      <h2>Shipping Address</h2>
      <input placeholder="Name" />
      <input placeholder="Address" />
      <input placeholder="City" />
      <input placeholder="Pincode" />
      <button>Place Order</button>
    </form>
  );
}
