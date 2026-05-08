import React from "react";

const RadioButtonGroup = ({
  selectedValue,
  setSelectedValue,
  level,
  setLevet
}) => {
  const handleChange = (event) => {
    if (event.target.value !== "levelNo") {
      setLevet("");
    }
    setSelectedValue(event.target.value);
  };

  return (
    <div className="flex items-center gap-4 text-white">
      <div>
        <label className="cursor-pointer">
          <input
            type="radio"
            value=""
            checked={selectedValue === ""}
            onChange={handleChange}
            className="mr-1"
          />
          All Levels
        </label>
      </div>
      <div className="hidden">
        <label className="cursor-pointer">
          <input
            type="radio"
            value="Franchise"
            checked={selectedValue === "Franchise"}
            onChange={handleChange}
            className="mr-1"
          />
          Only Franchise
        </label>
      </div>

      <div className="flex items-center gap-2">
        <label className="cursor-pointer">
          <input
            type="radio"
            value="levelNo"
            checked={selectedValue === "levelNo"}
            onChange={handleChange}
            className="mr-1"
          />
          Level No
        </label>
        <input
          type="text"
          placeholder="Level No."
          value={level}
          onChange={(e) => {
            setLevet(e.target.value);
          }}
          disabled={selectedValue === "levelNo" ? false : true}
          className="ml-2 w-[80px] md:w-[120px] h-[30px] md:h-[40px] text-[8px] md:text-16 text-black"
        />
      </div>
    </div>
  );
};

export default RadioButtonGroup;
