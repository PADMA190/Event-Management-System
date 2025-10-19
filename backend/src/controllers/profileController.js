import Profile from "../models/Profile.js";

export const createProfile = async (req, res) => {
    console.log("POST /create-profile hit");
    console.log(req.body);
    const { name } = req.body;
    try {
        const newProfile = new Profile({ name });
        await newProfile.save();
        res.status(200).json(newProfile);
    }
    catch (error) {
        res.status(500).json({ message: "Error while creating profile" });
    }
};

export const getProfiles = async (req, res) => {
    try {
        const profiles = await Profile.find();
        res.status(200).json(profiles);
    }
    catch (error) {
        console.error("Error while fetching profiles:", error);
        res.status(500).json({ message: "Error while fetching profiles" });
    }
};