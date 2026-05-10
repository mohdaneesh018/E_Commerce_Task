import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useCart } from "../context/CartContext";

const Cart = () => {

  const {
    cartItems,
    setCartItems,
    removeFromCart,
    increaseQty,
    decreaseQty,
  } = useCart();

  const navigate = useNavigate();

  const totalPrice = cartItems.reduce(
    (total, item) =>
      total +
      item.product.price *
      item.quantity,
    0
  );

  const handleCheckout = () => {

    const oldOrders =
      JSON.parse(
        localStorage.getItem(
          "orders"
        )
      ) || [];

    const updatedOrders = [
      ...oldOrders,
      ...cartItems.map((item) => ({
        ...item,
        status: [
          "Pending",
          "Shipped",
          "Out for Delivery",
          "Delivered",
        ][Math.floor(Math.random() * 4)],
      })),
    ];

    localStorage.setItem(
      "orders",
      JSON.stringify(updatedOrders)
    );

    setCartItems([]);

    toast.success(
      "Order placed successfully"
    );

    navigate("/orders");
  };


  if (cartItems.length === 0) {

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
          Your Cart is Empty 🛒
        </h1>

        <p
          className="
                        text-gray-500
                        mb-6
                    "
        >
          Looks like you
          haven't added
          anything yet.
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
          Continue Shopping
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
        My Cart
      </h1>

      <div
        className="
                    grid
                    grid-cols-1
                    md:grid-cols-2
                    gap-6
                "
      >
        <div className="space-y-6">

          {cartItems.map((item) => (

            <div
              key={item.product._id}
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
                src={
                  item.product
                    .images[0]
                }

                alt={
                  item.product
                    .title
                }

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
                  {
                    item.product
                      .title
                  }
                </h2>

                <div
                  className="
                                        flex
                                        items-center
                                        gap-3
                                        mt-3
                                    "
                >
                  <button
                    onClick={() =>
                      decreaseQty(
                        item
                          .product
                          ._id
                      )
                    }

                    className="
                                            w-10
                                            h-10
                                            rounded-lg
                                            border
                                            border-gray-300
                                            bg-white
                                            hover:bg-gray-100
                                            transition
                                            text-xl
                                            font-bold
                                            shadow-sm
                                        "
                  >
                    -
                  </button>

                  <span
                    className="
                                            text-lg
                                            font-semibold
                                            w-5
                                            text-center
                                        "
                  >
                    {
                      item.quantity
                    }
                  </span>

                  <button
                    onClick={() =>
                      increaseQty(
                        item
                          .product
                          ._id
                      )
                    }

                    className="
                                            w-10
                                            h-10
                                            rounded-lg
                                            bg-black
                                            text-white
                                            hover:bg-gray-800
                                            transition
                                            text-xl
                                            font-bold
                                        "
                  >
                    +
                  </button>
                </div>

                <p
                  className="
                                        text-green-600
                                        font-bold
                                        text-lg
                                        mt-3
                                    "
                >
                  ₹ {
                    item.product
                      .price
                  }
                </p>
              </div>

              <button
                onClick={() =>
                  removeFromCart(
                    item
                      .product
                      ._id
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
          ))}
        </div>

        <div
          className="
                        bg-white
                        p-6
                        rounded-2xl
                        shadow-md
                        h-fit
                    "
        >
          <h2
            className="
                            text-2xl
                            font-bold
                            mb-6
                        "
          >
            Cart Summary
          </h2>

          <div
            className="
                            flex
                            justify-between
                            items-center
                            mb-6
                        "
          >
            <span className="text-lg">
              Total Price
            </span>

            <span
              className="
                                text-3xl
                                font-bold
                                text-green-600
                            "
            >
              ₹ {totalPrice}
            </span>
          </div>

          <button
            onClick={
              handleCheckout
            }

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
            Checkout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;