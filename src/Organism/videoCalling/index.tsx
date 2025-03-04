import React from "react";
import { WebRTCComponent } from "../../Molecules";

export function VideoCalling() {
    return (
        <div>
            <h1>React WebRTC</h1>
            <WebRTCComponent appointmentId="APPOINTMENT_ID_HERE" userId="USER_ID_HERE" />
        </div>
    );
}

