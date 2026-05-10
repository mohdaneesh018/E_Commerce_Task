import API from "../api/axios";
import {
    createContext,
    useContext,
    useState,
    useEffect,
} from "react";


const CartContext = createContext();

export const useCart = () => useContext(CartContext);

const CartProvider = ({ children }) => {

    const [cartItems, setCartItems] =
        useState([]);


    const getCart = async () => {

        try {

            const response =
                await API.get("/cart", {
                    headers: {
                        Authorization:
                            localStorage.getItem(
                                "token"
                            ),
                    },
                });

            setCartItems(
                response.data.items || []
            );
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        getCart();
    }, []);


    const addToCart = async (product) => {
        try {
            await API.post(
                "/cart/add",

                {
                    productId: product._id,
                    quantity: 1,
                },

                {
                    headers: {
                        Authorization:
                            localStorage.getItem(
                                "token"
                            ),
                    },
                }
            );
            getCart();
        } catch (error) {
            console.log(error);
        }
    };


    const removeFromCart = async (id) => {
        try {
            await API.delete(
                "/cart/remove",

                {
                    data: {
                        productId: id,
                    },

                    headers: {
                        Authorization:
                            localStorage.getItem(
                                "token"
                            ),
                    },
                }
            );

            const updatedCart =
                cartItems.filter(
                    (item) =>
                        item.product._id !== id
                );

            setCartItems(updatedCart);
        } catch (error) {
            console.log(error);
        }
    };


    const clearCart = () => {

        setCartItems([]);

    };


    const increaseQty = async (id) => {

        const item = cartItems.find(
            (item) =>
                item.product._id === id
        );

        try {

            await API.put(
                "/cart/update",

                {
                    productId: id,

                    quantity:
                        item.quantity + 1,
                },

                {
                    headers: {
                        Authorization:
                            localStorage.getItem(
                                "token"
                            ),
                    },
                }
            );

            getCart();

        } catch (error) {

            console.log(error);

        }
    };


    const decreaseQty = async (id) => {

        const item = cartItems.find(
            (item) =>
                item.product._id === id
        );

        if (item.quantity === 1)
            return;

        try {

            await API.put(
                "/cart/update",

                {
                    productId: id,

                    quantity:
                        item.quantity - 1,
                },

                {
                    headers: {
                        Authorization:
                            localStorage.getItem(
                                "token"
                            ),
                    },
                }
            );

            getCart();

        } catch (error) {

            console.log(error);

        }
    };

    return (
        <CartContext.Provider
            value={{
                cartItems,
                addToCart,
                removeFromCart,
                increaseQty,
                decreaseQty,
                clearCart,
                setCartItems,
            }}
        >
            {children}
        </CartContext.Provider>
    );
};

export default CartProvider;