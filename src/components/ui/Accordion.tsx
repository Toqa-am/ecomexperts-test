import { useState } from "react";
import data from "../../data/dataConfig";
import arrow from "../../assets/images/icons/arrowDown.svg"
import ProductCard from "../../features/builder/ProductCard";
import dataConfig from "../../data/dataConfig";
import { useBundleSummary } from "../../hooks/useBundleSummary";


export default function Accordion() {
  const bundleSummary = useBundleSummary();
  const categoryQuantity = bundleSummary.categoryQuantities;



  const visibleProducts = dataConfig.products;

  const [openId, setOpenId] = useState("cameras");
  const steps = data.steps;
  const toggleItem = (id) => {
    setOpenId((prevId) => (prevId === id ? null : id));
  };


  return (
    <div className="accordion w-full ">
      {steps.map((item) => {
        const isOpen = openId === item.id;

        return (

          <div key={item.id} className={isOpen ? "active-step group" : " group"}>
            {/* Header / Trigger Button */}
            <div className="stepper">
              <p>Step {item.number} of 4</p>
            </div>
            <button
              type="button"
              onClick={() => toggleItem(item.id)}
              aria-expanded={isOpen}
              className="open-accordion flex w-full items-center justify-between px-5 py-4 text-left font-medium text-slate-800 transition-colors "
            >
              <div className="flex gap-2">
                <img src={item.icon} className="size-[27px]" alt="" />
                <span>{item.title}</span>

              </div>
              <div className="flex gap-1">
                {item.id==openId?  <span className="selectedNum"> {categoryQuantity[item.category]} Selected </span>:""}
               
                <img src={arrow} className={` shrink-0 text-slate-500 transition-transform duration-300 ${isOpen ? "rotate-180 text-indigo-600" : ""
                  }`} alt="" />
              </div>

            </button>

            <div
              className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                }`}
            >
              <div className="overflow-hidden">
                <div className="px-3.75 pb-4 pt-1 text-sm leading-relaxed flex flex-wrap gap-3.75 place-content-center">

                  {visibleProducts.map((product) => {
                    if (product.stepId == item.id) {
                      return (

                        <ProductCard product={product} />
                      )
                    }
                  })}


                </div>
                {item.nextLabel ?
                  <button className="next-step-btn" onClick={() => setOpenId(steps[item.number].id)}>

                    <span>Next: {item.nextLabel}</span>
                  </button>
                  : ""}
              </div>
              <div>
              </div>
            </div>
          </div>


        );
      })}
    </div>
  );
}
