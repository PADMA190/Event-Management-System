import React from "react";
import { formatToLocalTime } from "../../utils/time";
import { FaUserFriends, FaCalendarAlt, FaEdit, FaFileAlt } from "react-icons/fa";
import "./EventCardStyles.css";

const EventCard = ({ event, onEdit, onViewLogs, timeZone }) => {
  return (
    <div className="event-card">
      {/* Profile Names */}
      <div className="event-profiles">
        <FaUserFriends className="icon profile-icon" />
        <span className="profile-names">
          {event.profiles.map((p) => p.name).join(", ")}
        </span>
      </div>

      {/* Start & End Dates */}
      <div className="event-date">
        <FaCalendarAlt className="icon calendar-icon" />
        <div className="date-info">
          <span className="label">Start:</span>
          <span className="value">
            {formatToLocalTime(event.startDateTime, timeZone, "ddd MMM DD, YYYY hh:mm A")}
          </span>
        </div>
      </div>

      <div className="event-date">
        <FaCalendarAlt className="icon calendar-icon" />
        <div className="date-info">
          <span className="label">End:</span>
          <span className="value">
            {formatToLocalTime(event.endDateTime, timeZone, "ddd MMM DD, YYYY hh:mm A")}
          </span>
        </div>
      </div>

      {/* Created / Updated */}
      <div className="meta-times">
        <p className="meta">
          Created: {formatToLocalTime(event.createdAt, timeZone, "MMM DD, YYYY [at] hh:mm A")}
        </p>
        <p className="meta">
          Updated: {formatToLocalTime(event.updatedAt, timeZone, "MMM DD, YYYY [at] hh:mm A")}
        </p>
      </div>

      {/* Buttons */}
      <div className="event-actions">
        <button className="event-btn edit-btn" onClick={onEdit}>
          <FaEdit className="btn-icon" /> Edit
        </button>
        <button className="event-btn logs-btn" onClick={onViewLogs}>
          <FaFileAlt className="btn-icon" /> View Logs
        </button>
      </div>
    </div>
  );
};

export default EventCard;
