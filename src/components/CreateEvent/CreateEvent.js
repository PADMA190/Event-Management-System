import React, { useState, useEffect } from "react";
import api from "../../api/api";
import { combineDateAndTime } from "../../utils/time";
import ProfileSelector from "../ProfileSelector/ProfileSelector";
import { timezones } from "../../utils/timezones";
import './CreateEventStyles.css';

const CreateEvent = ({ profiles = [], refreshProfiles, currentProfile = [], setCurrentProfile }) => {
    const [selectedProfiles, setSelectedProfiles] = useState(currentProfile || []);
    const [timeZone, setTimeZone] = useState(timezones[0].value);
    const [startDate, setStartDate] = useState("");
    const [startTime, setStartTime] = useState("");
    const [endDate, setEndDate] = useState("");
    const [endTime, setEndTime] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    // keep selectedProfiles in sync when parent changes
    useEffect(() => {
        if (currentProfile) setSelectedProfiles(currentProfile);
    }, [currentProfile]);

    const handleCreate = async (e) => {
        e.preventDefault();
        setError(null);

        // basic validation
        if (!selectedProfiles || selectedProfiles.length === 0) {
            setError("Please select at least one profile.");
            return;
        }
        if (!startDate || !startTime || !endDate || !endTime) {
            setError("Please choose both start and end date/time.");
            return;
        }

        const start = combineDateAndTime(startDate, startTime);
        const end = combineDateAndTime(endDate, endTime);

        if (new Date(end) <= new Date(start)) {
            setError("End date/time must be after start date/time.");
            return;
        }

        const payload = {
            profiles: selectedProfiles.map(p => p._id || p.id),
            timeZone,
            startDateTime: start,
            endDateTime: end
        };

        try {
            setLoading(true);
            await api.post("/events/create-event", payload);
            // refresh parent lists if provided
            if (typeof refreshProfiles === "function") await refreshProfiles();
            // clear form
            setStartDate("");
            setStartTime("");
            setEndDate("");
            setEndTime("");
            // keep selectedProfiles as-is (or clear if you prefer)
        } catch (err) {
            console.error(err);
            setError("Failed to create event. Try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="create-event-container">
            <h2 className="event-creation-title">Create Event</h2>

            <form className="event-form" onSubmit={handleCreate}>

                <div className="form-row">
                    <label className="field-label">Profiles</label>
                    <ProfileSelector
                        currentProfile={selectedProfiles}
                        setCurrentProfile={(newSelection) => {
                            setSelectedProfiles(newSelection);
                            if (typeof setCurrentProfile === "function") setCurrentProfile(newSelection);
                        }}
                    />
                </div>

                <div className="form-row">
                    <label className="field-label">Timezone</label>
                    <div className="tz-select-wrapper">
                        <select
                            className="tz-select"
                            value={timeZone}
                            onChange={(e) => setTimeZone(e.target.value)}
                        >
                            {timezones.map(tz => (
                                <option key={tz.value} value={tz.value}>{tz.value}</option>
                            ))}
                        </select>
                    </div>
                </div>

                <div className="form-row">
                    <label className="field-label">Start Date &amp; Time</label>
                    <div className="datetime-input">
                        <input
                            id="select-start-date"
                            type="date"
                            value={startDate}
                            onChange={(e) => setStartDate(e.target.value)}
                            className="date-input"
                        />
                        <input
                            type="time"
                            value={startTime}
                            onChange={(e) => setStartTime(e.target.value)}
                            className="time-input"
                        />
                    </div>
                </div>

                <div className="form-row">
                    <label className="field-label">End Date &amp; Time</label>
                    <div className="datetime-input">
                        <input
                            id="select-end-date"
                            type="date"
                            value={endDate}
                            onChange={(e) => setEndDate(e.target.value)}
                            className="date-input"
                        />
                        <input
                            type="time"
                            value={endTime}
                            onChange={(e) => setEndTime(e.target.value)}
                            className="time-input"
                        />
                    </div>
                </div>

                {error && <div className="form-error">{error}</div>}

                <button type="submit" className="create-event-button" disabled={loading}>
                    {loading ? "Creating..." : "+ Create Event"}
                </button>
            </form>
        </div>
    );
};

export default CreateEvent;
