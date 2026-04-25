import { useDispatch } from "react-redux";
import { addItem } from "../redux/CartSlice";
import { useState } from "react";

const plants = [
  // FLOWER
  { id: 1, name: "Rose", price: 100, category: "Flower", img: "https://source.unsplash.com/100x100/?rose" },
  { id: 2, name: "Tulip", price: 120, category: "Flower", img: "https://source.unsplash.com/100x100/?tulip" },
  { id: 3, name: "Lily", price: 150, category: "Flower", img: "https://source.unsplash.com/100x100/?lily" },
  { id: 4, name: "Jasmine", price: 110, category: "Flower", img: "https://source.unsplash.com/100x100/?jasmine" },
  { id: 5, name: "Sunflower", price: 130, category: "Flower", img: "https://source.unsplash.com/100x100/?sunflower" },
  { id: 6, name: "Marigold", price: 90, category: "Flower", img: "https://source.unsplash.com/100x100/?marigold" },

  // INDOOR
  { id: 7, name: "Aloe Vera", price: 150, category: "Indoor", img: "https://source.unsplash.com/100x100/?aloevera" },
  { id: 8, name: "Snake Plant", price: 200, category: "Indoor", img: "https://source.unsplash.com/100x100/?snakeplant" },
  { id: 9, name: "Money Plant", price: 180, category: "Indoor", img: "https://source.unsplash.com/100x100/?moneyplant" },
  { id: 10, name: "Spider Plant", price: 160, category: "Indoor", img: "https://source.unsplash.com/100x100/?spiderplant" },
  { id: 11, name: "Peace Lily", price: 170, category: "Indoor", img: "https://source.unsplash.com/100x100/?peacelily" },
  { id: 12, name: "Fern", price: 140, category: "Indoor", img: "https://source.unsplash.com/100x100/?fern" },

  // OUTDOOR
  { id: 13, name: "Neem", price: 180, category: "Outdoor", img: "https://source.unsplash.com/100x100/?neem" },
  { id: 14, name: "Bamboo", price: 200, category: "Outdoor", img: "https://source.unsplash.com/100x100/?bamboo" },
  { id: 15, name: "Cactus", price: 90, category: "Outdoor", img: "https://source.unsplash.com/100x100/?cactus" },
  { id: 16, name: "Palm", price: 220, category: "Outdoor", img: "https://source.unsplash.com/100x100/?palm" },
  { id: 17, name: "Neem Tree", price: 250, category: "Outdoor", img: "https://source.unsplash.com/100x100/?tree" },
  { id: 18, name: "Bonsai", price: 300, category: "Outdoor", img: "https://source.unsplash.com/100x100/?bonsai" }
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
              <div key={plant.id} style={{ marginBottom: "10px" }}>
                <img src={plant.img} alt={plant.name} width="60" />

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
