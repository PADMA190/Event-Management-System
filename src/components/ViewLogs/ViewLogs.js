import React, { useEffect, useState } from "react";
import api from "../../api/api";
import { formatToLocalTime } from "../../utils/time";
import "./ViewLogsStyles.css";

const ViewLogs = ({ event, onClose }) => {
    const [logs, setLogs] = useState([]);

    const fetchLogs = async () => {
        try {
            const { data } = await api.get(`/events/event-logs/${event._id}`);
            setLogs(data);
        } catch (err) {
            console.error("Error fetching logs:", err);
        }
    };

    useEffect(() => { fetchLogs(); }, []);

    return (
        <div className="modal-overlay">
            <div className="modal-content logs-modal">
                <h3>Event Logs</h3>
                {logs.length === 0 ? (
                    <p className="no-history">No update history yet</p>
                ) : (
                    logs.map((log) => (
                        <div key={log._id} className="log-card">
                            <div className="log-time">
                                {formatToLocalTime(log.updatedAt, event.timeZone, "MMM DD, YYYY [at] hh:mm A")}
                            </div>
                            {log.changes.map((c, i) => (
                                <div key={i} className="log-change">
                                    <strong>{c.field.replace(/([A-Z])/g, " $1")} changed:</strong>
                                    <div>From <span className="old">{String(c.oldValue)}</span> → <span className="new">{String(c.newValue)}</span></div>
                                </div>
                            ))}
                        </div>
                    ))
                )}
                <div className="modal-actions">
                    <button className="close-btn" onClick={onClose}>Close</button>
                </div>
            </div>
        </div>
    );
};

export default ViewLogs;
