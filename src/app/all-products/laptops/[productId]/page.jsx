"use client";
import { useState, useEffect } from "react";

const Page = ({ params }) => {
  console.log("params are:", params);
  const id = params.productId;
  console.log("id is:", id);
  const [name, setName] = useState("");
  const [laptopmodel, setLaptopmodel] = useState("");
  const [laptopprice, setLaptopprice] = useState("");

  const getProductHandler = async () => {
    const response = await fetch(
      `http://localhost:3000/api/products/laptops/update/${id}`
    );
    const singleRecord = await response.json();
    console.log("checking for single record", singleRecord);
    setName(singleRecord.productId.name);
    setLaptopmodel(singleRecord.productId.laptopmodel);
    setLaptopprice(singleRecord.productId.laptopprice);
  };

  useEffect(() => {
    getProductHandler();
  }, []);

  const updateProductHandler = async (e) => {
    e.preventDefault();
    const response = await fetch(
      `http://localhost:3000/api/products/laptops?id=${id}`,
      {
        method: "PUT",
        headers: {
          "Content-type": "application/json",
        },
        body: JSON.stringify({
          name,
          laptopmodel: laptopmodel,
          laptopprice: laptopprice,
        }),
      }
    );
    const result = await response.json();
    console.log("This is updated product", result);
    alert("Product udpated");
  };
  return (
    <div>
      <form onSubmit={updateProductHandler}>
        <div>
          <h2>Laptop Name</h2>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div>
          <h2>Model</h2>
          <input
            type="text"
            value={laptopmodel}
            onChange={(e) => setLaptopmodel(e.target.value)}
          />
        </div>
        <div>
          <h2>Price</h2>
          <input
            type="text"
            value={laptopprice}
            onChange={(e) => setLaptopprice(e.target.value)}
          />
        </div>
        <button type="submit">Update Product</button>
      </form>
    </div>
  );
};
export default Page;
