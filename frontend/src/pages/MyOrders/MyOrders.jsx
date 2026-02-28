import "./MyOrders.css";

import axios from "axios";
import { useContext, useEffect, useState } from "react";
import React from "react";

import { assets } from "../../assets/assets";
import { StoreContext } from "../../context/StoreContext";
const MyOrders = () => {
  const { token, url } = useContext(StoreContext);
  const [data, setData] = useState([]);

  const fetchOrders = async () => {
    const res = await axios.post(
      url + "/api/order/userorders",
      {},
      { headers: { token: token } }
    );
    console.log("111", res.data.data);
    setData(res.data.data);
  };
  useEffect(() => {
    if (token) {
      fetchOrders(); // <--- 必须在这里调用函数
    }
  }, [token]);
  return (
    <div className="my-orders">
      <div className="container">
        <h2>My Orders</h2>
        {data?.map((order, index) => {
          return (
            <div key={index} className="my-orders-order">
              <img src={assets.parcel_icon} alt="" />
              <p>
                {order.items.map((item, index) => {
                  if (index === order.items.length - 1) {
                    return item.name + " x " + item.quantity;
                  } else {
                    return item.name + " x " + item.quantity + ", ";
                  }
                })}
              </p>
              <p>${order.amount}.00</p>
              <p>Items:{order.items.length}</p>
              <p>
                <span>&#x25cf;</span>
                <b>{order.status}</b>
              </p>
              <button onClick={fetchOrders}>Track Order</button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default MyOrders;
