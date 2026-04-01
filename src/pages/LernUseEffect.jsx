import React, { useEffect, useState } from 'react';

const LearnUseEffect = () => {
  const [count, setCount] = useState(0);
  const [name, setName] = useState('');
  const [time, setTime] = useState(new Date().toLocaleTimeString());

  // 🟢 Runs whenever `count` changes or when component mounts
  useEffect(() => {
    console.log('➡️ Count changed or component mounted:', count);
  }, [count]);

  // 🔵 Runs only once when the component mounts
  useEffect(() => {
    console.log('✅ Component mounted');
  }, []);

  // 🔴 Runs only once when the component unmounts
  useEffect(() => {
    return () => {
      console.log('❌ Component unmounted');
    };
  }, []);

  // 🟡 Runs whenever the name changes — updates count to number of letters
  useEffect(() => {
    setCount(name.length);
  }, [name]);

  // 🕒 Runs once — sets up live clock interval
  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);

    // Cleanup when component unmounts
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md text-center transition hover:shadow-2xl">
        <h1 className="text-3xl font-bold text-indigo-700 mb-4">
          🧠 LadduKaju
        </h1>

        {/* 🕒 Live Clock */}
        <p className="text-xl font-mono text-gray-700 mb-6">
          Current Time: <span className="text-indigo-600 font-semibold">{time}</span>
        </p>

        {/* 🧮 Letter Counter */}
        <p className="text-lg mb-4">
          Letter Count: <span className="font-semibold text-blue-700">{count}</span>
        </p>

        {/* 📝 Name Input */}
        <div className="mb-6">
          <label htmlFor="name" className="block mb-2 text-gray-700 font-medium">
            Enter your name:
          </label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="border-2 border-gray-300 rounded-lg px-4 py-2 w-full focus:outline-none focus:border-indigo-500 transition"
            placeholder="Type your name..."
          />
        </div>

        {/* 🔘 Buttons */}
        <div className="flex justify-center gap-4">
          <button
            onClick={() => setCount(count + 1)}
            className="px-5 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
          >
            +1 Increment
          </button>

          <button
            onClick={() => {
              setCount(0);
              setName('');
            }}
            className="px-5 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
          >
            Reset All
          </button>
        </div>
      </div>
    </div>
  );
};

export default LearnUseEffect;


