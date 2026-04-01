import React, { useState } from "react";
import { Link } from "react-router";
import {
  CreditCard,
  ChevronDown,
  ChevronUp,
  Lock,
  Banknote,
  Wallet,
} from "lucide-react";

export default function Payments({ baseAmount }) {
  const [selectedUPI, setSelectedUPI] = useState("Google Pay");
  const [showCardSection, setShowCardSection] = useState(false);
  const [showNetBanking, setShowNetBanking] = useState(true);
  const [selectedBank, setSelectedBank] = useState("State Bank of India");
  const [paymentMethod, setPaymentMethod] = useState("netbanking");
  const [cashback, setCashback] = useState(0);

  const sbiCashback = 10; // ₹10 cashback for SBI card

  // Update cashback dynamically based on selected bank
  const handleBankSelection = (bank) => {
    setSelectedBank(bank);
    if (bank === "State Bank of India") {
      setCashback(sbiCashback);
    } else {
      setCashback(0);
    }
  };

  const totalAmount = baseAmount - cashback;

  const banks = [
    "State Bank of India",
    "HDFC Bank",
    "ICICI Bank",
    "Kotak Mahindra Bank",
    "Axis Bank",
    "Federal Bank",
    "Indian Overseas Bank",
    "Indian Bank",
  ];

  return (
    <div className="max-w-md mx-auto bg-white shadow-lg rounded-2xl p-4 mt-6 border font-sans">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <div>
          <h2 className="text-lg font-semibold text-gray-600">Step 3 of 3</h2>
          <h1 className="text-2xl font-bold text-gray-800">Payments</h1>
        </div>
        <div className="flex items-center text-sm text-gray-500">
          <Lock className="w-4 h-4 mr-1" />
          <span>100% Secure</span>
        </div>
      </div>

      {/* Total Amount */}
      <div className="bg-blue-50 p-3 rounded-xl mb-3">
        <div className="flex justify-between items-center">
          <span className="font-medium">Total Amount</span>
          <span className="text-blue-600 font-bold text-lg">₹{baseAmount}</span>
        </div>
        {cashback > 0 && (
          <p className="text-green-700 text-sm mt-1">
            Cashback applied: ₹{cashback} off (SBI Card)
          </p>
        )}
      </div>

      {/* Cash on Delivery */}
      <div className="border rounded-xl mb-3">
        <div
          className="bg-gray-50 p-3 rounded-t-xl flex justify-between items-center cursor-pointer"
          onClick={() => setPaymentMethod("cod")}
        >
          <div className="flex items-center space-x-2">
            <Wallet className="w-4 h-4 text-gray-600" />
            <span className="font-semibold text-gray-700">Cash on Delivery</span>
          </div>
          <input
            type="radio"
            checked={paymentMethod === "cod"}
            onChange={() => setPaymentMethod("cod")}
            className="accent-blue-600"
          />
        </div>

        {paymentMethod === "cod" && (
          <div className="p-3">
            <p className="text-sm text-gray-600 mb-2">
              Pay with cash when your order is delivered.
            </p>
            <Link to="/" className="w-full">
              <button className="w-full bg-yellow-400 text-gray-900 py-2 rounded-xl font-semibold hover:bg-yellow-500">
                Confirm COD Order ₹{baseAmount}
              </button>
            </Link>
          </div>
        )}
      </div>

      {/* Net Banking */}
      <div className="border rounded-xl mb-3">
        <div
          className="bg-gray-50 p-3 rounded-t-xl flex justify-between items-center cursor-pointer"
          onClick={() => {
            setShowNetBanking(!showNetBanking);
            setPaymentMethod("netbanking");
          }}
        >
          <div className="flex items-center space-x-2">
            <Banknote className="w-4 h-4 text-gray-600" />
            <span className="font-semibold text-gray-700">Net Banking</span>
          </div>
          {showNetBanking ? (
            <ChevronUp className="w-5 h-5 text-gray-500" />
          ) : (
            <ChevronDown className="w-5 h-5 text-gray-500" />
          )}
        </div>

        {showNetBanking && paymentMethod === "netbanking" && (
          <div className="p-3 space-y-3">
            {banks.map((bank) => (
              <label
                key={bank}
                className="flex justify-between items-center cursor-pointer border-b pb-2 last:border-none"
              >
                <div className="flex items-center space-x-3">
                  <input
                    type="radio"
                    name="bank"
                    value={bank}
                    checked={selectedBank === bank}
                    onChange={() => handleBankSelection(bank)}
                    className="accent-blue-600"
                  />
                  <span className="font-medium text-gray-800">{bank}</span>
                </div>
              </label>
            ))}
            <Link to="/" className="w-full">
              <button className="w-full bg-yellow-400 text-gray-900 py-2 rounded-xl font-semibold hover:bg-yellow-500">
                Pay ₹{totalAmount}
              </button>
            </Link>
          </div>
        )}
      </div>

      {/* Credit / Debit / ATM Card */}
      <div className="border rounded-xl">
        <div
          className="bg-gray-50 p-3 rounded-t-xl flex justify-between items-center cursor-pointer"
          onClick={() => {
            setShowCardSection(!showCardSection);
            setPaymentMethod("card");
          }}
        >
          <div className="flex items-center space-x-2">
            <CreditCard className="w-4 h-4 text-gray-600" />
            <span className="font-semibold text-gray-700">
              Credit / Debit / ATM Card
            </span>
          </div>
          {showCardSection ? (
            <ChevronUp className="w-5 h-5 text-gray-500" />
          ) : (
            <ChevronDown className="w-5 h-5 text-gray-500" />
          )}
        </div>

        {showCardSection && paymentMethod === "card" && (
          <div className="p-4 border-t space-y-3 animate-fadeIn">
            {/* Saved Cards */}
            <div>
              <p className="text-sm font-semibold text-gray-700 mb-2">
                Saved Cards
              </p>
              <div className="space-y-2">
                <label className="flex items-center space-x-2">
                  <input type="radio" name="savedCard" className="accent-blue-600" />
                  <span>HDFC Bank</span>
                </label>
                <label className="flex items-center space-x-2">
                  <input type="radio" name="savedCard" className="accent-blue-600" />
                  <span>ICICI Bank</span>
                </label>
              </div>
            </div>

            {/* Add New Card */}
            <div className="border-t pt-3">
              <p className="text-sm font-semibold text-gray-700 mb-2">Add New Card</p>
              <div className="space-y-3">
                <input
                  type="text"
                  placeholder="Card Number"
                  className="w-full border rounded-lg p-2 text-sm outline-blue-500"
                />
                <input
                  type="text"
                  placeholder="Name on Card"
                  className="w-full border rounded-lg p-2 text-sm outline-blue-500"
                />
                <div className="flex space-x-3">
                  <input
                    type="text"
                    placeholder="MM/YY"
                    className="w-1/2 border rounded-lg p-2 text-sm outline-blue-500"
                  />
                  <input
                    type="password"
                    placeholder="CVV"
                    className="w-1/2 border rounded-lg p-2 text-sm outline-blue-500"
                  />
                </div>
                <Link to="/" className="w-full">
                  <button className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700">
                    Pay ₹{totalAmount}
                  </button>
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
