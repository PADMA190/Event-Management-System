import mongoose from 'mongoose';

const EventLogSchema = new mongoose.Schema({
    eventId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Event',
        required: true
    },
    changes: [
        {
            field: String,
            oldValue: mongoose.Schema.Types.Mixed,
            newValue: mongoose.Schema.Types.Mixed
        }
    ],
    updatedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Profile'
    },
    updatedAt: {
        type: Date,
        default: Date.now
    }
});

EventLogSchema.index({ eventId: 1, updatedAt: -1 })
const EventLog = mongoose.model('EventLog', EventLogSchema);
export default EventLog;