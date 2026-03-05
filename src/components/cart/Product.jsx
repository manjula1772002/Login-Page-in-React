import { useState } from "react";

const Product = ({ item }) => {
    const [count, setCount] = useState(0);
    const price = item.price;
    return (
        <div className="flex items-center justify-center rounded-2xl hover:scale-110 shadow-2xs m-auto p-1 mt-5">
            <div className="bg-white rounded p-3 w-80 shadow-2xl">

                <div className="flex justify-center mb-2">
                    <img
                        className="w-24 h-24 object-cover hover:scale-130  hover:ring-2  ring-gray-200 rounded-full overflow-hidden"
                        src={item.image}
                    />
                </div>

                <h3 className="mt-1 font-semibold text-sm">
                    {item.name}
                </h3>

                <div className="flex items-center justify-center gap-2 mt-1">
                    <button
                        onClick={() => setCount(Math.max(0, count - 1))}
                        className="border active:scale-110 hover:bg-gray-200 cursor-pointer px-2 py-0.5 rounded"
                    >
                        −
                    </button>

                    <span className="text-sm">{count}</span>

                    <button
                        onClick={() => setCount(Math.min(15, count + 1))}
                        className="border active:scale-110 hover:bg-gray-200 cursor-pointer px-2 py-0.5 rounded"
                    >
                        +
                    </button>
                </div>

                <div className="mt-2 text-center">
                    <p className="text-xs text-gray-500">Total Price</p>
                    <p className="text-sm font-bold">
                        ₹ {count * price}
                    </p>
                </div>

            </div>
        </div>
    );
};

export default Product;