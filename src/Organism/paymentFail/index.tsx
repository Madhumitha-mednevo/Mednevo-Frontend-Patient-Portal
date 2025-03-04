import React from "react";
import "./paymentFail.scss";
import { Failed, SuccessFully } from "../../utils/common/svgIcons";
import { useSelector } from "react-redux";
import { RootState } from "../../redux";
import { useNavigate } from "react-router-dom";
import { AppRoutes } from "../../routes";

export const PaymentFailed = () => {
  const navigate = useNavigate();

  const doctorDetails = useSelector(
    (state: RootState) => state.booking.doctorDetails
  );
  const selectedDate = useSelector(
    (state: RootState) => state.booking.selectedDate
  );
  const slotTiming = useSelector(
    (state: RootState) => state.booking.slotTiming
  );

  const handleBackToHome = () => {
    navigate(AppRoutes.home); 
  };

  return (
    <div className="payment-confirmation-page">
      <div className="payment-confirmation-wrapper">
        <div className="logo-wrapper">
          <Failed />
        </div>
        <div className="message-wrapper">
          <p className="confirmation-content">
            Your Appointment has been Failed!
          </p>
        </div>

        <div className="confirmation-card-container">
          <div className="confirmation-card-wrapper">
            <div className="con-col-1">
              <img src={doctorDetails?.profile_image || ""} alt="Doctor" />
            </div>
            <div className="con-col-2">
              <p className="doctor-name">{doctorDetails?.name || "Doctor"}</p>
              <div className="slot-details">
                <div className="date-wrapper">
                  <p className="month">
                    {new Date(selectedDate).toLocaleString("default", {
                      month: "short",
                    })}
                  </p>
                  <p className="date">
                    {new Date(selectedDate).getDate()}
                  </p>
                </div>
                <div className="alied-info-wrapper">
                  <p className="time">{slotTiming?.time || "N/A"}</p>
                  <p className="speciality">{doctorDetails?.speciality || "N/A"}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="btn-wrapper">
          <button className="back-to-home-btn" onClick={handleBackToHome}>
            Back to Home Page
          </button>
        </div>
      </div>
    </div>
  );
};
