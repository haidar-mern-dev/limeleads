import React from "react";

const FormLabel = ({ htmlFor, children, className = "" }) => {
  return (
    <label
      htmlFor={htmlFor}
      className={`block text-[1rem] font-bold leading-[1.75rem] text-dark-green mb-0 ${className}`}
    >
      {children}
    </label>
  );
};

export default FormLabel;
