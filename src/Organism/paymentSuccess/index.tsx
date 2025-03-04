import React from "react";
import "./paymentSuccess.scss";
import { SuccessFully } from "../../utils/common/svgIcons";
import { useSelector } from "react-redux";
import { RootState } from "../../redux";
import { useNavigate } from "react-router-dom";
import { AppRoutes } from "../../routes";

export const PaymentConfirmed = () => {
  const navigate = useNavigate();

const bookingData = JSON.parse(sessionStorage.getItem("bookingDeatils") || '{}');

  const handleBackToHome = () => {
    navigate(AppRoutes.home); 
  };

  return (
    <div className="payment-confirmation-page">
      <div className="payment-confirmation-wrapper">
        <div className="logo-wrapper">
          <SuccessFully />
        </div>
        <div className="message-wrapper">
          <p className="confirmation-content">
            Your Appointment has been Confirmed!
          </p>
        </div>

        <div className="confirmation-card-container">
          <div className="confirmation-card-wrapper">
            <div className="con-col-1">
              <img src={`https://api.truvitacare.com${bookingData?.doctorData?.profile_picture_url}`} alt="Doctor" />
             
            </div>
            <div className="con-col-2">
              <p className="doctor-name">{bookingData.doctorData.doctor_name || "Doctor"}</p>
              <div className="slot-details">
                <div className="date-wrapper">
                  <p className="month">
                    {new Date(bookingData?.slotData).toLocaleString("default", {
                      month: "short",
                    })}
                  </p>
                  <p className="date">
                    {new Date(bookingData?.slotData).getDate()}
                  </p>
                </div>
                <div className="alied-info-wrapper">
                  <p className="time">{bookingData.slotTiming?.startTime + "-" +bookingData.slotTiming?.endTime || "N/A"}</p>
                  <p className="speciality">{bookingData.doctorData?.specialty || "N/A"}</p>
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
