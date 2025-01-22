import React from "react";
import { InlineServiceCard, ServiceCard } from "../../Atom";
import {
  RightArrow,
  AiBooth,
  AiDoctor,
  WellnessProgram,
  Appointment,
} from "../../utils/common/svgIcons";
import { AppRoutes } from "../../routes";
import "./appointmentServices.scss";
import { RootState } from "../../redux";
import { useSelector } from "react-redux";
// import { Appointments } from "../../Organism";

export const AppointmentServices = () => {

  const cardData = [
    {
      serviceIcon: <Appointment />,
      rightArrowIcon: <RightArrow />,
      serviceName: "Doctor Consultation",
      to: AppRoutes.doctorConsultation,
    },
    {
      serviceIcon: <AiDoctor />,
      rightArrowIcon: <RightArrow />,
      serviceName: "AI Booth Consultation",
      to: AppRoutes.aiBooth,
    },
    {
      serviceIcon: <AiBooth />,
      rightArrowIcon: <RightArrow />,
      serviceName: "AI Doctor Consultation",
      to: AppRoutes.aiDocotor,
    },
  ];

  const isMobileView = useSelector(
    (state: RootState) => state.view.isMobileView
  );

  return (
    <div className="services-container">
      {cardData.map((card, index) =>
        !isMobileView ? (
          <InlineServiceCard
            key={index}
            serviceIcon={card.serviceIcon}
            rightArrowIcon={card.rightArrowIcon}
            serviceName={card.serviceName}
            to={card.to}
          />
        ) : (
          <ServiceCard
            key={index}
            serviceIcon={card.serviceIcon}
            rightArrowIcon={card.rightArrowIcon}
            serviceName={card.serviceName}
            to={card.to}
          />
        )
      )}
    </div>
  );
};
