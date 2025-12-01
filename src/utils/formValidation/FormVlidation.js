// src/utils/formValidation.js

export const validateStep = (step, values) => {
  let errors = {};
  switch (step) {
    case 0: // NameStep
      if (!values.firstName.trim()) {
        errors.firstName = "First name is required.";
      }
      if (!values.lastName.trim()) {
        errors.lastName = "Last name is required.";
      }
      break;

    case 1: // CompanyNameStep
      if (!values.companyName.trim()) {
        errors.companyName = "Company name is required.";
      }
      break;

    case 2: // CompanySizeStep
      if (!values.companySize) {
        errors.companySize = "Please select a company size.";
      }
      break;

    case 3: // AchieveStep
      if (!values.achieveGoal) {
        errors.achieveGoal = "Please select a goal.";
      }
      break;

    case 4: // HowDidStep
      if (!values.howDid) {
        errors.howDid = "Please select how you heard about us.";
      }
      break;

    default:
      break;
  }
  return errors;
};
