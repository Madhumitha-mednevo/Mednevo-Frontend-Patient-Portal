import React from "react";
import { Link } from "react-router-dom";
import './settingRouters.scss';

export const SettingRouters = () => {

  return (
    <div className="setting-router-container">
      <div className="setting-router-wrapper">
        <h2>Settings</h2>

        <ul className="router-list-wrapper">
          <li className="router-list">
            <Link to={"/settings/profile"}>Profile Settings</Link>
          </li>
          <li className="router-list">
            <Link to={"/settings/profile"}>General</Link>
          </li>
          <li className="router-list">
            <Link to={"/settings/profile"}>Notifications</Link>
          </li>
          <li className="router-list">
            <Link to={"/settings/billing"}>Billing & Payments</Link>
          </li>
          <li className="router-list">
            <Link to={"/settings/support"}>Help & Support</Link>
          </li>
        </ul>
      </div>
    </div>
  );
};
