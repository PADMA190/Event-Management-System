import mongoose, { mongo } from "mongoose";
import Event from "../models/Event.js";
import EventLog from "../models/EventLog.js";
import { localToUTC } from "../services/timezoneService.js";

//event creation
export const createEvent = async (req, res) => {
    console.log("creating the event with data:", req.body);
    const { profiles = [], timeZone, startDateTime, endDateTime, createdBy } = req.body;

    try {
        const formattedStartDateTime = localToUTC(startDateTime, timeZone);
        const formattedEndDateTime = localToUTC(endDateTime, timeZone);
        if (formattedEndDateTime < formattedStartDateTime) {
            return res.status(400).json({ message: "End date time must be after start date time" });
        }

        const newEvent = new Event({ profiles, timeZone, startDateTime: formattedStartDateTime, endDateTime: formattedEndDateTime, createdBy: createdBy || null });
        await newEvent.save();
        res.status(200).json(newEvent);

    } catch (error) {
        console.error("Error while creating event:", error);
        res.status(500).json({ message: "Error while creating event" })
    }
};

//list events
export const listEvents = async (req, res) => {
    try {
        const { profileId, timeZone } = req.query;
        const filter = {};
        if (profileId) {
            filter.profiles = new mongoose.Types.ObjectId(profileId);
        }
        if (timeZone) {
            filter.timeZone = timeZone;
        }
        const events = await Event.find(filter)
            .sort({ startDateTime: 1 })
            .populate("profiles", "name");
        res.status(200).json(events);
    } catch (error) {
        console.error("Error while fetching events:", error);
        res.status(500).json({ message: "Error while fetching events" })
    }
};

//get event by id
export const getEventByUser = async (req, res) => {
    try {
        const { eventId } = req.params;
        const event = await Event.findById(eventId).populate("profiles", "name");
        if (!event) {
            return res.status(404).json({ error: "Event not found" });
        }
        res.status(200).json(event);
    } catch (error) {
        console.error("Error while fetching event by id:", error);
        res.status(500).json({ message: "Error while fetching event by id" });
    }
};


//compute diff between old and new event data
function computeDiff(oldData, newData) {
    const diffs = {};
    for (const key in newData) {
        if (JSON.stringify(oldData[key]) !== JSON.stringify(newData[key])) {
            diffs[key] = {
                oldValue: oldData[key],
                newValue: newData[key]
            };
        }
    }
    const diffArray = Object.keys(diffs).map(field => ({
        field,
        oldValue: diffs[field].oldValue,
        newValue: diffs[field].newValue
    }));
    return diffArray;
}

//update event
export const updateEvent = async (req, res) => {
    try {
        const { eventId } = req.params;
        const oldEvent = await Event.findById(eventId);
        if (!oldEvent) {
            return res.status(404).json({ error: "Event not found" });
        }

        const { profiles, timeZone, startDateTime, endDateTime, lastUpdatedBy } = req.body;

        const newEventData = oldEvent.toObject();

        if (profiles) {
            newEventData.profiles = profiles;
        }
        if (timeZone) {
            newEventData.timeZone = timeZone;
        }
        if (startDateTime) {
            newEventData.startDateTime = localToUTC(startDateTime, timeZone || oldEvent.timeZone);
        }
        if (endDateTime) {
            newEventData.endDateTime = localToUTC(endDateTime, timeZone || oldEvent.timeZone);
        }
        if (new Date(newEventData.endDateTime) < new Date(newEventData.startDateTime)) {
            return res.status(400).json({ message: "End date time must be after start date time" });
        }

        const diff = computeDiff(oldEvent.toObject(), newEventData);

        await Event.findByIdAndUpdate(eventId, { ...newEventData, lastUpdatedBy }, { new: true });

        const eventLog = new EventLog({
            eventId,
            changes: diff,
            updatedBy: lastUpdatedBy || null
        });
        await eventLog.save();
        res.status(200).json({ message: "Event updated successfully" });
    } catch (error) {
        console.error("Error while updating event:", error);
        res.status(500).json({ message: "Error while updating event" });
    }
};

//get event logs
export const getEventLogs = async (req, res) => {
    try {
        const { eventId } = req.params;
        const eventLogs = await EventLog.find({ eventId })
            .sort({ updatedAt: -1 })
            .populate("updatedBy", "name");
        res.status(200).json(eventLogs);
    } catch (error) {
        console.error("Error while fetching event logs:", error);
        res.status(500).json({ message: "Error while fetching event logs" });
    }
};