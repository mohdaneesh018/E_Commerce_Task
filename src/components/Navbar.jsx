import { Link, useNavigate } from "react-router-dom";
import { useContext, useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { AuthContext } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import API from "../api/axios";


const Navbar = () => {

    const { user, logout } = useContext(AuthContext);

    const [search, setSearch] = useState("");

    const [menuOpen, setMenuOpen] = useState(false);

    const [suggestions, setSuggestions] = useState([]);

    const [allProducts, setAllProducts] = useState([]);

    const navigate = useNavigate();

    const { cartItems } = useCart();

    const { wishlistItems } = useWishlist();


    const handleSearch = (e) => {

        e.preventDefault();

        if (!search.trim()) return;

        navigate(`/search?q=${search}`);

        setSuggestions([]);
    };


    useEffect(() => {

        const getProducts = async () => {

            try {

                const response =
                    await API.get(
                        "/products"
                    );

                setAllProducts(
                    response.data.products
                );

            } catch (error) {

                console.log(error);
            }
        };

        getProducts();

    }, []);

    return (
        <>
            <nav
                className="
                    bg-black
                    text-white
                    px-6
                    py-4
                    flex
                    items-center
                    justify-between
                    flex-wrap
                    gap-4
                "
            >
                <Link
                    to="/"
                    className="
                        text-2xl
                        font-bold
                    "
                >
                    E-Commerce
                </Link>

                <div
                    className="
                        relative
                    "
                >
                    <form
                        onSubmit={
                            handleSearch
                        }
                        className="mx-4"
                    >
                        <input
                            type="text"

                            placeholder="Search..."

                            value={search}

                            onChange={(e) => {

                                const value =
                                    e.target.value;

                                setSearch(
                                    value
                                );

                                if (
                                    value.trim() ===
                                    ""
                                ) {

                                    setSuggestions(
                                        []
                                    );

                                } else {

                                    const filtered =
                                        allProducts.filter(
                                            (
                                                product
                                            ) =>
                                                product.title
                                                    .toLowerCase()
                                                    .includes(
                                                        value.toLowerCase()
                                                    )
                                        );

                                    setSuggestions(
                                        filtered.slice(
                                            0,
                                            5
                                        )
                                    );
                                }
                            }}

                            className="
                                w-56
                                px-4
                                py-2
                                rounded-lg
                                border
                                border-gray-300
                                text-black
                                bg-white
                                outline-none
                            "
                        />
                    </form>

                    {
                        suggestions.length >
                        0 && (

                            <div
                                className="
                                    absolute
                                    bg-white
                                    text-black
                                    mt-2
                                    w-56
                                    rounded-xl
                                    shadow-lg
                                    overflow-hidden
                                    z-50
                                    left-4
                                "
                            >

                                {
                                    suggestions.map(
                                        (
                                            product
                                        ) => (

                                            <div
                                                key={
                                                    product._id
                                                }

                                                onClick={() => {

                                                    navigate(
                                                        `/product/${product._id}`
                                                    );

                                                    setSuggestions(
                                                        []
                                                    );

                                                    setSearch(
                                                        ""
                                                    );
                                                }}

                                                className="
                                                    px-4
                                                    py-3
                                                    hover:bg-gray-100
                                                    cursor-pointer
                                                    border-b
                                                "
                                            >

                                                {
                                                    product.title
                                                }

                                            </div>
                                        )
                                    )
                                }

                            </div>
                        )
                    }
                </div>

                <div
                    className="
                        hidden
                        md:flex
                        items-center
                        gap-4
                        text-sm
                        md:text-base
                    "
                >

                    <Link to="/">
                        Home
                    </Link>

                    <Link to="/cart">
                        Cart (
                        {
                            cartItems.length
                        }
                        )
                    </Link>

                    <Link to="/wishlist">
                        Wishlist (
                        {
                            wishlistItems.length
                        }
                        )
                    </Link>

                    <Link to="/orders">
                        Orders
                    </Link>

                    {user ? (
                        <>
                            <Link to="/profile">
                                Profile
                            </Link>

                            <button
                                onClick={
                                    logout
                                }

                                className="
                                    bg-red-500
                                    px-3
                                    py-1
                                    rounded-lg
                                "
                            >
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to="/login">
                                Login
                            </Link>

                            <Link to="/register">
                                Register
                            </Link>
                        </>
                    )}
                </div>


                <button
                    className="
                        md:hidden
                    "

                    onClick={() =>
                        setMenuOpen(
                            !menuOpen
                        )
                    }
                >
                    {menuOpen ? (
                        <X size={30} />
                    ) : (
                        <Menu size={30} />
                    )}
                </button>
            </nav>


            {menuOpen && (

                <div
                    className="
                        md:hidden
                        bg-black
                        text-white
                        px-6
                        pb-4
                        flex
                        flex-col
                        gap-4
                    "
                >

                    <Link to="/">
                        Home
                    </Link>

                    <Link to="/cart">
                        Cart (
                        {
                            cartItems.length
                        }
                        )
                    </Link>

                    <Link to="/wishlist">
                        Wishlist (
                        {
                            wishlistItems.length
                        }
                        )
                    </Link>

                    <Link to="/orders">
                        Orders
                    </Link>

                    {user ? (
                        <>
                            <Link to="/profile">
                                {
                                    user.name
                                }
                            </Link>

                            <button
                                onClick={
                                    logout
                                }

                                className="
                                    bg-red-500
                                    px-3
                                    py-2
                                    rounded-lg
                                    w-fit
                                "
                            >
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to="/login">
                                Login
                            </Link>

                            <Link to="/register">
                                Register
                            </Link>
                        </>
                    )}
                </div>
            )}
        </>
    );
};

export default Navbar;