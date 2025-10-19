import React, { useEffect, useRef, useState } from "react";
import api from "../../api/api";
import './ProfileSelectorStyles.css';

const ProfileSelector = ({ currentProfile = [], setCurrentProfile }) => {
    const [profiles, setProfiles] = useState([]);
    const [filteredProfiles, setFilteredProfiles] = useState([]);
    const [newProfileName, setNewProfileName] = useState("");
    const [searchTerm, setSearchTerm] = useState("");
    const [open, setOpen] = useState(false);
    const ref = useRef();

    const fetchProfiles = async () => {
        const { data } = await api.get("/profiles/get-profiles");
        setProfiles(data);
        setFilteredProfiles(data);
    };

    const addProfile = async () => {
        if (!newProfileName.trim()) return;
        await api.post("/profiles/create-profile", { name: newProfileName });
        setNewProfileName("");
        await fetchProfiles();
    };

    useEffect(() => {
        fetchProfiles();
    }, []);

    useEffect(() => {
        const checkIfClickedOutside = e => {
            if (open && ref.current && !ref.current.contains(e.target)) {
                setOpen(false);
            }
        };
        document.addEventListener("mousedown", checkIfClickedOutside);
        return () => {
            document.removeEventListener("mousedown", checkIfClickedOutside);
        };
    }, [open]);

    useEffect(() => {
        const filtered = profiles.filter(profile =>
            profile.name.toLowerCase().includes(searchTerm.toLowerCase())
        );
        setFilteredProfiles(filtered);
    }, [searchTerm, profiles]);

    const toggleProfileSelection = (profile) => {
        const isSelected = currentProfile.some(p => p._id === profile._id);
        if (isSelected) {
            setCurrentProfile(currentProfile.filter(p => p._id !== profile._id));
        } else {
            setCurrentProfile([...currentProfile, profile]);
        }
    };

    return (
        <div className="profile-selector" ref={ref}>
            <div className="selector-field" onClick={() => setOpen(!open)}>
                {currentProfile?.length > 0
                    ? currentProfile.map(p => p.name).join(", ")
                    : "Select profiles"}
                <span className="chevron">▾</span>
            </div>

            {open && (
                <div className="dropdown-menu">
                    {/* Search input */}
                    <input
                        type="text"
                        placeholder="Search profiles..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="search-input"
                    />

                    <div className="profiles-list">
                        {filteredProfiles.length > 0 ? (
                            filteredProfiles.map((profile) => {
                                const isSelected = currentProfile.some(p => p._id === profile._id);
                                return (
                                    <div
                                        key={profile._id}
                                        className={`profile-item ${isSelected ? "selected" : ""}`}
                                        onClick={() => toggleProfileSelection(profile)}
                                    >
                                        {profile.name} {isSelected && "✔"}
                                    </div>
                                )
                            })
                        ) : (
                            <div className="no-profiles">No profiles found</div>
                        )}
                    </div>

                    <div className="add-profile-section">
                        <input
                            type="text"
                            placeholder="New profile name"
                            value={newProfileName}
                            onChange={(e) => setNewProfileName(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter') addProfile();
                            }}
                        />
                        <button onClick={addProfile}>Add</button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ProfileSelector;
