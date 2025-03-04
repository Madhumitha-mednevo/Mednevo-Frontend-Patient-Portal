
import {
  DashboardIconActive,
  DashboardIconInactive,
  AppointmentsIconActive,
  AppointmentsIconInactive,
  ChatIconActive,
  ChatIconInactive,
  ScheduleIconActive,
  ScheduleIconInactive,
  AnalyticsActive,
  AnalyticsInActive,
  SettingsActive,
  SettingsInActive,
  PrescriptionActive,
  PrescriptionInactive
} from './svgIcons';


const REGEX_CONSTANT: { [key: string]: RegExp } = {
  ONLY_CHARACTERS: /^[a-zA-Z]+$/,
  EMAIL: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
  PHONE_NUMBER: /^(?:\(\d{3}\)\s?|\d{3}[-.\s]?)(\d{3})[-.\s]?(\d{4})$/,
  PASSWORD_VERIFY: /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[@$!%*#?&]).{8,}$/,
  USER_NAME: /^(?=.*[a-zA-Z])(\w*(?=\d)\w*)+$|^[a-zA-Z]+$/,
  ONLY_NUMBER:/^\d+$/

};

 let LocalStorageKeys = {
  authToken: "authToken",
  refreshToken: "refreshToken", 
  version: "version",
};

const Gender_Data=  [
  {
     label:"Male",
     value:"male"
  },
  {
    label:"Female",
    value:"female"
 },
 {
  label:"Others",
  value:"others"
}

]

const states = [
  { label: "Alabama", value: "Alabama" },
  { label: "Alaska", value: "Alaska" },
  { label: "Arizona", value: "Arizona" },
  { label: "Arkansas", value: "Arkansas" },
  { label: "California", value: "California" },
  { label: "Colorado", value: "Colorado" },
  { label: "Connecticut", value: "Connecticut" },
  { label: "Delaware", value: "Delaware" },
  { label: "Florida", value: "Florida" },
  { label: "Georgia", value: "Georgia" },
  { label: "Hawaii", value: "Hawaii" },
  { label: "Idaho", value: "Idaho" },
  { label: "Illinois", value: "Illinois" },
  { label: "Indiana", value: "Indiana" },
  { label: "Iowa", value: "Iowa" },
  { label: "Kansas", value: "Kansas" },
  { label: "Kentucky", value: "Kentucky" },
  { label: "Louisiana", value: "Louisiana" },
  { label: "Maine", value: "Maine" },
  { label: "Maryland", value: "Maryland" },
  { label: "Massachusetts", value: "Massachusetts" },
  { label: "Michigan", value: "Michigan" },
  { label: "Minnesota", value: "Minnesota" },
  { label: "Mississippi", value: "Mississippi" },
  { label: "Missouri", value: "Missouri" },
  { label: "Montana", value: "Montana" },
  { label: "Nebraska", value: "Nebraska" },
  { label: "Nevada", value: "Nevada" },
  { label: "New Hampshire", value: "New Hampshire" },
  { label: "New Jersey", value: "New Jersey" },
  { label: "New Mexico", value: "New Mexico" },
  { label: "New York", value: "New York" },
  { label: "North Carolina", value: "North Carolina" },
  { label: "North Dakota", value: "North Dakota" },
  { label: "Ohio", value: "Ohio" },
  { label: "Oklahoma", value: "Oklahoma" },
  { label: "Oregon", value: "Oregon" },
  { label: "Pennsylvania", value: "Pennsylvania" },
  { label: "Rhode Island", value: "Rhode Island" },
  { label: "South Carolina", value: "South Carolina" },
  { label: "South Dakota", value: "South Dakota" },
  { label: "Tennessee", value: "Tennessee" },
  { label: "Texas", value: "Texas" },
  { label: "Utah", value: "Utah" },
  { label: "Vermont", value: "Vermont" },
  { label: "Virginia", value: "Virginia" },
  { label: "Washington", value: "Washington" },
  { label: "West Virginia", value: "West Virginia" },
  { label: "Wisconsin", value: "Wisconsin" },
  { label: "Wyoming", value: "Wyoming" }
];




const Blood_Group_Data = [
  {
    label: "A+",
    value: "A+"
  },
  {
    label: "A-",
    value: "A-"
  },
  {
    label: "B+",
    value: "B+"
  },
  {
    label: "B-",
    value: "B-"
  },
  {
    label: "O+",
    value: "O+"
  },
  {
    label: "O-",
    value: "O-"
  },
  {
    label: "AB+",
    value: "AB+"
  },
  {
    label: "AB-",
    value: "AB-"
  }
];



const AllSideNavBars = [
  {
    label: "Dashboard",
    route: '/dashboard',
    icon: {
      active: DashboardIconActive ,
      inactive: DashboardIconInactive 
    },
  },
  {
    label: "Appointments",
    route: '/appointments',
    icon: {
      active: AppointmentsIconActive ,
      inactive: AppointmentsIconInactive 
    },
  },
  {
    label: "Chat",
    route: '/inbox',
    icon: {
      active: ChatIconActive ,
      inactive: ChatIconInactive 
    },
  },
  // {
  //   label: "Schedule",
  //   route: '/schedule',
  //   icon: {
  //     active: ScheduleIconActive ,
  //     inactive: ScheduleIconInactive 
  //   },
  // },
  {
    label: "Prescriptions",
    route: '/prescription',
    icon: {
      active: PrescriptionActive ,
      inactive: PrescriptionInactive 
    },
  },
  // {
  //   label: "Analytics",
  //   route: '/analytics',
  //   icon: {
  //     active: AnalyticsActive ,
  //     inactive: AnalyticsInActive 
  //   },
  // },
  {
    label: "Settings",
    route: '/settings',
    icon: {
      active: SettingsActive ,
      inactive: SettingsInActive 
    },
  },
];

export default AllSideNavBars;


export {
  REGEX_CONSTANT,
  AllSideNavBars,
  LocalStorageKeys,
  Gender_Data,
  Blood_Group_Data,
  states
}