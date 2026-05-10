import { Link } from "react-router-dom";
import toast from "react-hot-toast";

import { useWishlist } from "../context/WishlistContext";
import { useCart } from "../context/CartContext";

const Wishlist = () => {

    const {
        wishlistItems,
        removeFromWishlist,
    } = useWishlist();

    const { addToCart } = useCart();


    if (wishlistItems.length === 0) {
        return (
            <div
                className="
                    min-h-[70vh]
                    flex
                    flex-col
                    items-center
                    justify-center
                    text-center
                "
            >
                <h1
                    className="
                        text-4xl
                        font-bold
                        mb-4
                    "
                >
                    Wishlist is Empty ❤️
                </h1>

                <p
                    className="
                        text-gray-500
                        mb-6
                    "
                >
                    Save your favorite products here.
                </p>

                <Link
                    to="/"
                    className="
                        bg-black
                        text-white
                        px-6
                        py-3
                        rounded-xl
                        hover:bg-gray-800
                        transition
                    "
                >
                    Explore Products
                </Link>
            </div>
        );
    }

    return (
        <div className="max-w-6xl mx-auto">

            <h1
                className="
                    text-3xl
                    md:text-4xl
                    font-bold
                    mb-8
                "
            >
                My Wishlist ❤️
            </h1>

            <div
                className="
                    grid
                    grid-cols-1
                    md:grid-cols-2
                    gap-6
                "
            >
                {wishlistItems.map((item) => (

                    <div
                        key={item._id}
                        className="
                            flex
                            gap-4
                            bg-white
                            rounded-2xl
                            shadow-md
                            p-4
                            items-center
                        "
                    >

                        <img
                            src={item.images[0]}
                            alt={item.title}
                            className="
                                w-32
                                h-32
                                object-cover
                                rounded-xl
                            "
                        />

                        <div className="flex-1">

                            <h2
                                className="
                                    text-xl
                                    font-semibold
                                "
                            >
                                {item.title}
                            </h2>

                            <p
                                className="
                                    text-green-600
                                    font-bold
                                    text-lg
                                    mt-2
                                "
                            >
                                ₹ {item.price}
                            </p>
                        </div>

                        <div className="flex flex-col gap-3">

                            <button
                                onClick={() => {

                                    addToCart(item);

                                    toast.success(
                                        "Added to cart 🛒"
                                    );
                                }}
                                className="
                                    bg-black
                                    text-white
                                    px-4
                                    py-2
                                    rounded-xl
                                    hover:bg-gray-800
                                    transition
                                "
                            >
                                Add To Cart
                            </button>

                            <button
                                onClick={() =>
                                    removeFromWishlist(
                                        item._id
                                    )
                                }
                                className="
                                    bg-red-500
                                    text-white
                                    px-4
                                    py-2
                                    rounded-xl
                                    hover:bg-red-600
                                    transition
                                "
                            >
                                Remove
                            </button>

                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Wishlist;