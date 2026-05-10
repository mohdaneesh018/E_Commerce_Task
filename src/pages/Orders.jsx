import { useEffect, useState } from "react";

const Orders = () => {

  const [orders, setOrders] = useState([]);

  useEffect(() => {

    const savedOrders =
      JSON.parse(localStorage.getItem("orders")) || [];

    setOrders(savedOrders);

  }, []);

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
        My Orders
      </h1>

      {
        orders.length === 0 ? (

          <p className="text-gray-500 text-lg">
            No Orders Yet
          </p>

        ) : (

          <div className="space-y-6">

            {
              orders.map((item, index) => (

                <div
                  key={index}
                  className="
                                        flex
                                        items-center
                                        justify-between
                                        bg-white
                                        rounded-2xl
                                        shadow-md
                                        p-6
                                    "
                >

                  <div className="flex items-center gap-4">

                    <img
                      src={
                        item.product?.images?.[0]
                        || item.images?.[0]
                      }
                      alt={
                        item.product?.title
                        || item.title
                      }
                      className="
                                                w-28
                                                h-28
                                                object-cover
                                                rounded-xl
                                            "
                    />

                    <div>

                      <h2
                        className="
                                                    text-2xl
                                                    font-semibold
                                                "
                      >
                        {item.product?.title}
                      </h2>

                      <p className="text-gray-500">
                        Qty : {item.quantity}
                      </p>

                      <p
                        className="
                                                    text-green-600
                                                    font-bold
                                                    text-2xl
                                                    mt-2
                                                "
                      >
                        ₹ {
                          item.product?.price
                          || item.price
                        }
                      </p>

                    </div>

                  </div>

                  <span
                    className={`
                      px-4
                      py-2
                      rounded-full
                      font-medium
                      ${item.status === "Delivered"
                        ? "bg-green-100 text-green-700"
                        : item.status === "Shipped"
                          ? "bg-blue-100 text-blue-700"
                          : item.status === "Out for Delivery"
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-red-100 text-red-700"
                      }
                    `}
                  >
                    {
                      item.status || "Pending"
                    }
                  </span>

                </div>

              ))
            }
          </div>
        )
      }

    </div>
  );
};

export default Orders;