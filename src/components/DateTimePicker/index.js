import React, { useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import PropTypes from "prop-types";
const DateTimePicker = ({ label, selectedDate, onChange }) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleChange = (date) => {
    onChange(date);
    setIsOpen(false);
  };
  return (
    <div className="date-picker-component text-xs flex flex-col gap-1 mt-1">
      {/* <label className="text-black text-xs">{label}</label> */}
      <DatePicker
        selected={selectedDate}
        onChange={handleChange}
        onInputClick={() => setIsOpen(true)}
        onClickOutside={() => setIsOpen(false)}
        onCalendarClose={() => setIsOpen(false)}
        open={isOpen}
        dateFormat="dd/MM/yyyy"
        timeFormat="HH:mm"
        className="p-2 !bg-transparent text-white border border-[#EE0000] rounded-lg h-[40px] md:h-[45px]  md:w-[120px] w-[100px] "
        timeIntervals={15}
        style={{ width: "200px" }}
        maxDate={new Date()}
      />
    </div>
  );
};
DateTimePicker.propTypes = {
  label: PropTypes.any,
  selectedDate: PropTypes.any,
  onChange: PropTypes.func.isRequired
};
export default DateTimePicker;
