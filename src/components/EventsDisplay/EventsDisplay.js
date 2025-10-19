import React, { useState, useEffect } from "react";
import api from "../../api/api";
import { timezones } from "../../utils/timezones";
import EventCard from "../EventCard/EventCard";
import EditEvent from "../EditEvent/EditEvent";
import ViewLogs from "../ViewLogs/ViewLogs";
import './EventsDisplayStyles.css';

const EventsDisplay = ({ currentProfile }) => {
    const [events, setEvents] = useState([]);
    const [timeZone, setTimeZone] = useState(timezones[1].value);
    const [selectedEvent, setSelectedEvent] = useState(null);
    const [isEditOpen, setIsEditOpen] = useState(false);
    const [isLogsOpen, setIsLogsOpen] = useState(false);

    const fetchEvents = async () => {
        try {
            let query = `?timeZone=${timeZone}`;
            if (currentProfile && currentProfile._id) {
                query += `&profileId=${currentProfile._id}`;
            }

            const { data } = await api.get(`/events/get-events${query}`);
            setEvents(data);
        } catch (error) {
            console.error("Error fetching events:", error);
            setEvents([]);
        }
    };


    useEffect(() => {
        fetchEvents();
    }, [currentProfile, timeZone]);

    const handleEdit = (event) => {
        setSelectedEvent(event);
        setIsEditOpen(true);
    };

    const handleViewLogs = (event) => {
        setSelectedEvent(event);
        setIsLogsOpen(true);
    };

    const closeModal = () => {
        setIsEditOpen(false);
        setIsLogsOpen(false);
        setSelectedEvent(null);
    };

    return (
        <div className="events-display-container">
            <h2 className="events-display-title">Events</h2>
            <div className="events-list">
                <h4>View in Timezone</h4>
                <select
                    className="tz-select"
                    value={timeZone}
                    onChange={(e) => setTimeZone(e.target.value)}
                >
                    {timezones.map(tz => (
                        <option key={tz.value} value={tz.value}>{tz.value}</option>
                    ))}
                </select>
                {events.length === 0 ? (
                    <p>No events found</p>
                ) : (
                    events.map(event => (
                        <EventCard
                            key={event._id}
                            event={event}
                            timeZone={timeZone}
                            onEdit={() => handleEdit(event)}
                            onViewLogs={() => handleViewLogs(event)}
                        />
                    ))
                )}
            </div>
            {isEditOpen && selectedEvent && (
                <EditEvent event={selectedEvent} onClose={closeModal} refreshEvents={fetchEvents} />
            )}
            {isLogsOpen && selectedEvent && (
                <ViewLogs event={selectedEvent} onClose={closeModal} />
            )}
        </div>
    )
}

export default EventsDisplay;