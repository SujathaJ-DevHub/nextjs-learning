"use client";
import { useState } from "react";

const Page = () => {
  const [name, setName] = useState("");
  const [model, setModel] = useState("");
  const [price, setPrice] = useState("");

  const LaptopHandler = async (e) => {
    e.preventDefault();
    // this is async function because we are calling API inside of it
    const response = await fetch("http://localhost:3000/api/products/laptops", {
      method: "POST",
      headers: {
        "Content-type": "application/json",
      },
      body: JSON.stringify({ name, laptopmodel: model, laptopprice: price }),
    });
    if (response.ok) {
      alert("Laptop added successfully");
    }
    setName("");
    setModel("");
    setPrice("");
  };

  return (
    <div>
      <form>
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
            value={model}
            onChange={(e) => setModel(e.target.value)}
          />
        </div>
        <div>
          <h2>Price</h2>
          <input
            type="text"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />
        </div>
        <button type="submit" onClick={LaptopHandler}>
          Submit
        </button>
      </form>
    </div>
  );
};

export default Page;
