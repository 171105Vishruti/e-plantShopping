import { useDispatch } from "react-redux";
import { addItem } from "../redux/CartSlice";
import { useState } from "react";

const plants = [
  { id: 1, name: "Rose", price: 100, category: "Flower" },
  { id: 2, name: "Tulip", price: 120, category: "Flower" },
  { id: 3, name: "Bamboo", price: 200, category: "Indoor" },
  { id: 4, name: "Aloe Vera", price: 150, category: "Indoor" },
  { id: 5, name: "Neem", price: 180, category: "Outdoor" },
  { id: 6, name: "Cactus", price: 90, category: "Outdoor" }
];

function ProductList() {
  const dispatch = useDispatch();
  const [added, setAdded] = useState([]);

  const handleAdd = (plant) => {
    dispatch(addItem(plant));
    setAdded([...added, plant.id]);
  };

  return (
    <div>
      <h2>Plants</h2>

      {["Flower", "Indoor", "Outdoor"].map(category => (
        <div key={category}>
          <h3>{category}</h3>

          {plants
            .filter(p => p.category === category)
            .map(plant => (
              <div key={plant.id}>
                <h4>{plant.name}</h4>
                <p>₹{plant.price}</p>

                <button
                  disabled={added.includes(plant.id)}
                  onClick={() => handleAdd(plant)}
                >
                  {added.includes(plant.id) ? "Added" : "Add to Cart"}
                </button>
              </div>
            ))}
        </div>
      ))}
    </div>
  );
}

export default ProductList;
