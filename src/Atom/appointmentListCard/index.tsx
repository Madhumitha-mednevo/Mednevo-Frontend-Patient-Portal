import React from "react";
import "./appointmentListCard.scss";
import {
  Appointment,
  ClockTimer,
  Doctor,
  LocationPin,
  Message,
  OnlyPhone,
  Video,
} from "../../utils/common/svgIcons";
import { Button } from "../button";
import doctorDummyImage from "../../Assets/images/header/dummy-doctor-profile-2.png";
import { Link, useNavigate } from "react-router-dom";
import { AppRoutes } from "../../routes";
import useDetectMobileView from "../../utils/common/detectMobileView";
import { useSelector } from "react-redux";
import { RootState } from "../../redux";
import { CalendarIcon, ClockIcon } from "@mui/x-date-pickers";

interface InputProps {
  doctorName: string;
  specialization: string;
  startTime: string;
  fromTime: string;
  toTime: string;
  onViewDetails: () => void;
  consultation: string;
  location: string;
  patientImageUrl: string;
  appointment_id: string;
  appointmentDate?: string;
}

export const AppointmentListCard: React.FC<InputProps> = ({
  doctorName,
  specialization,
  startTime,
  fromTime,
  toTime,
  consultation,
  onViewDetails,
  location,
  patientImageUrl,
  appointment_id,
  appointmentDate,
}) => {
  const isMobileView = useSelector(
    (state: RootState) => state.view.isMobileView
  );

  const navigate = useNavigate();

  console.log("uuuuuuuuuuuuuu", useDetectMobileView());

  const getVideoCall = (appId: string) => {
    const route = AppRoutes.videoCalling.replace(":appointmentId", appId);
    console.log("Navigating to:", route);
    navigate(route); // Ensure navigate is called correctly
  };
  
  const getOverview = (appId: string) => {
    const route = AppRoutes.appointmentOverView.replace(":appointmentId", appId);
    console.log("Navigating to:", route);
    navigate(route); // Ensure navigate is called correctly
  };
  
  
  
  
  

  console.log("Navigating to:", `${AppRoutes.videoCalling}/${appointment_id}`);
console.log("Navigating to:", `${AppRoutes.appointmentOverView}/${appointment_id}`);

  
  return (
    <>
      {!isMobileView ? (
        <div className="appointment-list-container">
          <div className="apointment-warpper">
            <div className="list-col-1">
              <div className="col-1-wrapper"> 
                <div className="col-1-icon-wrapper">
                  <ClockTimer />
                </div>

                <p>in {startTime} Hr</p>
              </div>
            </div>
            <div className="list-col-2">
              <div className="col-2-wrapper">
                <img
                  src={`https://api.truvitacare.com${patientImageUrl}`}
                  alt="Doctor"
                />
                <div className="col-2-content">
                  <h2>{doctorName}</h2>
                  <p className="cp-1">
                    {specialization} <span>12 Years Of Experience</span>
                  </p>
                  <p className="cp-2">
                    <span>
                      <LocationPin />
                    </span>
                    {location}
                  </p>
                </div>
              </div>
            </div>
            <div className="list-col-3">
              <Appointment />
              <p>{consultation}</p>
            </div>
            <div className="list-col-4">
              <div className="col-4-wrapper">
                <p className="ap-1">{`${fromTime} - ${toTime}`}</p>
                <p className="ap-2">Appointment Timing</p>
              </div>
            </div>
            <div className="list-col-5">
              <div className="icon-wrapper">
                <OnlyPhone />
              </div>
              <div className="icon-wrapper" >
                <Message />
              </div>
              <div className="icon-wrapper" >
                <div onClick={() => getVideoCall(appointment_id)}>
                <Video />
                </div>
              </div>
            </div>
            <div className="list-col-6">
              <Button
                buttonText="View Details"
                externalClassName="appointmen-view"
                onClick={() => getOverview(appointment_id)}
              />
            </div>
          </div>
        </div>
      ) : (
        <div className="mbkview-appointment-list">
          <div className="mbkview-appointment-list-card">
            <div className="card-row-1">
              <div className="list-col-1">
                <div className="col-2-wrapper">
                  <img
                    src={`https://api.truvitacare.com${patientImageUrl}`}
                    alt="Doctor"
                  />
                  <div className="col-2-content">
                    <h2>{doctorName}</h2>
                    <p className="cp-1">
                      {specialization} <span>12 Years Of Experience</span>
                    </p>
                    <p className="cp-2">
                      <span>
                        <LocationPin />
                      </span>
                      {"Virtual Consultation"}
                    </p>
                  </div>
                </div>
              </div>
              <div className="list-col-2">
                <div className="icon-wrapper">
                  <Video />
                </div>
              </div>
            </div>

            <div className="card-row-2">
              <div className="timing-wrapper">
                <p className="timing-btn"><ClockIcon></ClockIcon>  {`${fromTime} - ${toTime}`}</p>
                <p className="date-btn"><CalendarIcon></CalendarIcon> {appointmentDate}</p>
              </div>
            </div>
          </div>
        </div>
      )}
   </>
  );
};
