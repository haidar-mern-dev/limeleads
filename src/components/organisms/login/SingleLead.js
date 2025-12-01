import React from "react";
import Icons from "../../../assets/icons";

const SingleLead = ({ item }) => {
  const { name, type, company, location, email, phone, image } = item;
  return (
    <div className="flex w-full items-center rounded-[6.82px] shadow border border-[#616060] p-2 my-2">
      {/* Image and Name */}
      <div className="flex w-[25%] items-center gap-3">
        <img
          className="w-[23.88px] h-[23.88px] rounded"
          src={image}
          alt={name}
        />
        <div className="text-[#313d31] text-[10.23px] font-normal leading-[13.64px]">
          {name}
        </div>
      </div>

      {/* Type and Company */}
      <div className="flex flex-col w-[30%] justify-center">
        <div className="flex gap-1 items-center">
          <Icons.TravelAgent />
          <div className="text-[#313d31] text-[10.23px] font-normal leading-[13.64px]">
            {type}
          </div>
        </div>
        <div className="flex gap-1 items-center">
          <Icons.TravelIcon />
          <div className="text-[#313d31] text-[10.23px] font-normal leading-[13.64px]">
            {company}
          </div>
        </div>
      </div>

      {/* Location */}
      <div className="flex lg:w-[20%] flex-col justify-center my-2">
        <div className="flex gap-1 items-center">
          <Icons.LocationIcon />
          <div className="text-[#313d31] text-[10.23px] font-normal leading-[13.64px]">
            {location}
          </div>
        </div>
      </div>

      {/* Email and Phone */}
      <div className="flex flex-col lg:w-[25%] w-[30%] justify-center">
        <div className="flex gap-1 items-center">
          <Icons.EmailIcon />
          <div className="text-[#313d31] text-[10.23px] font-normal leading-[13.64px]">
            {email}
          </div>
        </div>
        <div className="flex gap-1 items-center">
          <Icons.PhoneIcon />
          <div className="text-[#313d31] text-[10.23px] font-normal leading-[13.64px]">
            {phone}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SingleLead;
