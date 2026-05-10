import { useEffect, useState } from "react";

import API from "../api/axios";

import ProductCard from "../components/ProductCard";

import Loader from "../components/Loader";

const Home = () => {
    const [products, setProducts] = useState([]);

    const [loading, setLoading] = useState(true);

    const [selectedCategory, setSelectedCategory] = useState("All");

    const [selectedPrice, setSelectedPrice] = useState("All");

    const [selectedRating, setSelectedRating] = useState("All");

    const [currentPage, setCurrentPage] = useState(1);

    const productsPerPage = 4;


    const getProducts = async () => {
        try {
            const response = await API.get("/products");

            setProducts(response.data.products);
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    };


    const categories = [
        "All",
        ...new Set(
            products.map((p) => p.category)
        ),
    ];


    const filteredProducts = products.filter(
        (product) => {


            const categoryMatch =
                selectedCategory === "All" ||
                product.category ===
                selectedCategory;


            let priceMatch = true;

            if (selectedPrice === "under2000") {
                priceMatch = product.price < 2000;
            }

            if (selectedPrice === "under5000") {
                priceMatch = product.price < 5000;
            }

            if (selectedPrice === "above10000") {
                priceMatch = product.price > 10000;
            }


            let ratingMatch = true;

            const rating =
                product.rating || 0;

            if (selectedRating === "4") {
                ratingMatch = rating >= 4;
            }

            if (selectedRating === "3") {
                ratingMatch = rating >= 3;
            }

            return (
                categoryMatch &&
                priceMatch &&
                ratingMatch
            );
        }
    );

    const lastProductIndex =
        currentPage * productsPerPage;

    const firstProductIndex =
        lastProductIndex - productsPerPage;

    const currentProducts =
        filteredProducts.slice(
            firstProductIndex,
            lastProductIndex
        );

    const totalPages = Math.ceil(
        filteredProducts.length /
        productsPerPage
    );

    useEffect(() => {
        getProducts();
    }, []);

    if (loading) {
        return <Loader />;
    }

    return (
        <div className="max-w-7xl mx-auto p-5">
            <h1
                className="
                    text-3xl
                    md:text-4xl
                    font-bold
                    mb-8
                "
            >
                Latest Products
            </h1>


            <div className="mb-8">
                <select
                    value={selectedCategory}
                    onChange={(e) =>
                        setSelectedCategory(
                            e.target.value
                        )
                    }
                    className="
                        px-4
                        py-3
                        rounded-xl
                        border
                        border-gray-300
                        bg-white
                        outline-none
                    "
                >
                    {categories.map(
                        (category) => (
                            <option
                                key={category}
                                value={category}
                            >
                                {category}
                            </option>
                        )
                    )}
                </select>
            </div>

            <div className="mb-8">
                <select
                    value={selectedPrice}
                    onChange={(e) =>
                        setSelectedPrice(
                            e.target.value
                        )
                    }
                    className="
            px-4
            py-3
            rounded-xl
            border
            border-gray-300
            bg-white
            outline-none
        "
                >
                    <option value="All">
                        All Prices
                    </option>

                    <option value="under2000">
                        Under ₹2000
                    </option>

                    <option value="under5000">
                        Under ₹5000
                    </option>

                    <option value="above10000">
                        Above ₹10000
                    </option>
                </select>
            </div>

            <div className="mb-8">
                <select
                    value={selectedRating}
                    onChange={(e) =>
                        setSelectedRating(
                            e.target.value
                        )
                    }
                    className="
            px-4
            py-3
            rounded-xl
            border
            border-gray-300
            bg-white
            outline-none
        "
                >
                    <option value="All">
                        All Ratings
                    </option>

                    <option value="4">
                        4★ & Above
                    </option>

                    <option value="3">
                        3★ & Above
                    </option>
                </select>
            </div>


            <div
                className="
                    grid
                    grid-cols-1
                    sm:grid-cols-2
                    md:grid-cols-3
                    lg:grid-cols-4
                    gap-6
                "
            >
                {currentProducts.map(
                    (product) => (
                        <ProductCard
                            key={product._id}
                            product={product}
                        />
                    )
                )}
            </div>

            <div
                className="
        flex
        justify-center
        gap-3
        mt-10
        flex-wrap
    "
            >
                {[...Array(totalPages)].map(
                    (_, index) => (

                        <button
                            key={index}

                            onClick={() =>
                                setCurrentPage(
                                    index + 1
                                )
                            }

                            className={`
                    px-4
                    py-2
                    rounded-xl
                    border
                    transition

                    ${currentPage ===
                                    index + 1
                                    ? "bg-black text-white"
                                    : "bg-white"
                                }
                `}
                        >
                            {index + 1}
                        </button>
                    )
                )}
            </div>
        </div>
    );
};

export default Home;