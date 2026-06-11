import React, { useState } from "react";

const EvenOddApp: React.FC = () => {
  const [count, setCount] = useState<number>(0);

  const handleIncrement = () => {
    let randomNum = Math.round(Math.random() * 100);
    setCount((prev) => prev + randomNum);
    console.log(randomNum, count);
  };

  return (
    <div className="flex flex-col justify-center items-center bg-linear-to-b from-[#ff6e7f] to-[#bfe9ff] p-20 box-border gap-4 rounded-md">
      <h1 className="text-5xl font-bold text-[#0f172a]">Count is {count}</h1>
      <h1 className="text-xl font-semibold text-[#334155]">
        Count is {count % 2 === 0 ? "Even" : "Odd"}
      </h1>
      <button
        onClick={handleIncrement}
        className="px-3 py-1 rounded-md box-border cursor-pointer bg-white text-black"
      >
        Increment
      </button>
      <p className="text-[#334155] font-light text-sm">*Increase By Random Number Between 0 to 100</p>
    </div>
  );
};

export default EvenOddApp;
