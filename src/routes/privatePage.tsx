import React from "react";
import { AppRoutes } from ".";
import {
  AiDoctor,
  Appointments,
  CreateTicket,
  DoctorConsultation,
  DoctorDetails,
  FamilyMemebers,
  Home,
  PaymentHistory,
  PillRemainder,
  Prescription,
  RegisterFamily,
  Settings,
  TicketChat,
  AiBooth,
  PreacriptionOverView,
  WellnessProgram,
  AppointmentOverview,
  BookingOverView,
  SettingRouters,
  TicketOverview,
  MessageOverview,
  PaymentConfirmed,
  VideoCalling,
  Subscription,
} from "../Organism";
import { Inbox } from "../Organism/inbox";
import { PaymentFailed } from "../Organism/paymentFail";

export const PrivatePages = [
  {
    path: AppRoutes.home,
    element: <Home />,
  },
  {
    path: AppRoutes.settings,
    element: <Settings />,
  },
  {
    path: AppRoutes.support,
    element: <Settings isSupport={true} />,
  },
  {
    path: AppRoutes.settingRouter,
    element: <SettingRouters/>
  },
  {
    path: AppRoutes.appointments,
    element: <Appointments />,
  },
  {
    path: AppRoutes.familyMemeberSelector,
    element: <FamilyMemebers />,
  },
  {
    path: AppRoutes.doctorConsultation,
    element: <DoctorConsultation />,
  },
  {
    path: AppRoutes.doctorsDetails,
    element: <DoctorDetails />,
  },
  {
    path: AppRoutes.registerFamily,
    element: <RegisterFamily />,
  },
  {
    path: AppRoutes.paymentHistory,
    element: <PaymentHistory />,
  },
  {
    path: AppRoutes.createTicket,
    element: <CreateTicket />,
  },
  {
    path: AppRoutes.ticketChat,
    element: <TicketChat />,
  },
  {
    path:AppRoutes.ticketOverView,
    element: <TicketOverview/>
  },
  {
    path: AppRoutes.inbox,
    element: <Inbox />,
  },
  {
    path: AppRoutes.prescription,
    element: <Prescription />,
  },
  {
    path: AppRoutes.pillRemainder,
    element: <PillRemainder />,
  },
  {
    path: AppRoutes.aiDocotor,
    element: <AiDoctor />,
  },
  {
    path: AppRoutes.aiBooth,
    element: <AiBooth />,
  },
  {
    path: AppRoutes.prescriptionOverView,
    element: <PreacriptionOverView />,
  },
  {
    path: AppRoutes.wellnessPrograme,
    element: <WellnessProgram />,
  },
  {
    path: AppRoutes.appointmentOverView,
    element: <AppointmentOverview />,
  },
  {
    path: AppRoutes.bookingOverview,
    element: <BookingOverView />,
  },
  {
    path: AppRoutes.messageOverview,
    element: <MessageOverview/>
  },
  {
    path: AppRoutes.successfully,
    element: <PaymentConfirmed/>
  },
  {
    path: AppRoutes.rejected,
    element: <PaymentFailed/>
  },
  {
    path:AppRoutes.videoCalling,
    element: <VideoCalling/>
  },
  {
    path:AppRoutes.subscription,
    element: <Subscription/>
  }
];
