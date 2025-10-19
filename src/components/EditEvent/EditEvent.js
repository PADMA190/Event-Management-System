import React, { useEffect, useState } from "react";
import api from "../../api/api";
import { timezones } from "../../utils/timezones";
import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";
import "./EditEventStyles.css";

dayjs.extend(utc);
dayjs.extend(timezone);

const EditEvent = ({ event, onClose, refreshEvents }) => {
    const [profiles, setProfiles] = useState([]);
    const [selectedProfiles, setSelectedProfiles] = useState(event.profiles.map((p) => p._id));
    const [startDateTime, setStartDateTime] = useState("");
    const [endDateTime, setEndDateTime] = useState("");
    const [timeZone, setTimeZone] = useState(event.timeZone);

    useEffect(() => {
        const fetchProfiles = async () => {
            const { data } = await api.get("/profiles/get-profiles");
            setProfiles(data);
        };
        fetchProfiles();
    }, []);

    // Format and set datetime fields
    useEffect(() => {
        if (event) {
            setStartDateTime(dayjs(event.startDateTime).format("YYYY-MM-DDTHH:mm"));
            setEndDateTime(dayjs(event.endDateTime).format("YYYY-MM-DDTHH:mm"));
        }
    }, [event]);

    const handleUpdate = async () => {
        try {
            await api.put(`/events/update-event/${event._id}`, {
                profiles: selectedProfiles,
                startDateTime,
                endDateTime,
                timeZone,
            });
            refreshEvents();
            onClose();
        } catch (err) {
            console.error("Error updating event:", err);
        }
    };

    const formatForInput = (date) => {
        if (!date) return "";
        return dayjs(date).format("YYYY-MM-DDTHH:mm");
    };

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <h3>Edit Event</h3>

                <label>Profiles</label>
                <select
                    multiple
                    value={selectedProfiles}
                    onChange={(e) =>
                        setSelectedProfiles([...e.target.selectedOptions].map((o) => o.value))
                    }
                >
                    {profiles.map((p) => (
                        <option key={p._id} value={p._id}>
                            {p.name}
                        </option>
                    ))}
                </select>

                <label>Timezone</label>
                <select value={timeZone} onChange={(e) => setTimeZone(e.target.value)}>
                    {timezones.map((tz) => (
                        <option key={tz.value} value={tz.value}>
                            {tz.value}
                        </option>
                    ))}
                </select>

                <label>Start Date & Time</label>
                <input
                    type="datetime-local"
                    value={formatForInput(startDateTime)}
                    onChange={(e) => setStartDateTime(e.target.value)}
                />

                <label>End Date & Time</label>
                <input
                    type="datetime-local"
                    value={formatForInput(endDateTime)}
                    onChange={(e) => setEndDateTime(e.target.value)}
                />

                <div className="modal-actions">
                    <button className="cancel-btn" onClick={onClose}>
                        Cancel
                    </button>
                    <button className="update-btn" onClick={handleUpdate}>
                        Update Event
                    </button>
                </div>
            </div>
        </div>
    );
};

export default EditEvent;
