import React from "react";
import { Button } from "../../atoms/buttons";
import Icons from "../../../assets/icons";

const ActivePlan = ({ handleToggle, currentPlan }) => {
  return (
    <div className="bg-white w-fit">
      <div className="p-5 shadow-card-shadow rounded-[4px]">
        <h2 className="text-[2rem] font-bold mb-4 text-text-color">
          Finalize your order
        </h2>
        <p className="font-normal text-base text-dark-green mb-6">
          {`Here's a recap of your LimeLeads order, with the number of seats and
          credits you'll get per ${currentPlan?.interval}.`}
        </p>

        <div className="">
          <h3 className="text-lg font-semibold flex items-center mb-4">
            <span className="inline-block w-6 h-6 mr-1 rounded-full">
              <Icons.Billing />
            </span>
            Order summary
          </h3>

          <div className="border border-[#50C878] rounded-lg overflow-hidden">
            <div className="h-1 bg-[#50C878]"></div>
            <div className="p-4">
              <div className="flex justify-between items-center">
                <div className="flex items-center">
                  <span className="text-[1.5rem] font-bold text-text-color flex items-center gap-2">
                    <img src={currentPlan?.image} height={28} width={28} />
                    <span>{currentPlan?.name}</span>
                  </span>
                </div>
                <div>
                  <span className="text-[2rem] font-bold mb-4 text-text-color">
                    {`$${currentPlan?.price}`}
                  </span>
                  <span className="text-base text-dark-green font-normal ml-1">
                    {currentPlan?.description}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-between items-center mt-2">
            <span className="text-base text-dark-green font-normal">
              Monthly Total:
            </span>
            <span className="text-xl font-bold text-dark-green">
              {" "}
              {`$${currentPlan?.price}`}
            </span>
          </div>
        </div>
      </div>

      <p className="text-base text-dark-green font-normal mt-2 mb-6">
        Your subscription is active, and you'll be billed per{" "}
        <span className="text-base text-dark-green font-bold">
          {currentPlan?.interval}
        </span>
        .
      </p>

      <Button
        className="mt-2 !py-4 !px-4 bg-lime-green hover:bg-green-600 text-white"
        onClick={handleToggle}
      >
        Update your LimeLeads subscription
      </Button>
    </div>
  );
};

export default ActivePlan;
