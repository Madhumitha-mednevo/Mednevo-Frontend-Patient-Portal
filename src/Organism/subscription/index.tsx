import React from "react";
import { Crown, Shuffle } from "../../utils/common/svgIcons";
import { Switch } from "antd";
import dummyProfile from "../../Assets/images/header/dummy-dotor-profile.png";
import "./subscription.scss";

export const Subscription = () => {
  return (
    <div className="subscription-container">
      <div className="subscription-wrapper">
        <div className="sub-col-1">
          <div className="row-1">
            <h2>Subscription Details</h2>
            <div className="sub-card-container">
              <div className="sub-card-wrapper">
                <div className="sub-card-details-wrapper">
                  <div className="card-chief-details">
                    {" "}
                    <Crown />
                    <p>Premium Plan (Annual)</p>
                  </div>

                  <p>$59</p>
                </div>

                <div className="sub-card-date-wrapper">
                  <div>
                    <p>Ends on - 31 Jan 2026 </p>
                    <p>Auto Renews on 28 Jan 2026</p>
                  </div>
                  <div className="auto-pay-container">
                    <span>AutoPay</span>
                    <Switch />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="row-2">
            <p>Who needs help?</p>
            <div className="other-person-details">
              <img src={dummyProfile}></img>
              <p>Steve Gerald (You)</p>
              <div className="icon-wrapper">
                <Shuffle />
              </div>
            </div>
          </div>
        </div>
        <div className="sub-col-2">
          <div className="row-1-wrapper">
            <div className="paymnet-info">
              <p className="section-title">Payment Information</p>
              <ul>
                <li>
                  <p>Subscription Charges</p>
                  <p>$60</p>
                </li>
                <li>
                  <p>Online Charges</p>
                  <p>$0.25</p>
                </li>
                <li>
                  <p>Tax</p>
                  <p>$1</p>
                </li>
              </ul>
              <div className="grand-total-section">
                <p>Total Amount Payable</p>
                <p>$60</p>
              </div>
            </div>
          </div>
          <div className="row-2-wrapper">
            <p>Select Payment Method</p>
            <div className="payment-selector-cards">
              <div className="payment-card">
                <p>Wallet</p>
              </div>

              <div className="payment-card">
                <p>Online Payment</p>
              </div>
            </div>
          </div>
          <button className="btn-wrapper">Confirm Purchase</button>
        </div>
      </div>
    </div>
  );
};
