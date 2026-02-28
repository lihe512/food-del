import "./Verify.css";

import axios from "axios";
import React, { useContext, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";

import { StoreContext } from "../../context/StoreContext";
const Verify = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const success = searchParams.get("success");
  const orderId = searchParams.get("orderId");
  const { url } = useContext(StoreContext);
  const navigate = useNavigate();
  const verifyPayment = async () => {
    const res = await axios.post(url + "/api/order/verify", {
      success,
      orderId,
    });
    if (res.data.success) {
      navigate("/myorders");
    } else {
      navigate("/");
    }
  };
  useEffect(() => {
    verifyPayment();
  }, []);
  return (
    <>
      <div className="verify"></div>
      <div className="spinner"></div>;
    </>
  );
};

export default Verify;
