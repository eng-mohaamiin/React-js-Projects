import React, { useEffect, useState } from 'react';
import axios from 'axios';
import useShop from '../shopContext';
import toast from 'react-hot-toast';

const Payment = () => {
  const initialPayment = {
    evc: false,
    zaad: false,
    sahal: false,
  };

  const [payment, setPayment] = useState(initialPayment);
  const [phone, setPhone] = useState('');
  const { total,clearCart } = useShop();
  let [loading, setLoading] = useState(false)
  let [updated,setUpdate] = useState(false)

useEffect(()=>{},[updated])

  const handleSubmit = async (e) => {
    e.preventDefault();
    if(!phone) return toast.error("Phone is Empty") 
    await processPayment();
  };
const processPayment = async () => {
  const body = {
    schemaVersion: '1.0',
    requestId: '10111331033',
    timestamp: new Date().toISOString(),
    channelName: 'WEB',
    serviceName: 'API_PURCHASE',
    serviceParams: {
      merchantUid: import.meta.env.VITE_MERCHANT_U_ID,
      apiUserId: import.meta.env.VITE_MERCHANT_API_USER_ID,
      apiKey: import.meta.env.VITE_MERCHANT_API_KEY,
      paymentMethod: 'MWALLET_ACCOUNT',
      payerInfo: {
        accountNo: phone,
      },
      transactionInfo: {
        referenceId: 'INV123456',
        invoiceId: 'INV123456',
        amount: total,
        currency: 'USD',
        description: 'Reach shopping cart',
      },
    },
  };

  setLoading(true);

  try {
    const res = await axios.post(import.meta.env.VITE_MERCHANT_URL, body);
    const resData = res.data;

    console.log('Payment Response:', resData);

    const msg = resData.responseMsg || '';
    const info = msg.split("Error Code");

    if (resData.responseCode === "0" && !msg.includes("Error Code")) {
      toast.error("Successfully Ordered") 
      clearCart()
    } else if (msg.includes("4004")) {
      toast.error("User Rejected") 
    } else if (msg.includes("6002")) {
      toast.error("Number sirta waa khalad") 
    } else {
      // alert("Userka rejected: " + msg);
      toast.error("Userka wuu soo cancel gareeyay") 
    }

    setUpdate(!updated);
  } catch (err) {
    console.error("Payment failed:", err);
    alert("Request failed. Fadlan isku day mar kale.");
  }

  setLoading(false);
};













  return (
    <div className="payment-cards">
      <h2>Pay With</h2>
      <div
        className={`payment-card ${payment.zaad && 'selected'}`}
        // onClick={() => setPayment({ ...initialPayment, zaad: true })}
      >
        <h3>Zaad Service</h3>
      </div>
      <div
        className={`payment-card ${payment.evc && 'selected'}`}
        // onClick={() => setPayment({ ...initialPayment, evc: true })}
      >
        <h3>Evc PLUS</h3>
      </div>
      <div
        className={`payment-card ${payment.sahal && 'selected'}`}
        // onClick={() => setPayment({ ...initialPayment, sahal: true })}
      >
        <h3>SAHAL</h3>
      </div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          className="form-control"
          placeholder="25261..."
          onChange={(e) => setPhone(e.target.value)}
        />
        <button className="btn-proceed" type="submit">
          {loading ? "loading..." : "Proceed"}
        </button>
      </form>
    </div>
  );
};

export default Payment;
