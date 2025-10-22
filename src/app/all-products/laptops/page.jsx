"use client";
import Link from "next/link";
import { useState, useEffect } from "react";

const Page = () => {
  const [laptops, setLaptops] = useState([]);

  const productHandler = async () => {
    const response = await fetch("http://localhost:3000/api/products/laptops");
    const resData = await response.json();
    console.log(resData);
    setLaptops(resData);
  };
  useEffect(() => {
    productHandler();
  }, []);

  const productDeleteHandler = async (productId) => {
    const response = await fetch(
      `http://localhost:3000/api/products/laptops?id=${productId}`,
      {
        method: "DELETE",
      }
    );
    const result = await response.json();
    console.log("Deleted product", result);
    setLaptops(laptops.filter((item) => item._id !== productId));
    alert("Product deleted successfully");
  };
  return (
    <div>
      <h1>Laptop Products</h1>
      <table border="1">
        <thead>
          <tr>
            <th>Laptop ID</th>
            <th>Title</th>
            <th>Model</th>
            <th>Price</th>
            <th>Action</th>
          </tr>
        </thead>
        {laptops.map((item) => {
          return (
            <tr key={item._id}>
              <td>{item._id}</td>
              <td>{item.name}</td>
              <td>{item.laptopmodel}</td>
              <td>{item.laptopprice}</td>
              <td>
                <Link href={`/all-products/laptops/${item._id}`}>
                  <button>Update</button>
                </Link>
              </td>
              <td>
                <button onClick={() => productDeleteHandler(item._id)}>
                  Delete
                </button>
              </td>
            </tr>
          );
        })}
      </table>
    </div>
  );
};
export default Page;
