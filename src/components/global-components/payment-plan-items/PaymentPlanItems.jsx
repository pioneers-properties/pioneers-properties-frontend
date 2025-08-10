import React from "react";
import downPayment from "../../../assets/down-payment.png";
import duringConstruction from "../../../assets/during-construction.png";
import onHandover from "../../../assets/on-handover.png";


const PaymentPlanItems = ({ item }) => {
  const paymentSteps = [
    {
      icon: <img src={downPayment} alt="Down Payment" className="w-16 h-16 mb-2" />,
      percentage: item.downPayment,
      title: "Down Payment",
      subtitle: "On Booking Date",
    },
    {
      icon: <img src={duringConstruction} alt="During Construction" className="w-16 h-16 mb-2" />,
      percentage: item.duringConstruction,
      title: "During Construction",
      subtitle: "Easy Installments",
    },
    {
      icon: <img src={onHandover} alt="On Handover" className="w-16 h-16 mb-2" />,
      percentage: item.onHandover,
      title: "On Handover",
      subtitle: "100% Completion",
    },
  ];

  return (
    <div className="flex justify-center flex-wrap gap-4">
      {paymentSteps.map((step, index) => (
        <div
          key={index}
          className="flex flex-col items-center border rounded-lg shadow-md p-6 w-72 text-center"
        >
          <div className="mb-4">{step.icon}</div>
          {
            step.percentage !== undefined && step.percentage !== null ? (
              <div className="text-2xl font-bold mb-2">{step.percentage}%</div>
            ) : (
              <div className="text-2xl font-bold mb-2">0%</div>
            )
          }
          <h3 className="font-semibold mt-2">{step.title}</h3>
          <p className="text-gray-400 mt-1">{step.subtitle}</p>
        </div>
      ))}
    </div>
  );
};

export default PaymentPlanItems;
