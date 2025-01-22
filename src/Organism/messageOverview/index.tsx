import React from "react";
import { Add, OnlyPhone, SendMeesgae, Video } from "../../utils/common/svgIcons";
import { Input } from "../../Atom";
import doctorBummy from "../../Assets/images/header/dummy-doctor-profile-2.png";
import './messageOverview.scss';

export const MessageOverview = (()=>{

    const membersList = [
        {
          memberId: 1,
          doctorImageUrl: doctorBummy,
          doctorName: "Dr. John Doe",
          LastMessage: "See you at 5 PM",
          unreadMessageCount: "3",
          doctorSpeciality: "Cardiologist",
        },
        {
          memberId: 2,
          doctorImageUrl: doctorBummy,
          doctorName: "Dr. Jane Smith",
          LastMessage: "Can you confirm your symptoms?",
          unreadMessageCount: "1",
          doctorSpeciality: "Pediatrician",
        },
      ];

    const conversation = [
        {
          messageId: "1",
          conversationTimeDate: "2024-11-22 10:30 AM",
          conversationMemberId: 1,
          message: "Hi, how are you feeling today?",
        },
        {
          messageId: "2",
          conversationTimeDate: "2024-11-22 10:32 AM",
          conversationMemberId: 1,
          message: "I’m feeling better, thank you!",
        },
        {
          messageId: "3",
          conversationTimeDate: "2024-11-22 10:35 AM",
          conversationMemberId: 1,
          message: "Great, let’s continue with the medication.",
        },
      ];

    return(
        <>
          {/* Message Viewer Section */}
          <div className="mbk-message-viewer">
              <div className="message-viewer-wrapper">
                <div className="message-viewer-header">
                  <img src={membersList[0].doctorImageUrl} alt="Doctor" />
                  <div className="doctor-info">
                    <h3>{membersList[0].doctorName}</h3>
                    <p>{membersList[0].doctorSpeciality}</p>
                  </div>
                  <div className="icon-wrapper">
                    <div className="call-icon">
                      <OnlyPhone />
                    </div>
                    <div className="video-icon">
                      <Video />
                    </div>
                  </div>
                </div>
                <div className="conversation-section">
                  <div className="conversation-wrapper">
                    {conversation.map((msg) => (
                      <div className="message-card" key={msg.messageId}>
                        <p className="message-time">
                          {msg.conversationTimeDate}
                        </p>
                        <p className="message-text">{msg.message}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="message-viewer-footer">
                  <div className="input-wrapper">
                    <Input placeholder="Type a message" />
                  </div>
                  <div className="add-btns">
                    <div className="add-file-btn">
                      <Add />
                    </div>
                    <div className="send-message-btn">
                      <SendMeesgae />
                    </div>
                  </div>
                </div>
              </div>
            </div>
        </>
    )
    
})