import React, { useEffect, useState } from "react";
import "./aboutDoctor.scss";
import { useNavigate } from "react-router-dom";
import {
  useGetDocotorDetailsQuery,
  useGetDocotorSlotQuery,
} from "../../redux/services";
import { Button, CalendarComponent } from "../../Atom";
import { LocalizationProvider } from "@mui/x-date-pickers";
import dayjs, { Dayjs } from "dayjs";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { StaticDatePicker } from "@mui/x-date-pickers";
import { useDispatch, useSelector } from "react-redux";
import { setAllBookingDetails } from "../../redux/slices/appointmentData";
import { AppRoutes } from "../../routes";
import dummyPicture from "../../Assets/images/header/profile-image-avatar.png";
import useDetectMobileView from "../../utils/common/detectMobileView";
import { RootState } from "../../redux";
import { notification } from "antd";

interface TimeSlot {
  start_time: string;
  end_time: string;
  is_booked: boolean;
  time_slot_id: number;
}

interface AboutDoctorProps {
  doctorId: string | number | undefined;
}

export const AboutDoctor: React.FC<AboutDoctorProps> = ({ doctorId }) => {
  const { data: doctorDetails } = useGetDocotorDetailsQuery(doctorId);
  console.log("param", doctorDetails?.dates);

  const navigate = useNavigate();

  const dispatch = useDispatch();
  const [selectedDate, setSelectedDate] = useState(
    dayjs().format("YYYY-MM-DD")
  );
  const [viewAllSlots, setViewAllSlots] = useState(true);
  const [slotTiming, setSlotTiming] = useState({
    startTime: "",
    endTime: "",
    slotId: 0,
  });
  const [formData, setFormData] = useState({
    selectedDate: dayjs().format("YYYY-MM-DD"),
    time_slot_id: 0,
    symptoms: "",
  });

  const { data: getDoctorSlots } = useGetDocotorSlotQuery({
    doctorId: doctorId,
    date: selectedDate,
  });

  const convertTo12HourFormat = (time: string): string => {
    const [hour, minute] = time.split(":").map(Number);
    const amPm = hour >= 12 ? "PM" : "AM";
    const formattedHour = hour % 12 || 12;
    return `${formattedHour}:${minute.toString().padStart(2, "0")} ${amPm}`;
  };

  const filterFutureSlotsForToday = (slots: TimeSlot[]): TimeSlot[] => {
    const currentTime = new Date();
    return slots.filter((slot) => {
      const slotStartTime = new Date(
        `${currentTime.toISOString().split("T")[0]}T${slot.start_time}`
      );
      return slotStartTime >= currentTime;
    });
  };

  const getDisplayedSlots = (): TimeSlot[] => {
    if (!selectedDate) return [];
    const currentDate = new Date().toISOString().split("T")[0];
    if (selectedDate === currentDate) {
      return filterFutureSlotsForToday(getDoctorSlots?.slots || []);
    }
    return getDoctorSlots?.slots || [];
  };

  const displayedSlots = getDisplayedSlots();
  const slotsToShow = displayedSlots;

  const handleDateChange = (newDate: Dayjs | null) => {
    if (newDate) {
      const formattedDate = newDate.format("YYYY-MM-DD");
      setSelectedDate(formattedDate);
      setFormData({ ...formData, selectedDate: formattedDate });
      setViewAllSlots(false);
    }
  };

  const getSlotTimingId = (
    slotId: number,
    slotStart: string,
    slotEnd: string
  ) => {
    setSlotTiming({ startTime: slotStart, endTime: slotEnd, slotId: slotId });
    setFormData((prev) => ({ ...prev, time_slot_id: slotId }));
  };
  console.log(doctorDetails, selectedDate, slotTiming);

  const slotBookingHandler = () => {
    if (doctorDetails && selectedDate && slotTiming.slotId) {
      dispatch(
        setAllBookingDetails({
          doctorDetails,
          selectedDate,
          slotTiming,
        })
      );
      navigate(AppRoutes.bookingOverview);
    } else {
      console.error("Missing booking details to dispatch.");
      notification.error({
        message: "Select Slot to Continue",
        description:
          "No slot were selected Please select the slot to continue.",
        placement: "topRight",
      });
    }
  };
  // console.log("sddsds")
  const isDateDisabled = (date: Dayjs | null) => {
    if (!date) return true; // Disable if date is null
    const formattedDate = dayjs(date).format("YYYY-MM-DD");
    return !doctorDetails?.dates.includes(formattedDate); // Disable if date is not in the array
  };

  const ratings = [
    {
      id: 1,
      reviewerName: "Alex Runner",
      profilePicture: "https://via.placeholder.com/40",
      intervel: "1 day ago",
      review:
        "Known for his attentive listening and compassionate care, he has built a loyal following of patients who appreciate his thoroughness and approachable demeanor.",
    },
    {
      id: 2,
      reviewerName: "Jane Doe",
      profilePicture: "https://via.placeholder.com/40",
      intervel: "2 Month ago",
      review:
        "Extremely professional and knowledgeable, always takes the time to explain everything in detail. Highly recommended!",
    },
    {
      id: 3,
      reviewerName: "John Smith",
      intervel: "1 Year ago",
      profilePicture: "https://via.placeholder.com/40",
      review:
        "Excellent doctor, very attentive and caring. Provides personalized care and follow-up.",
    },
  ];

  useDetectMobileView();
  const isMobileView = useSelector(
    (state: RootState) => state.view.isMobileView
  );
  // console.log("seletedslot", isDateDisabled(date: Dayjs | null));
  return (
    <div className="about-doctor-container">
      <div className="about-doctor-wrapper">
        <div className="about-col-1">
          <div className="doctor-image-wrapper">
            <img
              src={`https://api.truvitacare.com${doctorDetails?.profile_picture_url}`}
              alt={`${doctorDetails?.doctor_name}`}
            />
          </div>
          <div className="doctor-fees-section">
            <div className="doctor-detail-wrapper">
              <p>{doctorDetails?.doctor_name}</p>
            </div>
            <div className="rating-content">
              <p>
                <span>{doctorDetails?.specialty}</span>
                <span>{` | ${doctorDetails?.doctor_experience} - years experience`}</span>
              </p>
              <span className="service-type">
                {"Doctor Consultation, AI Booth"}
              </span>
            </div>
            <div className="doctor-fees-wrapper">
              <p>Doctor Fees</p>
              <p>
                <span>{doctorDetails?.doctor_fees}</span>/Session
              </p>
            </div>
          </div>
        </div>
        <div className="about-col-2">
          <div className="slot-selection-wrapper">
            <div className="date-picker-wrapper">
              {!isMobileView ? (
                <LocalizationProvider dateAdapter={AdapterDayjs}>
                  <StaticDatePicker
                    showDaysOutsideCurrentMonth
                    displayStaticWrapperAs="desktop"
                    value={dayjs(selectedDate)}
                    onChange={(newDate) => handleDateChange(newDate)}
                    disablePast
                    shouldDisableDate={isDateDisabled}
                  />
                </LocalizationProvider>
              ) : (
                <CalendarComponent
                  onDateSelect={(date: Dayjs) =>
                    setSelectedDate(date.format("YYYY-MM-DD"))
                  }
                  shouldDisableDate={isDateDisabled}
                />
              )}
            </div>
            <div className="time-slots-wrapper">
              <div className="time-slot-sanity-box">
                <div className="slot-row-1">
                  <p className="appointment-date-area">
                    Appointment date: {selectedDate}
                  </p>
                  <div className="slot-list-wrapper">
                    {slotsToShow.length > 0 ? (
                      slotsToShow.map((slot, index) => (
                        <button
                          key={index}
                          className={`time-slot ${
                            slot.is_booked
                              ? "bg-gray-500"
                              : formData.time_slot_id === slot.time_slot_id
                              ? "active-slot"
                              : ""
                          }`}
                          onClick={() =>
                            !slot.is_booked &&
                            getSlotTimingId(
                              slot.time_slot_id,
                              slot.start_time,
                              slot.end_time
                            )
                          }
                          disabled={slot.is_booked}
                        >
                          {convertTo12HourFormat(slot.start_time)} -{" "}
                          {convertTo12HourFormat(slot.end_time)}
                        </button>
                      ))
                    ) : (
                      <p>Select a date to view the slots</p>
                    )}
                  </div>
                  {/* {displayedSlots.length > 3 && (
                    <button
                      className="abt-doc-view-more-btn"
                      onClick={() => setViewAllSlots(!viewAllSlots)}
                    >
                      {viewAllSlots ? "- View Less" : "+ View More"}
                    </button>
                  )} */}
                </div>
              </div>
              {slotTiming.slotId ? (
              <div className="slot-row-2">
                <div className="booking-section">
                
                    <Button
                      buttonText="BOOK APPOINTMENT"
                      onClick={slotBookingHandler}
                    />
                
                
                
                </div>
              </div>
                )
                  : ""}
            </div>
          </div>
          <div className="horizontal-line"></div>
          <p className="about-title-section">About Doctor</p>
          <div className="about-doc-content">
            <p>{doctorDetails?.bio}</p>
          </div>

          <div className="horizontal-line"></div>
          <p className="about-title-section">Credentials</p>
          <div className="doctor-impor-info">
            <ul>
              <li>
                <h4>Specialities</h4>
                <p>Primary Care</p>
              </li>
              <li>
                <h4>License to Practice</h4>
                <p>Texas</p>
              </li>
              <li>
                <h4>Practice Name</h4>
                <p>Sam Will, MBBS</p>
              </li>
              <li>
                <h4>Language</h4>
                <p>English</p>
              </li>
            </ul>
          </div>

          <div className="horizontal-line"></div>
          <p className="about-title-section">Ratings & Reviews</p>
          <div className="ratiing-section">4.1/5</div>

          <div className="rating-list">
            {ratings.map((res) => {
              return (
                <div className="rating-list-card-wrapper">
                  <div className="rating-info-row-1">
                    <div className="rating-info-wrapper">
                      <img src={dummyPicture} alt=""></img>
                      <p className="reviwer-name">{res.reviewerName}</p>
                    </div>
                    <div className="review-intervel">
                      <p>{res.intervel}</p>
                    </div>
                  </div>
                  <div className="rating-info-row-2">{res.review}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
