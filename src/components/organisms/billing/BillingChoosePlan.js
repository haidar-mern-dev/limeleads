import React, { useState } from "react";
import { Button } from "../../atoms/buttons";
import Icons from "../../../assets/icons";
import { useDispatch } from "react-redux";
import toast from "react-hot-toast";
import { createBilling } from "../../../redux/slices/billingSlice";

const BillingChoosePlan = ({ billingPlanInfo, currentPlan }) => {
  const [selectedPlan, setSelectedPlan] = useState(currentPlan);

  const dispatch = useDispatch(); // Initialize the dispatch

  const handleSubmit = async () => {
    if (selectedPlan) {
      const postData = {
        priceId: selectedPlan.priceId,
      };

      try {
        const result = await dispatch(createBilling(postData));
        console.log("result from billing:", result);

        if (result.meta.requestStatus === "fulfilled") {
          window.location.href = result.payload.data;
        } else {
          console.log("No valid data found in response");
        }
      } catch (error) {
        toast.error(error.message || "Already has an active subscription.");
        console.error("Error creating billing", error);
      }
    }
  };

  return (
    <>
      <div className="bg-white w-fit p-5 shadow-card-shadow rounded-[4px]">
        <h2 className="text-[2rem] font-bold mb-4 text-text-color">
          Finalize your order
        </h2>
        <p className="font-normal text-base text-dark-green mb-6">
          Here's a recap of your LimeLeads order, with the number of seats and
          credits you'll get per month.
        </p>

        <div>
          <h3 className="text-lg font-semibold flex items-center mb-4 gap-1">
            <Icons.Billing className="inline-block w-6 h-6 mr-1 rounded-full" />
            Order summary
          </h3>
          <div className="flex flex-col gap-4">
            {billingPlanInfo?.map((plan, index) => (
              <div
                key={index}
                className={`rounded-lg overflow-hidden text-center cursor-pointer ${
                  selectedPlan === plan
                    ? "border-[1px] border-solid border-[#50C878]"
                    : "border-[1px] border-solid border-[#DAE7DE]"
                }`}
                onClick={() => setSelectedPlan(plan)}
              >
                <div className="flex justify-between items-center">
                  <div className="py-4 pl-4 text-[1.5rem] font-bold text-text-color flex items-center gap-2">
                    <img src={plan.image} height={28} width={28} />
                    {plan.name}
                  </div>
                  {plan.isCurrentPlan && (
                    <Button
                      className="bg-lime-green hover:bg-green-600 rounded-none text-white self-start"
                      style={{ borderRadius: "0px 0px 4px 4px" }}
                    >
                      Currently Active
                    </Button>
                  )}
                  <div className="py-4 pr-4">
                    <span className="text-[2rem] font-bold mb-4 text-text-color">
                      {`$${plan.price}`}
                    </span>
                    <span className="text-base text-dark-green font-normal ml-1">
                      {plan.description}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Button
        className="mt-6 !py-4 !px-4 bg-lime-green hover:bg-green-600 text-white"
        onClick={handleSubmit}
      >
        Update your LimeLeads subscription
      </Button>
    </>
  );
};

export default BillingChoosePlan;
