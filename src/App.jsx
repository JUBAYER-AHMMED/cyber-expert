import { useState } from "react";
import ApiFetch from "./components/ApiFetch";
import ExpertCard from "./components/ExpertCard";
import Cart from "./components/Cart";
import Heading from "./components/Heading";

function App() {
  const [experts, setExperts] = useState([]);
  const [cart, setCart] = useState([]);

  const handleAddToCart = (expert) => {
    if (!cart.find((item) => item.id === expert.id)) {
      setCart([...cart, expert]);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <ApiFetch setExperts={setExperts} />

      <Heading/>
     
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">

        <div className="lg:col-span-3 grid md:grid-cols-2 xl:grid-cols-3 gap-6">
          {experts.map((expert) => (
            <ExpertCard
              key={expert.id}
              expert={expert}
              handleAddToCart={handleAddToCart}
            />
          ))}
        </div>

        <Cart cart={cart} />
      </div>
    </div>
  );
}

export default App;