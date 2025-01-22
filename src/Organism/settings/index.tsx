
    import React, { useEffect, useState } from "react";
    import { Button } from "../../Atom";
    import { BillingPayments, ProfileSetting } from "../../Molecules/settingsChildrenPages";
    import './settings.scss';
import { HelpSupport } from "../../Molecules/settingsChildrenPages/helpSupport/HelpSupport";
import { useLocation } from "react-router-dom";
    
interface InputProps {
    isSupport?: boolean;
}

    export const Settings: React.FC<InputProps> = ({isSupport= false}) => {
        const location = useLocation();
        const [isActive, setIsActive] = useState(isSupport ? 4 : 0);

          // Update `isActive` based on the current route
  useEffect(() => {
    const path = location.pathname;
    if (path.includes("support")) {
      setIsActive(4);
    } else if (path.includes("billing")) {
      setIsActive(3);
    } else if (path.includes("profile")) {
      setIsActive(0);
    } 
    // Add other cases for your routes as needed
  }, [location.pathname]);
    
        const handleActiveState = (id: number) => {
            setIsActive(id);
        };
    
        const renderPage = () => {
            switch (isActive) {
                case 0:
                    return <ProfileSetting />;
                // case 1: return <GeneralSettings />;
                // case 2: return <NotificationSettings />;
                case 3: return <BillingPayments />;
                case 4: return <HelpSupport />;
                default:
                    return <ProfileSetting />;
            }
        };
    
        // Define the button data in an array
        const buttons = [
            { id: 0, text: "Profile", route: "/settings/profile" },
            { id: 1, text: "General", route: "/settings/general" },
            { id: 2, text: "Notification", route: "/settings/notification" },
            { id: 3, text: "Billing & Payments", route: "/settings/billing" },
            { id: 4, text: "Help & Support", route: "/settings/support" },
          ];
    
        return (
            <div className="settings-page-container">
                <div className="settings-page-wrapper">
                    <div className="navigation-section">
                        <ul className="navigation-list">
                            {buttons.map((button) => (
                                <li key={button.id} className="nav-list-item">
                                    <Button
                                        buttonText={button.text}
                                        onClick={() => handleActiveState(button.id)}
                                        externalClassName={isActive === button.id ? 'active' : ''}
                                    />
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="vertical-separator"></div>
                    <div className="page-rendering-section">
                        {renderPage()}
                    </div>
                </div>
            </div>
        );
    };
    
