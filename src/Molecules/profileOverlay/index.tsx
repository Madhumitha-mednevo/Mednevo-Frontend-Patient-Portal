import React, { useState } from "react";
import profileAvatar from '../../Assets/images/header/profile-image-avatar.png'
import { Link } from "react-router-dom";
import { HelpandSupport, PremiumIcon, ProfileDoubleHead, ProfileSingleHead, SignOut } from "../../utils/common/svgIcons";
import './profileOverlay.scss';
import { Modal, notification } from "antd";
import { LocalStorageKeys } from "../../utils/common/constant";
import { AppRoutes } from "../../routes";

interface InputProps {
  profileData: {
      first_name: string;
      last_name: string;
      profile_picture_url: string;
  };
}


export const ProfileOverlay: React.FC<InputProps> = (({profileData})=>{
    const [isLogoutModalVisible, setIsLogoutModalVisible] = useState(false);

  const handleOpenLogoutModal = () => {
    setIsLogoutModalVisible(true);
  };

  const handleConfirmLogout = () => {
    setIsLogoutModalVisible(false);

    notification.success({
      message: "Logged Out",
      description: "You have been successfully logged out.",
      placement: "topRight",
    });

    localStorage.removeItem(LocalStorageKeys.authToken);
    window.location.href = "/login"; // Replace with your login route
  };

  const handleCancelLogout = () => {
    setIsLogoutModalVisible(false);
  };
    return(
        <div className="profile-overlay-conatiner">
           {/* Logout Confirmation Modal */}
      <Modal
        title="Confirm Logout"
        visible={isLogoutModalVisible}
        onOk={handleConfirmLogout}
        onCancel={handleCancelLogout}
        okText="Logout"
        cancelText="Cancel"
      >
        <p>Are you sure you want to log out?</p>
      </Modal>
            <div className="profile-overlay-wrapper">
              <div className="profile-section">
                <img src={profileData.profile_picture_url} alt="profileAvatar"/>
                <h3>{`${profileData.first_name} ${profileData.last_name}`}</h3>
                <p>Free User</p>
              </div>
              <div className="upgrade-btn-wrapper">
                 <Link to={"#"}>
                 <PremiumIcon/> <span>Go PREMIUM!!!</span>
                 </Link>
              </div>

              <div className="horizontal-line"></div>
              
                   <div className="mange-profile-btn-wrapper">
                   <Link to={AppRoutes.familyMemeberSelector}>
                   <ProfileSingleHead/> <span>Manage Profile</span>
                   </Link>
                   </div>
                   <div className="account-settings-btn-wrapper">
                   {/* AppRoutes.doctorsDetails.replace(':doctorId', res?.doctor_id) */}
                   <Link to={`${AppRoutes.settings}/profile`}>
                   <ProfileDoubleHead/> <span>Account Settings</span>
                   </Link>
                   </div>
                   <div className="help-support-btn-wrapper">
                   <Link to={AppRoutes.support.replace(':support',"support" )}>
                   <HelpandSupport/> <span>Help & Support</span>
                   </Link>
                   </div>
             
              <div className="horizontal-line"></div>

              <div className="signout-btn-wrapper"  onClick={handleOpenLogoutModal}>
                   <Link to={"#"}>
                   <SignOut/> <span>Sign Out</span>
                   </Link>
                   </div>
            </div>
        </div>
    )
});
