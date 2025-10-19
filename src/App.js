import React, { useState, useEffect } from "react";
import CreateEvent from "./components/CreateEvent/CreateEvent";
import EventsDisplay from "./components/EventsDisplay/EventsDisplay";
import ProfileSelector from "./components/ProfileSelector/ProfileSelector";
import api from "./api/api";
import "./App.css";

const App = () => {
  const [currentProfile, setCurrentProfile] = useState(null);
  const [profiles, setProfiles] = useState([]);

  const fetchProfiles = async () => {
    const { date } = await api.get('/profiles/get-profiles');
    setProfiles(date);
  };

  useEffect(() => {
    fetchProfiles();
  }, []);

  return (
    <div className="main-container">

      <div className="profile-section">
        <div className="titles-section">
          <h1 className="main-title">Event Management</h1>
          <p className="sub-title">Create and manage events across multiple timezones</p>
        </div>
        <div className="profile-creation">
          <ProfileSelector
            currentProfile={currentProfile || []}
            setCurrentProfile={setCurrentProfile}
          />
        </div>
      </div>

      <div className="events-dashboard">
        <div className="left-panel">
          <CreateEvent
            profiles={profiles}
            currentProfile={currentProfile}
            refreshProfiles={fetchProfiles}
          />
        </div>
        <div className="right-panel">
          <EventsDisplay
            currentProfile={currentProfile}
            profiles={profiles}
          />
        </div>
      </div>

    </div>
  )
};

export default App;