import React, { useState } from "react";
import { Button } from "../../atoms/buttons";
import { Input } from "../../atoms/input";
import FormLabel from "../../atoms/FormLabel";
import StepHeading from "../../atoms/StepHeading";
import { useDispatch, useSelector } from "react-redux";
import { updateForm } from "../../../redux/slices/onBoardingSlice";

const LeadType = ({ onNext, onBack, currentStep }) => {
  const dispatch = useDispatch();
  const { lead_data_type } = useSelector((state) => state.onBoarding);
  const [errors, setErrors] = useState({}); // To manage field errors

  // Handle input change and update Redux store
  const handleChange = (e) => {
    const { name, value } = e.target;
    dispatch(updateForm({ [name]: value }));
    // Clear the error when user starts typing
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  // Validate the form before proceeding
  const validateForm = () => {
    const newErrors = {};
    if (!lead_data_type.trim()) {
      newErrors.lead_data_type = "Lead data type is required.";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle next step
  const handleNext = () => {
    if (validateForm()) {
      onNext(); // Proceed to next step only if valid
    } else {
    }
  };

  return (
    <div>
      <StepHeading>Let's get your LimeLeads account setup</StepHeading>
      <div className="max-w-md">
        <FormLabel htmlFor="lead_data_type">
          What kind of leads data you’re looking for?
        </FormLabel>
        <Input
          type="text"
          id="lead_data_type"
          name="lead_data_type"
          placeholder="Real Estate Agents"
          className=""
          value={lead_data_type}
          onChange={handleChange}
          error={errors.lead_data_type} // Pass error to the input field
          required
        />
        <div className="flex items-center gap-3 mt-7">
          <Button
            className="bg-[#1D201D] text-white font-medium py-2 px-6"
            onClick={onBack}
          >
            Back
          </Button>
          <Button
            className="bg-lime-green hover:bg-lime-green/90 text-white font-medium py-2 px-6"
            onClick={handleNext}
          >
            Continue
          </Button>
        </div>
      </div>
    </div>
  );
};

export default LeadType;
