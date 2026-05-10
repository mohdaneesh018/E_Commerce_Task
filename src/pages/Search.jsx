import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import API from "../api/axios";
import ProductCard from "../components/ProductCard";
import Loader from "../components/Loader";

const Search = () => {

    const [searchParams] =
        useSearchParams();

    const query = searchParams.get("q");

    const [products, setProducts] =
        useState([]);

    const [loading, setLoading] =
        useState(true);


    const searchProducts = async () => {

        try {

            const response =
                await API.get(
                    `/products?search=${query}`
                );

            setProducts(
                response.data.products
            );

        } catch (error) {

            console.log(error);

        } finally {

            setLoading(false);
        }
    };

    useEffect(() => {

        searchProducts();

    }, [query]);

    if (loading) {
        return <Loader />;
    }

    return (
        <div className="max-w-7xl mx-auto">

            <h1
                className="
                    text-3xl
                    md:text-4xl
                    font-bold
                    mb-8
                "
            >
                Search Results for "{query}"
            </h1>

            {products.length === 0 ? (

                <div
                    className="
                        text-center
                        py-20
                    "
                >
                    <h2
                        className="
                            text-3xl
                            font-bold
                            mb-4
                        "
                    >
                        No Products Found 😢
                    </h2>

                    <p className="text-gray-500">
                        Try searching with
                        another keyword.
                    </p>
                </div>

            ) : (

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
                    {products.map((product) => (

                        <ProductCard
                            key={product._id}
                            product={product}
                        />
                    ))}
                </div>
            )}
        </div>
    );
};

export default Search;