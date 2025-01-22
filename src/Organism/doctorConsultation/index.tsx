import React, { useState } from "react";
import {
  DoctorInfoShortCard,
  DynamicDateField,
  Input,
  Select,
} from "../../Atom";
import { Button } from "../../Atom";
import "./doctorConsultation.scss";
import { useGetDoctorListQuery } from "../../redux/services";

export const DoctorConsultation = () => {
  const [formData, setFormData] = useState({
    date: null,
    speciality: "",
  });

  const [showMore, setShowMore] = useState(false);

  // Function to toggle the display of credentials
  const toggleCredentials = () => {
    setShowMore((prev) => !prev);
  };

  const { data: getDocorsListData } = useGetDoctorListQuery({
    specialty: formData.speciality,
    date: formData.date,
  });

  console.log("doctorListdata", getDocorsListData?.availability);

  function changeHandler(value: string, name: string): void {
    setFormData({
      ...formData,
      [name]: value,
    });
  }

  const experienceOptions = [
    { id: "0-7-yrs", label: "0 - 7 Yrs" },
    { id: "6-14-yrs", label: "6 - 14 Yrs" },
    { id: "15-yrs-above", label: "15 Yrs and above" },
  ];

  const credentials = [
    "NP",
    "MD",
    "APRN",
    "APRN-CNP",
    "CNP",
    "DNP",
    "DNP-FNP",
    "DO",
    "FNP",
    "FNP-BC",
    "FNP-C",
    "NP-C",
    "PA",
    "PA-C",
    "PMHNP",
  ];

  const availabilityOptions = [
    { id: "any", label: "Any" },
    { id: "within-2-hours", label: "Within 2 hours" },
    { id: "today", label: "Today" },
    { id: "next-3-days", label: "Next 3 days" },
  ];

  const optionsData = [
    { label: "Cardiology", value: "cardiology" },
    { label: "Dermatology", value: "dermatology" },
    { label: "Endocrinology", value: "endocrinology" },
    { label: "Gastroenterology", value: "gastroenterology" },
    { label: "Hematology", value: "hematology" },
    { label: "Neurology", value: "neurology" },
    { label: "Oncology", value: "oncology" },
    { label: "Orthopedics", value: "orthopedics" },
    { label: "Pediatrics", value: "pediatrics" },
    { label: "Psychiatry", value: "psychiatry" },
    { label: "Radiology", value: "radiology" },
    { label: "Rheumatology", value: "rheumatology" },
    { label: "Urology", value: "urology" },
    { label: "Ophthalmology", value: "ophthalmology" },
    { label: "Obstetrics and Gynecology", value: "obstetrics_gynecology" },
    { label: "General Surgery", value: "general_surgery" },
    { label: "Plastic Surgery", value: "plastic_surgery" },
    { label: "Anesthesiology", value: "anesthesiology" },
    { label: "Pathology", value: "pathology" },
    { label: "Family Medicine", value: "family_medicine" },
  ];

  const specialtyOptions = [
    { id: "adult-health", label: "Adult health" },
    { id: "cardiology", label: "Cardiology" },
    { id: "dermatology", label: "Dermatology" },
    { id: "family-medicine", label: "Family medicine" },
    { id: "internal-medicine", label: "Internal medicine" },
    { id: "midwife", label: "Midwife" },
    { id: "psychiatry", label: "Psychiatry" },
    { id: "urgent-care", label: "Urgent care" },
  ];

  const languageOptions = ["English", "Spanish", "French"];

  console.log("formData", formData);
  return (
    <div className="doctor-consulation-container">
      <div className="doctor-consultation-wrapper">
        <div className="filter-section">
          <div className="global-input-wrapper">
            <Input
              type="text"
              placeholder="Location"
              onChange={changeHandler}
              name="location"
              label="Enter Your Location"
              externalClassName="internal-input-firstname"
              required={true}
              variant="outlined"
              // value={formData["location"] || ""}
            />
          </div>
          <div className="global-input-wrapper">
            <DynamicDateField
              type="date"
              onChange={changeHandler}
              name="date"
              label="Date"
              externalClassName="internal-input-dob"
              required={true}
              variant="outlined"
              value={formData["date"]}
              isShrunk={true}
            />
          </div>
          <div className="global-input-wrapper">
            <Select
              label={"Select Speciality"}
              value={formData["speciality"]}
              options={optionsData}
              onChange={changeHandler}
              name={"speciality"}
              helperText={""}
              error={false}
            />
          </div>
          <div>
            <Button buttonText="Submit" externalClassName="filter-btn" />
            {/* onClick={filterHandler}  */}
          </div>
        </div>

        <div className="combined-row-1">
          <div className="doc-cons-col-1">
            <div className="doctor-consultation-quick-filter">
              <div className="quick-filter">
                <div className="quick-filter-parent-list">
                  <div className="filter-list">
                    <h3>Availability</h3>
                    <ul className="common-list-wap availability-list">
                      {availabilityOptions.map((option) => (
                        <li key={option.id}>
                          <div>
                            <input
                              type="radio"
                              id={option.id}
                              name="availability"
                              // checked={selectedOption === option.id}
                              // onChange={handleChange}
                            />
                            <label htmlFor={option.id}>{option.label}</label>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="filter-list">
                    <h3>Experience</h3>
                    <ul className="common-list-wap experience-filter">
                      {experienceOptions.map((option) => (
                        <li key={option.id}>
                          <div>
                            <input
                              type="radio"
                              id={option.id}
                              name="experience"
                              // checked={selectedOption === option.id}
                              // onChange={handleChange}
                            />
                            <label htmlFor={option.id}>{option.label}</label>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="filter-list">
                    <h3>Speciality</h3>
                    <ul className="common-list-wap speciality-filter">
                      {specialtyOptions.map((option) => (
                        <li key={option.id}>
                          <div>
                            <input
                              type="checkbox"
                              id={option.id}
                              name="specialty"
                              // checked={selectedOption === option.id}
                              // onChange={handleChange}
                            />
                            <label htmlFor={option.id}>{option.label}</label>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="filter-list">
                    <h3>Credentials</h3>
                    <ul className="common-list-wap credential-filter">
                      {credentials
                        .slice(0, showMore ? credentials.length : 5)
                        .map((credential, index) => (
                          <li key={credential}>
                            <div>
                              <input
                                type="radio"
                                id={credential}
                                name="specialty"
                                // checked={selectedOption === credential}
                                // onChange={handleChange}
                              />
                              <label htmlFor={credential}>{credential}</label>
                            </div>
                          </li>
                        ))}
                    </ul>
                    <button onClick={toggleCredentials} className="more-btn">
                      {showMore ? "Less Credentials" : "More Credentials"}
                    </button>
                  </div>
                  <div className="filter-list">
                    <h3>Language</h3>
                    <ul className="common-list-wap languages-filter">
                      {languageOptions.map((language, index) => (
                        <li key={index}>{language}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="doc-cons-col-2">
            {getDocorsListData?.availability?.map((res: any, index: number) => {
              return (
                <DoctorInfoShortCard
                  key={res?.doctor_id}
                  doctorsName={res?.doctor_name}
                  medicalSpecialization={res?.specialty}
                  experience={res?.doctor_experience}
                  imageUrl={res?.profile_picture_url}
                  timeSlots={res?.slots}
                  doctorCosting={res?.doctor_fees}
                  doctorId={res?.doctor_id}
                />
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
