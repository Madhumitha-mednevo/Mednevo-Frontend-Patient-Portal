import React, { ReactNode } from "react";
import { AppointmentShortCardFilter, HealthMatrixSection, Services, WellnessCardsSection } from "../../Molecules";
import { CalendarComponent } from "../../Atom";
import './pageRender.scss'
import { useAuthMeQuery } from "../../redux/services/auth";


export const Home = (() => {

      const { data: user, error, refetch } = useAuthMeQuery(undefined, {
    skip: !localStorage.getItem("authToken"), // don't call if no token
  });
localStorage.setItem("ROLEID",user?.patient_id);
  console.log("jdfjkffkdffdkj",user);
    return (
        <div className="home-page-render-container">
            <div className="home-container-wrapper">
                <div className="home-pr-col-1">
               <Services/>
               <AppointmentShortCardFilter/>
               <WellnessCardsSection/>
               </div>
               <div className="home-pr-col-2">
               <HealthMatrixSection/>
               </div>

            </div>
        </div>
    )
});

