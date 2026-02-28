import React, { useState, useEffect } from "react";
import "./List.css";
import axios from "axios";
import { toast } from "react-toastify";
const List = ({ url }) => {
  // const url = "http://localhost:4000";
  const [list, setList] = useState([]);
  const fetchList = async () => {
    const res = await axios.get(`${url}/api/food/list`);
    // console.log(res.data);
    if (res.data.success) {
      setList(res.data.data);
    } else {
      toast.error(res.data.message);
    }
  };
  const removeFood = async (foodId) => {
    // console.log(foodId);
    const res = await axios.post(`${url}/api/food/remove`, { id: foodId });
    await fetchList(); // Refresh the list after deletion
    if (res.data.success) {
      toast.success(res.data.message);
    } else {
      toast.error(res.data.message);
    }
  };
  useEffect(() => {
    fetchList();
  }, []);
  return (
    <div className="list add flex-col">
      <p>All foods List</p>
      <div className="list-table-format title">
        <b>Image</b>
        <b>Name</b>
        <b>Category</b>
        <b>Price</b>
        <b>Action</b>
      </div>
      {list.map((item, index) => {
        return (
          <div className="divlist-table-format" key={index}>
            <img src={`${url}/images/` + item.image} alt="" />
            <p>{item.name}</p>
            <p>{item.category}</p>
            <p>{item.price}</p>
            <p>
              {/* <button className="btn">Edit</button> */}
              <button
                className="btn"
                onClick={() => {
                  removeFood(item._id);
                }}
              >
                Delete
              </button>
            </p>
          </div>
        );
      })}
    </div>
  );
};

export default List;
