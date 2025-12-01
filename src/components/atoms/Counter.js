import { useState } from "react";

export default function Counter({ count, setCount }) {
  const max = 10000;

  const handleIncrement = () => {
    setCount((prevCount) => Math.min(prevCount + 1, max));
  };

  const handleDecrement = () => {
    setCount((prevCount) => Math.max(prevCount - 1, 0));
  };

  const handleInputChange = (e) => {
    const value = parseInt(e.target.value, 10);
    if (!isNaN(value)) {
      setCount(Math.min(Math.max(value, 0), max));
    }
  };

  return (
    <div>
      <div className="px-2 py-1 rounded border border-[#dae7de] justify-between items-center gap-1 flex">
        <button
          onClick={handleDecrement}
          className="text-[23px] text-[#50C878]"
        >
          -
        </button>

        <input
          type="text"
          value={count}
          onChange={handleInputChange}
          className="w-[22px] border-none flex justify-center items-center text-center"
          min={0}
          max={max}
          placeholder="50"
        />
        <button
          onClick={handleIncrement}
          className="text-[23px] text-[#50C878]"
        >
          +
        </button>
      </div>
      <p className="text-sm text-gray-500 ">{max.toLocaleString()} max</p>
    </div>
  );
}
