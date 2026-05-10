const SearchBar = ({
    search,
    setSearch,
    handleSearch,
}) => {
    return (
        <form
            onSubmit={handleSearch}
            className="mx-4"
        >
            <input
                type="text"
                placeholder="Search..."
                value={search}
                onChange={(e) =>
                    setSearch(e.target.value)
                }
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
    );
};

export default SearchBar;