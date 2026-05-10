import { Link } from "react-router-dom";

const ProductCard = ({ product }) => {
    return (
        <div
            className="
            bg-white
            rounded-2xl
            overflow-hidden
            shadow-md
            hover:shadow-2xl
            transition-all
            duration-300
            hover:-translate-y-1
            flex
            flex-col
            p-4
            max-w-sm
        "
        >

            <h1 className="text-xl font-semibold mb-3">
                {product.title}
            </h1>

            <div className="w-full h-72 overflow-hidden bg-gray-100 rounded-xl">
                <img
                    src={product.images[0]}
                    alt={product.title}
                    className="
                    w-full
                    h-full
                    object-cover
                    hover:scale-105
                    transition
                    duration-300
                "
                />
            </div>

            <p className="text-2xl font-bold mt-4 text-green-600">
                ₹ {product.price}
            </p>

            <Link
                to={`/product/${product._id}`}
                className="
                mt-4
                w-full
                bg-black
                text-white
                text-center
                py-3
                rounded-2xl
                font-medium
                tracking-wide
                hover:bg-gray-800
                transition-all
                duration-300
                block
                shadow-md
            "
            >
                View Details
            </Link>
        </div>
    );
};

export default ProductCard;