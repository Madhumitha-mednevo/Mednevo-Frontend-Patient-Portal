import React from "react";
import { useParams } from "react-router-dom";
import "./ticketOverView.scss";

interface Ticket {
  id: number;
  ticketId: string;
  issueType: string;
  ticketCreatedDate: string;
  ticketState: string;
  ticketAssignedFrom: string;
  ticketCreatorName: string;
  userInitialATR: string;
}


export const TicketOverview = () => {

    const tickets: Ticket[] = [
        {
          id: 1,
          ticketId: "TCK12345",
          issueType: "Login Issue",
          ticketCreatedDate: "2024-11-01",
          ticketState: "Open",
          ticketAssignedFrom: "3 hours ago",
          ticketCreatorName: "John Doe",
          userInitialATR: "JD",
        },
        {
          id: 2,
          ticketId: "TCK67890",
          issueType: "Payment Error",
          ticketCreatedDate: "2024-11-10",
          ticketState: "Closed",
          ticketAssignedFrom: "1 day ago",
          ticketCreatorName: "Jane Smith",
          userInitialATR: "JS",
        },
        {
            id: 3,
            ticketId: "TCK67890",
            issueType: "Payment Error",
            ticketCreatedDate: "2024-11-10",
            ticketState: "Closed",
            ticketAssignedFrom: "1 day ago",
            ticketCreatorName: "Jane Smith",
            userInitialATR: "JS",
          },
          {
            id: 4,
            ticketId: "TCK67890",
            issueType: "Payment Error",
            ticketCreatedDate: "2024-11-10",
            ticketState: "Closed",
            ticketAssignedFrom: "1 day ago",
            ticketCreatorName: "Jane Smith",
            userInitialATR: "JS",
          },
          {
            id: 5,
            ticketId: "TCK67890",
            issueType: "Payment Error",
            ticketCreatedDate: "2024-11-10",
            ticketState: "Closed",
            ticketAssignedFrom: "1 day ago",
            ticketCreatorName: "Jane Smith",
            userInitialATR: "JS",
          },
      ];
  const { ticketId } = useParams<{ ticketId: string }>();

  console.log("ticketid",ticketId)

  const selectedTicket = tickets.find((ticket) => ticket.ticketId === ticketId);

  return (
    <div className="ticket-overview">
      {selectedTicket ? (
        <div className="overview-wrapper">
          <div className="overview-title">
            <p>{selectedTicket.issueType}</p>
            <p>{selectedTicket.ticketCreatedDate}</p>
          </div>
          <div className="ticket-details">
            <div className="ticket-initial-container">
              <div className="initial-wrapper">
                {selectedTicket.userInitialATR}
              </div>
            </div>
            <div className="ticket-creator">
              <p>{selectedTicket.ticketCreatorName}</p>
              <p>{selectedTicket.ticketCreatedDate}</p>
            </div>
            <div className="ticket-content">
              <p>Ticket details and conversation will be displayed here.</p>
            </div>
          </div>
        </div>
      ) : (
        <p className="no-ticket-message">No ticket found with the provided ID.</p>
      )}
    </div>
  );
};


