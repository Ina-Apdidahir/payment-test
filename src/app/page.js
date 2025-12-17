
"use client";

import axios from "axios";
import { useState } from "react";
import toast, { Toaster } from "react-hot-toast";


const localOptionsDefault = [
  {
    operator: "Sahal",
    shortNumber: "25209",
    isSelected: true
  },
  {
    operator: "Saad",
    shortNumber: "25206",
    isSelected: false
  },
  {
    operator: "EVC",
    shortNumber: "25201",
    isSelected: false
  },
];


export default function Home() {
  const [payment, setPayment] = useState("local");
  const [localPaymentOptions, setLocalPaymentOptions] = useState(localOptionsDefault)

  const [phone, setPhone] = useState('');
  const [amount, setAmount] = useState('');
  const [loading, setLoading] = useState(false);

  const handlePaymentClickOption = (index) => {

    setLocalPaymentOptions(localPaymentOptions.map((option, i) => ({
      ...option,
      isSelected: i === index
    })))
  }

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {
      setLoading(true)
      const response = await axios.post('/api/local', {
        phone,
        amount,
        // operator: "zadd"
      })

      toast.success(response.data.params.description);

      setLoading(false)
    } catch (error) {
      setLoading(false)
      console.log("error", error);
      // toast.error(response.data.params.description)
    }
  }

  return (
    <div className="flex flex-col items-center w-full min-h-svh">
         <Toaster />
      <h2 className="m-10 text-3xl font-extrabold">Payments</h2>

      {/* Payment type switch */}
      <div className="flex gap-4">
        <button
          onClick={() => setPayment("local")}
          className={`px-4 py-2 rounded-md font-medium transition
   ${payment === "local" ? "bg-blue-500 text-white" : "bg-blue-100 text-black"}`}
        >
          Local Payment
        </button>

        <button
          onClick={() => setPayment("online")}
          className={`px-4 py-2 rounded-md font-medium transition
  ${payment === "online" ? "bg-blue-500 text-white" : "bg-blue-100 text-black"}`}
        >
          Online Payment
        </button>
      </div>

      {/* Local payments */}
      {payment === "local" && (
        <div className="mt-6 w-full max-w-sm">
          <h3 className="mb-4 text-xl font-semibold">
            Local payment options
          </h3>

          {localPaymentOptions.map((opt, index) => (
            <div
              key={opt.operator}
              onClick={() => handlePaymentClickOption(index)}
              className={`p-3 mb-2 border-2 rounded-md cursor-pointer
      ${opt.isSelected ? "border-blue-500" : "border-gray-300"}
    `}
            >
              <p className="font-medium">{opt.operator}</p>
              <p className="text-sm text-gray-600">{opt.shortNumber}</p>
            </div>
          ))}

        <form onSubmit={handleSubmit} className="mt-10">
                <input

                  type="text"
                  className="mb-2 p-2 border w-full rounded"
                  placeholder="Enter your payment number"
                  onChange={(e) => setPhone(e.target.value)}
                />
                <input
                  type="text"
                  className="mb-2 p-2 border w-full rounded"
                  placeholder="Enter your amount"
                  onChange={(e) => setAmount(e.target.value)}
                />
                <button className="mr-2  p-2 rounded bg-blue-500 text-white">{loading ? "Paying..." : "Pay now"}</button>
              </form>
        </div>
      )}

      {/* Online payments */}
      {payment === "online" && (
        <div className="mt-6 flex flex-col gap-3">
          <h3 className="text-xl font-semibold">Online payment options</h3>

          <button className="px-4 py-2 border rounded-md">MasterCard</button>
          <button className="px-4 py-2 border rounded-md">Visa</button>
          <button className="px-4 py-2 border rounded-md">
            American Express
          </button>
        </div>
      )}
    </div>
  );
}
