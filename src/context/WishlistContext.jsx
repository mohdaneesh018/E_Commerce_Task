import {
    createContext,
    useContext,
    useEffect,
    useState,
} from "react";


const WishlistContext = createContext();

export const useWishlist = () =>
    useContext(WishlistContext);

const WishlistProvider = ({ children }) => {

    const [wishlistItems, setWishlistItems] =
        useState(() => {
            const savedWishlist =
                localStorage.getItem(
                    "wishlistItems"
                );

            return savedWishlist
                ? JSON.parse(savedWishlist)
                : [];
        });

    useEffect(() => {
        localStorage.setItem(
            "wishlistItems",
            JSON.stringify(wishlistItems)
        );
    }, [wishlistItems]);


    const addToWishlist = (product) => {

        const existingProduct =
            wishlistItems.find(
                (item) =>
                    item._id === product._id
            );

        if (!existingProduct) {
            setWishlistItems([
                ...wishlistItems,
                product,
            ]);
        }
    };


    const removeFromWishlist = (id) => {

        const filteredItems =
            wishlistItems.filter(
                (item) => item._id !== id
            );

        setWishlistItems(filteredItems);
    };

    return (
        <WishlistContext.Provider
            value={{
                wishlistItems,
                addToWishlist,
                removeFromWishlist,
            }}
        >
            {children}
        </WishlistContext.Provider>
    );
};

export default WishlistProvider;