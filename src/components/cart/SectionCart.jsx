import { useState } from "react";
import Product from "./Product.jsx";
const SectionCart = () => {
  const [user, setUser] = useState("Manjula");
  return (
    <section className="text-center mt-5">
      <h1 className="text-3xl font-semibold mb-4">
        Hi 👋,<span className="text-blue-700 font-medium">{user}</span> —
        Welcome to <span className="text-4xl font-bold">MyCart </span>{" "}
        <select
          onChange={(e) => setUser(e.target.value)}
          value={user}
          className="border hover:bg-white px-2 py-1 rounded text-sm"
        >
          <option value="Manjula">Manjula</option>
          <option value="Fathima">Fathima</option>
          <option value="Suganthi">Suganthi</option>
          <option value="Pavithra">Pavithra</option>
        </select>
      </h1>

      <div className="text-center mx-auto">
        <ul className="flex justify-center gap-5 rounded-2xl mx-3">
          <Product
            item={{
              name: "Carol Seven Stone Diamond Pendant",
              image: "/chain.jpg",
              price: 38764,
            }}
          />

          <Product
            item={{
              name: "Dual Pear Diamond Stud Earrings",
              image: "/earing.jpg",
              price: 12508,
            }}
          />

          <Product
            item={{
              name: "Brilliant Cut Solitaire Ring (52 cents FG-VVS)",
              image: "/ring.jpg",
              price: 30887,
            }}
          />
        </ul>
      </div>
    </section>
  );
};

export default SectionCart;
