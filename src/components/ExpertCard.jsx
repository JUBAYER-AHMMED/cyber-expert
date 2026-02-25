/* eslint-disable react/prop-types */
function ExpertCard({ expert, handleAddToCart }) {
  const { name, age, designation, address, img, salary } = expert;

  return (
    <div className="bg-gray-800 rounded-xl shadow-lg p-6 hover:scale-105 transition duration-300">
      
      <div className="flex justify-center mb-4">
        <img
          src={img}
          alt={name}
          className="w-24 h-24 rounded-full border-4 border-cyan-500"
        />
      </div>

      <h3 className="text-xl font-semibold text-center text-cyan-300">
        {name}
      </h3>

      <div className="mt-3 text-sm text-gray-300 space-y-1">
        <p><span className="font-semibold">Age:</span> {age}</p>
        <p>{designation}</p>
        <p>{address}</p>
        <p className="text-green-400 font-bold">
          Salary: ${salary}
        </p>
      </div>

      <button
        onClick={() => handleAddToCart(expert)}
        className="mt-4 w-full bg-cyan-500 hover:bg-cyan-600 text-black font-semibold py-2 rounded-lg transition"
      >
        Add To Cart
      </button>
    </div>
  );
}

export default ExpertCard;