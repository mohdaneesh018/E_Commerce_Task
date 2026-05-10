import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../api/axios";
import Loader from "../components/Loader";
import toast from "react-hot-toast";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { Star } from "lucide-react";

const ProductDetails = () => {

    const navigate = useNavigate();

    const { id } = useParams();

    const [product, setProduct] = useState(null);

    const [loading, setLoading] = useState(true);

    const { addToCart } = useCart();

    const { addToWishlist } = useWishlist();

    const [reviews, setReviews] = useState([]);

    const [name, setName] = useState("");

    const [comment, setComment] = useState("");

    const [rating, setRating] = useState(0);


    const getSingleProduct = async () => {
        try {
            const response = await API.get(`/products/${id}`);

            setProduct(response.data);
        } catch (error) {
            toast.error("Product not found");
            console.log(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getSingleProduct();

        const savedReviews =
            JSON.parse(
                localStorage.getItem(
                    `reviews-${id}`
                )
            ) || [];

        setReviews(savedReviews);

    }, [id]);

    const handleReviewSubmit = () => {

        if (!name || !comment || rating === 0) {
            toast.error(
                "Please fill all fields"
            );
            return;
        }

        const newReview = {
            id: Date.now(),
            name,
            comment,
            rating,
            date: new Date().toLocaleDateString(),
        };

        const updatedReviews = [
            newReview,
            ...reviews,
        ];

        setReviews(updatedReviews);

        localStorage.setItem(
            `reviews-${id}`,
            JSON.stringify(updatedReviews)
        );

        toast.success("Review added");

        setName("");
        setComment("");
        setRating(0);
    };

    const averageRating =
        reviews.length > 0
            ? (
                reviews.reduce(
                    (acc, item) =>
                        acc + item.rating,
                    0
                ) / reviews.length
            ).toFixed(1)
            : 0;

    if (loading) {
        return <Loader />;
    }

    return (
        <div
            className="
                max-w-7xl
                mx-auto
                grid
                grid-cols-1
                md:grid-cols-2
                gap-10
                items-center
            "
        >
            <div className="bg-white rounded-2xl overflow-hidden shadow-lg">
                <img
                    src={product.images[0]}
                    alt={product.title}
                    className="
                        md:h-[550px]
                        w-full
                        h-[400px]
                        object-cover
                    "
                />
            </div>


            <div className="space-y-5">
                <p
                    className="
                        text-sm
                        uppercase
                        text-gray-500
                        tracking-widest
                    "
                >
                    {product.category}
                </p>

                <h1
                    className="
                        text-3xl
                        md:text-5xl
                        font-bold
                    "
                >
                    {product.title}
                </h1>

                <p className="text-gray-600 leading-7">
                    {product.description}
                </p>

                <p
                    className="
                        text-4xl
                        font-bold
                        text-green-600
                    "
                >
                    ₹ {product.price}
                </p>

                <p className="font-medium">
                    Stock : {product.stock}
                </p>


                <div
                    className="
                        flex
                        flex-col
                        sm:flex-row
                        gap-4
                    "
                >
                    <button
                        onClick={() => {
                            addToCart(product);

                            toast.success("Product added to cart successfully");

                            setTimeout(() => {
                                navigate("/cart");
                            }, 1500);
                        }}

                        className="
                            bg-black
                            text-white
                            px-8
                            py-4
                            rounded-xl
                            hover:bg-gray-800
                            transition
                            duration-300
                            w-full
                        "
                    >
                        Add To Cart
                    </button>

                    <button
                        onClick={() => {
                            addToWishlist(product);

                            toast.success(
                                "Added to wishlist ❤️"
                            );
                        }}
                        className="
        border
        border-black
        px-8
        py-4
        rounded-xl
        hover:bg-black
        hover:text-white
        transition
        duration-300
        w-full
    "
                    >
                        Wishlist
                    </button>
                </div>

                <div className="mt-12">

                    <div className="mb-8">
                        <h2 className="text-2xl font-bold">
                            ⭐ {averageRating} / 5
                        </h2>

                        <p className="text-gray-500">
                            ({reviews.length} reviews)
                        </p>
                    </div>

                    <div
                        className="
            bg-white
            p-6
            rounded-2xl
            shadow-md
            mb-10
        "
                    >
                        <h2
                            className="
                text-2xl
                font-bold
                mb-5
            "
                        >
                            Write a Review
                        </h2>

                        <input
                            type="text"
                            placeholder="Your Name"
                            value={name}
                            onChange={(e) =>
                                setName(e.target.value)
                            }
                            className="
                w-full
                border
                p-3
                rounded-xl
                mb-4
                outline-none
            "
                        />

                        <div className="flex gap-2 mb-4">
                            {[1, 2, 3, 4, 5].map((star) => (
                                <Star
                                    key={star}
                                    onClick={() =>
                                        setRating(star)
                                    }
                                    className={`
                        cursor-pointer
                        transition
                        ${rating >= star
                                            ? "fill-yellow-400 text-yellow-400"
                                            : "text-gray-300"
                                        }
                    `}
                                />
                            ))}
                        </div>

                        <textarea
                            placeholder="Write your review..."
                            value={comment}
                            onChange={(e) =>
                                setComment(e.target.value)
                            }
                            rows="4"
                            className="
                w-full
                border
                p-3
                rounded-xl
                outline-none
                mb-4
            "
                        />

                        <button
                            onClick={handleReviewSubmit}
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
                            Submit Review
                        </button>
                    </div>

                    <div className="space-y-5">

                        {reviews.map((review) => (
                            <div
                                key={review.id}
                                className="
                    bg-white
                    p-5
                    rounded-2xl
                    shadow-md
                "
                            >
                                <div
                                    className="
                        flex
                        justify-between
                        items-center
                        mb-2
                    "
                                >
                                    <h3 className="font-bold text-lg">
                                        {review.name}
                                    </h3>

                                    <span className="text-gray-400 text-sm">
                                        {review.date}
                                    </span>
                                </div>

                                <div className="flex mb-3">
                                    {[...Array(review.rating)].map(
                                        (_, i) => (
                                            <Star
                                                key={i}
                                                className="
                                    fill-yellow-400
                                    text-yellow-400
                                    w-5
                                    h-5
                                "
                                            />
                                        )
                                    )}
                                </div>

                                <p className="text-gray-600">
                                    {review.comment}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;