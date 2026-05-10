import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import toast from "react-hot-toast";

const Profile = () => {

    const { user } = useContext(AuthContext);

    const [addresses, setAddresses] = useState([]);

    const [newAddress, setNewAddress] =
        useState("");


    useEffect(() => {

        const savedAddresses =
            JSON.parse(
                localStorage.getItem(
                    "addresses"
                )
            ) || [];

        setAddresses(savedAddresses);

    }, []);


    const handleAddAddress = () => {

        if (!newAddress.trim()) {
            toast.error(
                "Please enter address"
            );
            return;
        }

        const updatedAddresses = [
            ...addresses,
            {
                id: Date.now(),
                text: newAddress,
            },
        ];

        setAddresses(updatedAddresses);

        localStorage.setItem(
            "addresses",
            JSON.stringify(updatedAddresses)
        );

        toast.success("Address added");

        setNewAddress("");
    };


    const handleDeleteAddress = (id) => {

        const filteredAddresses =
            addresses.filter(
                (item) => item.id !== id
            );

        setAddresses(filteredAddresses);

        localStorage.setItem(
            "addresses",
            JSON.stringify(filteredAddresses)
        );

        toast.success("Address removed");
    };

    return (
        <div className="max-w-5xl mx-auto">

            <h1
                className="
                    text-4xl
                    font-bold
                    mb-8
                "
            >
                My Profile
            </h1>

            {/* PROFILE CARD */}
            <div
                className="
                    bg-white
                    shadow-md
                    rounded-2xl
                    p-8
                    space-y-6
                    mb-10
                "
            >
                <div>
                    <p className="text-gray-500">
                        Full Name
                    </p>

                    <h2
                        className="
                            text-2xl
                            font-semibold
                        "
                    >
                        {user?.name}
                    </h2>
                </div>

                <div>
                    <p className="text-gray-500">
                        Email Address
                    </p>

                    <h2
                        className="
                            text-xl
                            font-medium
                        "
                    >
                        {user?.email}
                    </h2>
                </div>

                <div>
                    <p className="text-gray-500">
                        Account Status
                    </p>

                    <span
                        className="
                            inline-block
                            bg-green-100
                            text-green-700
                            px-4
                            py-2
                            rounded-full
                            text-sm
                            font-medium
                        "
                    >
                        Active
                    </span>
                </div>
            </div>


            <div
                className="
                    bg-white
                    shadow-md
                    rounded-2xl
                    p-8
                "
            >
                <h2
                    className="
                        text-3xl
                        font-bold
                        mb-6
                    "
                >
                    My Addresses
                </h2>


                <div
                    className="
                        flex
                        flex-col
                        sm:flex-row
                        gap-4
                        mb-8
                    "
                >
                    <input
                        type="text"
                        placeholder="Enter new address"
                        value={newAddress}
                        onChange={(e) =>
                            setNewAddress(
                                e.target.value
                            )
                        }
                        className="
                            flex-1
                            border
                            p-4
                            rounded-xl
                            outline-none
                        "
                    />

                    <button
                        onClick={handleAddAddress}
                        className="
                            bg-black
                            text-white
                            px-6
                            py-4
                            rounded-xl
                            hover:bg-gray-800
                            transition
                        "
                    >
                        Add Address
                    </button>
                </div>


                <div className="space-y-5">

                    {addresses.length === 0 ? (

                        <p className="text-gray-500">
                            No addresses added yet.
                        </p>

                    ) : (

                        addresses.map((address) => (

                            <div
                                key={address.id}
                                className="
                                    border
                                    rounded-2xl
                                    p-5
                                    flex
                                    justify-between
                                    items-center
                                    gap-4
                                "
                            >
                                <p
                                    className="
                                        text-gray-700
                                        leading-7
                                    "
                                >
                                    {address.text}
                                </p>

                                <button
                                    onClick={() =>
                                        handleDeleteAddress(
                                            address.id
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
                                    Delete
                                </button>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
};

export default Profile;