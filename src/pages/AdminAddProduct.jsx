import { useState } from "react";
import toast from "react-hot-toast";
import API from "../api/axios";

const AdminAddProduct = () => {

    const [title, setTitle] = useState("");

    const [description, setDescription] = useState("");

    const [price, setPrice] = useState("");

    const [category, setCategory] = useState("");

    const [image, setImage] = useState("");

    const [stock, setStock] = useState("");

    const [rating, setRating] = useState("");


    const handleAddProduct = async (e) => {

        e.preventDefault();

        try {

            const productData = {
                title,
                description,
                price,
                category,
                images: [image],
                stock,
                rating,
            };

            const response =
                await API.post(
                    "/products",
                    productData
                );

            toast.success(
                response.data.message
            );

            setTitle("");
            setDescription("");
            setPrice("");
            setCategory("");
            setImage("");
            setStock("");
            setRating("");

        } catch (error) {

            toast.error(
                error.response.data.message
            );

            console.log(error);
        }
    };

    return (
        <div className="max-w-3xl mx-auto">

            <h1
                className="
                    text-4xl
                    font-bold
                    mb-8
                "
            >
                Add Product
            </h1>

            <form
                onSubmit={handleAddProduct}
                className="
                    bg-white
                    shadow-md
                    rounded-2xl
                    p-8
                    space-y-5
                "
            >

                <input
                    type="text"
                    placeholder="Product Title"
                    value={title}
                    onChange={(e) =>
                        setTitle(
                            e.target.value
                        )
                    }
                    className="
                        w-full
                        border
                        p-3
                        rounded-xl
                        outline-none
                    "
                    required
                />

                <textarea
                    placeholder="Description"
                    value={description}
                    onChange={(e) =>
                        setDescription(
                            e.target.value
                        )
                    }
                    className="
                        w-full
                        border
                        p-3
                        rounded-xl
                        outline-none
                        h-32
                    "
                    required
                />

                <input
                    type="number"
                    placeholder="Price"
                    value={price}
                    onChange={(e) =>
                        setPrice(
                            e.target.value
                        )
                    }
                    className="
                        w-full
                        border
                        p-3
                        rounded-xl
                        outline-none
                    "
                    required
                />

                <input
                    type="text"
                    placeholder="Category"
                    value={category}
                    onChange={(e) =>
                        setCategory(
                            e.target.value
                        )
                    }
                    className="
                        w-full
                        border
                        p-3
                        rounded-xl
                        outline-none
                    "
                    required
                />

                <input
                    type="text"
                    placeholder="Image URL"
                    value={image}
                    onChange={(e) =>
                        setImage(
                            e.target.value
                        )
                    }
                    className="
                        w-full
                        border
                        p-3
                        rounded-xl
                        outline-none
                    "
                    required
                />

                <input
                    type="number"
                    placeholder="Stock"
                    value={stock}
                    onChange={(e) =>
                        setStock(
                            e.target.value
                        )
                    }
                    className="
                        w-full
                        border
                        p-3
                        rounded-xl
                        outline-none
                    "
                    required
                />

                <input
                    type="number"
                    placeholder="Rating (1-5)"
                    value={rating}
                    onChange={(e) =>
                        setRating(
                            e.target.value
                        )
                    }
                    className="
                        w-full
                        border
                        p-3
                        rounded-xl
                        outline-none
                    "
                    min="1"
                    max="5"
                    step="0.1"
                    required
                />

                <button
                    type="submit"
                    className="
                        w-full
                        bg-black
                        text-white
                        py-3
                        rounded-xl
                        hover:bg-gray-800
                        transition
                    "
                >
                    Add Product
                </button>
            </form>
        </div>
    );
};

export default AdminAddProduct;