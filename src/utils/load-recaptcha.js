// utils/loadRecaptcha.js
export const loadRecaptcha = (siteKey) => {
  const script = document.createElement("script");
  script.src = `https://www.google.com/recaptcha/api.js?render=${siteKey}`;
  script.async = true;
  script.defer = true;
  document.body.appendChild(script);
};
