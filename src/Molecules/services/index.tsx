import React from "react";
import { ServiceCard } from "../../Atom";
import { RightArrow, Doctor, AiBooth, AiDoctor, WellnessProgram } from "../../utils/common/svgIcons";
import { AppRoutes } from "../../routes"; 
import './services.scss';

export const Services = () => {
    const cardData = [
        {
            serviceIcon: <Doctor />,
            rightArrowIcon: <RightArrow />,
            serviceName: "Doctor Consultation",
            to: AppRoutes.doctorConsultation
        },
        {
            serviceIcon: <AiBooth />,
            rightArrowIcon: <RightArrow />,
            serviceName: "AI Booth Consultation",
            to: AppRoutes.aiBooth 
        },
        {
            serviceIcon: <AiDoctor />,
            rightArrowIcon: <RightArrow />,
            serviceName: "AI Doctor Consultation",
            to: AppRoutes.aiDocotor
        },
        {
            serviceIcon: <WellnessProgram />,
            rightArrowIcon: <RightArrow />,
            serviceName: "Wellness Program",
            to: AppRoutes.wellnessPrograme
        }
    ];

    return (
        <div className="dash-services-container">
            {cardData.map((card, index) => (
                <ServiceCard 
                    key={index}
                    serviceIcon={card.serviceIcon} 
                    rightArrowIcon={card.rightArrowIcon} 
                    serviceName={card.serviceName} 
                    to={card.to} 
                />
            ))}
        </div>
    );
};
