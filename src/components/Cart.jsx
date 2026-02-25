/* eslint-disable react/prop-types */
import CartItem from "./CartItem";

// eslint-disable-next-line react/prop-types
function Cart({ cart }) {
  const totalSalary = cart.reduce(
    (total, expert) => total + expert.salary,
    0
  );

  return (
    <div className="bg-gray-800 p-6 rounded-xl shadow-lg sticky top-8">
      <h2 className="text-2xl font-bold mb-4 text-cyan-400">
        Cart Summary
      </h2>

      <div className="space-y-2 mb-4">
        <p className="text-gray-300">
          Experts Added: 
          <span className="font-bold text-white ml-2">
            {cart.length}
          </span>
        </p>

        <p className="text-gray-300">
          Total Cost:
          <span className="font-bold text-green-400 ml-2">
            ${totalSalary}
          </span>
        </p>
      </div>

      <div className="space-y-3">
        {cart.map((expert) => (
          <CartItem key={expert.id} expert={expert} />
        ))}
      </div>
    </div>
  );
}

export default Cart;