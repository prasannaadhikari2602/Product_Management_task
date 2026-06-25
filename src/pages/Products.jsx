import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Products = () => {
  const [ProductName, setProductName] = useState("");
  const [Description, setDesciption] = useState("");
  const [Price, setPrice] = useState("");
  const [URL, setURL] = useState("");
  const [SingleDelete, setSingleDelete] = useState("");

  const [List, setList] = useState(() => {
    const products = localStorage.getItem("Products");
    return products ? JSON.parse(products) : [];
  });

  useEffect(() => {
    localStorage.setItem("Products", JSON.stringify(List));
  }, [List]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!ProductName || !Description || !Price || !URL) {
      toast.error("Please fill all fields.");
      return;
    }

    const data = {
      name: ProductName,
      description: Description,
      price: Price,
      url: URL,
    };

    setList([...List, data]);

    toast.success("Product Added Successfully.");

    setProductName("");
    setDesciption("");
    setPrice("");
    setURL("");
  };

  const handleClear = () => {
    localStorage.removeItem("Products");
    setList([]);
    toast.success("All products removed.");
  };

  const handleSingleDelete = (e) => {
    e.preventDefault();

    if (SingleDelete.trim() === "") {
      toast.error("Please enter a Product ID");
      return;
    }

    const index = Number(SingleDelete);

    if (!Number.isInteger(index)) {
      toast.error("Product ID must be a number");
      return;
    }

    if (index < 0 || index >= List.length) {
      toast.error("Product ID does not exist");
      return;
    }

    const updatedList = List.filter((_, i) => i !== index);

    setList(updatedList);
    setSingleDelete("");

    toast.success("Product deleted successfully.");
  };
  const [UpdateId, setUpdateId] = useState("");
  const [UpdateName, setUpdateName] = useState("");
  const [UpdateDescription, setUpdateDescription] = useState("");
  const [UpdatePrice, setUpdatePrice] = useState("");
  const [UpdateURL, setUpdateURL] = useState("");

  const handleUpdate = (e) => {
    e.preventDefault();

    if (UpdateId.trim() === "") {
      toast.error("Please enter a Product ID");
      return;
    }

    const index = Number(UpdateId);

    if (!Number.isInteger(index) || index < 0 || index >= List.length) {
      toast.error("Invalid Product ID");
      return;
    }

    if (!UpdateName || !UpdateDescription || !UpdatePrice || !UpdateURL) {
      toast.error("Please fill all update fields");
      return;
    }

    const updatedList = [...List];

    updatedList[index] = {
      name: UpdateName,
      description: UpdateDescription,
      price: UpdatePrice,
      url: UpdateURL,
    };

    setList(updatedList);

    setUpdateId("");
    setUpdateName("");
    setUpdateDescription("");
    setUpdatePrice("");
    setUpdateURL("");

    toast.success("Product Updated Successfully.");
  };

  return (
    <div className="min-h-screen w-full py-10 px-6 ">
      {/* Forms Section */}
      <div className="flex flex-col lg:flex-row justify-center gap-6">
        {/* Add Product Form */}
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-lg bg-white p-8 rounded-2xl shadow-lg space-y-5"
        >
          <h2 className="text-3xl font-bold text-center text-gray-800">
            Add Product
          </h2>

          <div>
            <label className="block mb-2 text-sm font-medium text-gray-700">
              Product Name
            </label>

            <input
              type="text"
              value={ProductName}
              onChange={(e) => setProductName(e.target.value)}
              placeholder="Enter product name"
              className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
          </div>

          <div>
            <label className="block mb-2 text-sm font-medium text-gray-700">
              Description
            </label>

            <textarea
              rows="4"
              value={Description}
              onChange={(e) => setDesciption(e.target.value)}
              placeholder="Enter product description"
              className="w-full px-4 py-3 border rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
          </div>

          <div>
            <label className="block mb-2 text-sm font-medium text-gray-700">
              Price
            </label>

            <input
              type="number"
              value={Price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="Enter price"
              className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
          </div>

          <div>
            <label className="block mb-2 text-sm font-medium text-gray-700">
              Product Image URL
            </label>

            <input
              type="url"
              value={URL}
              onChange={(e) => setURL(e.target.value)}
              placeholder="https://example.com/image.jpg"
              className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-amber-600 hover:bg-amber-700 text-white py-3 rounded-lg font-semibold transition"
          >
            Add Product
          </button>
        </form>

        {/* Delete Product By ID */}
        <form
          onSubmit={handleSingleDelete}
          className="bg-white p-6 rounded-2xl shadow-lg h-fit w-full max-w-sm"
        >
          <h3 className="text-2xl font-bold mb-4">Delete Product</h3>

          <p className="text-gray-500 mb-4">
            Enter the Product ID shown on each card.
          </p>

          <input
            type="number"
            value={SingleDelete}
            onChange={(e) => setSingleDelete(e.target.value)}
            placeholder="Product ID"
            className="w-full border px-4 py-3 rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-red-500"
          />

          <button
            type="submit"
            className="w-full bg-red-500 hover:bg-red-600 text-white py-3 rounded-lg font-semibold"
          >
            Delete Product
          </button>
        </form>
        <form
          onSubmit={handleUpdate}
          className="bg-white p-6 rounded-2xl shadow-lg w-full max-w-sm space-y-4"
        >
          <h3 className="text-2xl font-bold text-gray-800">Update Product</h3>

          <input
            type="number"
            placeholder="Product ID"
            value={UpdateId}
            onChange={(e) => setUpdateId(e.target.value)}
            className="w-full border px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <input
            type="text"
            placeholder="New Product Name"
            value={UpdateName}
            onChange={(e) => setUpdateName(e.target.value)}
            className="w-full border px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <textarea
            rows="3"
            placeholder="New Description"
            value={UpdateDescription}
            onChange={(e) => setUpdateDescription(e.target.value)}
            className="w-full border px-4 py-3 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <input
            type="number"
            placeholder="New Price"
            value={UpdatePrice}
            onChange={(e) => setUpdatePrice(e.target.value)}
            className="w-full border px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <input
            type="url"
            placeholder="New Image URL"
            value={UpdateURL}
            onChange={(e) => setUpdateURL(e.target.value)}
            className="w-full border px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <button
            type="submit"
            className="w-full bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-lg font-semibold transition"
          >
            Update Product
          </button>
        </form>
      </div>

      {/* Products Section */}
      <div className="max-w-7xl mx-auto mt-16">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-8">
          <h2 className="text-3xl font-bold text-gray-800">Products</h2>

          <button
            onClick={handleClear}
            className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-lg transition"
          >
            Clear All
          </button>
        </div>

        {List.length === 0 ? (
          <div className="bg-white p-10 rounded-xl shadow text-center">
            <p className="text-gray-500 text-lg">No products added yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {List.map((list, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl hover:-translate-y-1 transition duration-300"
              >
                <img
                  src={list.url}
                  alt={list.name}
                  className="w-full h-56 object-cover"
                />

                <div className="p-5">
                  <p className="text-sm text-gray-500 mb-2">
                    Product ID: {index}
                  </p>

                  <h3 className="text-xl font-bold text-gray-800 mb-2">
                    {list.name}
                  </h3>

                  <p className="text-gray-600 mb-4 line-clamp-2">
                    {list.description}
                  </p>

                  <p className="text-2xl font-bold text-amber-600 mb-4">
                    Rs. {list.price}
                  </p>

                  <NavLink
                    to={`/products/${index}`}
                    className="block text-center bg-amber-600 hover:bg-amber-700 text-white py-2 rounded-lg font-medium transition"
                  >
                    View Product
                  </NavLink>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
};

export default Products;
