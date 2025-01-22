import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./hamburgerMenuList.scss";
import dummyProfile from "../../Assets/images/header/profile-image-avatar.png";
import { CancelButton, Logout } from "../../utils/common/svgIcons";
import AllSideNavBars from "../../utils/common/constant";
import { AppNavBars } from "../../App.navbars";
import { AppRoutes } from "../../routes";

interface HamburgerMenuListProps {
  isOpen: boolean;
  onClose: () => void;
}

export const HamburgerMenuList: React.FC<HamburgerMenuListProps> = ({
  isOpen,
  onClose,
}) => {
  const location = useLocation();
  const navigate = useNavigate();

  const pageToggler = (link: string) => {
    navigate(link);
    onClose(); // Close the menu after navigating
  };

  const isSelected = (link: string) => {
    return link === location.pathname;
  };

  return (
    <div className={`burger-menu-list-container ${isOpen ? "open" : ""}`}>
      <div className="burger-menu-list-wrapper">
        <div className="icon-wrapper">
          <button onClick={onClose} className="burger-close-btn">
            <CancelButton />
          </button>
        </div>
        <ul className="nav-list">
          {AllSideNavBars?.map((sideNavBarItems) => {
            const isCurrentLink = isSelected(sideNavBarItems.route);
            return (
              <li key={sideNavBarItems.route} className="nav-item">
                <div
                  className={`logo-wrapper ${isCurrentLink ? "active" : ""}`}
                >
                  <button
                    className={`toggle-btn`}
                    onClick={() =>
                      pageToggler(
                        sideNavBarItems.route === "/settings"
                          ? AppRoutes.settingRouter
                          : sideNavBarItems.route
                      )
                    }
                  >
                    <div className="btn-content-wrapper">
                      {isCurrentLink
                        ? sideNavBarItems.icon.active()
                        : sideNavBarItems.icon.inactive()}

                      <span>{sideNavBarItems.label}</span>
                    </div>
                  </button>
                </div>
              </li>
            );
          })}
        </ul>

        <div className="horizontal-line"></div>

        <div className="profile-container">
          <div className="profile-info-section">
            <div className="profile-image-wrapper">
              <img src={dummyProfile} alt="profile"></img>
            </div>
            <div className="profile-info-wrapper">
              <h3>{"Steven Gerald"}</h3>
              <p>{"Free User"}</p>
            </div>
          </div>
          <div className="logout-btn-wrapper">
            <button className="logout-btn" onClick={onClose}>
              <Logout /> <span>Sign Out</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
