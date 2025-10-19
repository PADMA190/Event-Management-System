import mongoose from "mongoose";

const EventSchema = new mongoose.Schema({
    profiles: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Profile',
        }
    ],
    timeZone: {
        type: String,
        required: true,
    },
    startDateTime: {
        type: Date,
        required: true
    },
    endDateTime: {
        type: Date,
        required: true
    },
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Profile',
        default: mongoose.Schema.Types.ObjectId
    },
    lastUpdatedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    }
},
    { timestamps: true }
);

EventSchema.index({ profiles: 1, startDateTime: 1 })
const Event = mongoose.model('Event', EventSchema);
export default Event;
