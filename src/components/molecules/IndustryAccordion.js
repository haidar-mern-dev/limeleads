import React, { useEffect, useState } from "react";

const IndustryAccordion = ({
  industries,
  selectedIndustries,
  onIndustryChange,
}) => {
  const [openItems, setOpenItems] = useState({});

  const initialOpenItems = industries.reduce((acc, industry, index) => {
    const checkAndOpen = (item, itemIndex, parentKey = "") => {
      if (!item) return;

      const key = parentKey
        ? `industry-${parentKey}-${itemIndex}`
        : `industry-${itemIndex}`;

      if (selectedIndustries.includes(item.label)) {
        acc[key] = true;

        let ancestorKey = key;
        while (ancestorKey.includes("-")) {
          ancestorKey = ancestorKey.substring(0, ancestorKey.lastIndexOf("-"));
          acc[ancestorKey] = true;
        }
      }

      item.children?.forEach((child, childIndex) => {
        checkAndOpen(child, childIndex, key.replace("industry-", ""));
      });
    };

    checkAndOpen(industry, index);
    return acc;
  }, {});

  const handleIndustrySelection = (industry) => {
    onIndustryChange(industry);
  };

  const toggleItem = (index) => {
    setOpenItems((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  useEffect(() => {
    setOpenItems(initialOpenItems);
  }, []);

  const renderChildren = (children, level) => {
    return children.map((child, childIndex) => {
      const childKey = `${level}-${childIndex}`;
      return (
        <div
          key={childKey}
          data-key={childKey}
          className="border-b border-gray-300"
        >
          <div
            className="flex justify-between items-center px-2 py-1 cursor-pointer hover:bg-gray-100 transition-colors duration-200 border-l border-t"
            onClick={() => toggleItem(childKey)}
          >
            <span className="text-gray-600 text-sm">
              {child.children && child.children.length > 0 && (
                <span className="mr-1 text-gray-400">
                  {openItems[childKey] ? "▼" : "▶"}
                </span>
              )}
              {child.label}
            </span>
            <div className="flex gap-2">
              <div
                onClick={(e) => {
                  e.stopPropagation();
                  handleIndustrySelection(child);
                }}
              >
                <input
                  checked={selectedIndustries.includes(child.label)}
                  type="checkbox"
                  className="custom-checkbox"
                />
              </div>
            </div>
          </div>
          {openItems[childKey] &&
            child.children &&
            child.children.length > 0 && (
              <div className="pl-4 border-l pb-4">
                {renderChildren(child.children, childKey)}
              </div>
            )}
        </div>
      );
    });
  };

  return (
    <div className="w-full bg-white shadow-md rounded-md overflow-hidden mb-3">
      <div className="max-h-96 overflow-y-auto">
        {" "}
        {/* Added scrollable container */}
        {industries.map((industry, index) => {
          const industryKey = `industry-${index}`;
          return (
            <div key={industryKey} className="border-b border-gray-300">
              <div
                className="flex justify-between items-center py-3 px-4 cursor-pointer bg-gray-50 hover:bg-gray-100 transition-colors duration-200"
                onClick={() => toggleItem(industryKey)}
              >
                <span className="text-gray-800 font-semibold">
                  {industry.children && industry.children.length > 0 && (
                    <span className="mr-1 text-gray-400">
                      {openItems[industryKey] ? "▼" : "▶"}
                    </span>
                  )}
                  {industry.label}
                </span>
                {/* Hide parent checkbox */}
                {/* <div className="flex gap-2">
                 <div
                   onClick={(e) => {
                     e.stopPropagation();
                     handleIndustrySelection(industry);
                   }}
                 >
                   <input
                     checked={selectedIndustries.includes(industry.label)}
                     type="checkbox"
                     className="custom-checkbox"
                   />
                 </div>
               </div> */}
              </div>
              {openItems[industryKey] &&
                industry.children &&
                industry.children.length > 0 && (
                  <div className="pl-4 border-l pb-4">
                    {renderChildren(industry.children, industryKey)}
                  </div>
                )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default IndustryAccordion;
