import mongoose from "mongoose";

const ProfilesSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

ProfilesSchema.index({ name: 1 });

const Profile = mongoose.model('Profile', ProfilesSchema);
export default Profile;