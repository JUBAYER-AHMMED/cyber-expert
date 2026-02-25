/* eslint-disable react/prop-types */
function CartItem({ expert }) {
  return (
    <div className="flex items-center bg-gray-700 p-2 rounded-lg">
      <img
        src={expert.img}
        alt={expert.name}
        className="w-10 h-10 rounded-full mr-3 border border-cyan-400"
      />
      <span className="text-sm">{expert.name}</span>
    </div>
  );
}

export default CartItem;