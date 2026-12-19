import axios from "axios";
import { User } from "../models/user.models.js";
import { NOTIFY_URL } from "../constants.js";

// Sends a notification to each user without ever letting a failure crash the
// server. Previously these calls ran inside `forEach(async ...)`, so a failed
// request (notification service down, NOTIFICATION_API unset, user deleted)
// became an unhandled promise rejection and Node exited with status 1.
export const notifyUsers = async (userIds, message, sentiment = "positive") => {
    if (!NOTIFY_URL) {
        console.warn("NOTIFICATION_API is not set, skipping notifications");
        return;
    }
    const results = await Promise.allSettled(
        userIds.map(async (id) => {
            const user = await User.findById(id).select("username email");
            if (!user) return;
            await axios.post(
                `${NOTIFY_URL}/notify_user`,
                {
                    username: user.username,
                    email: user.email,
                    userId: id,
                    message,
                    sentiment,
                },
                { timeout: 5000 }
            );
        })
    );
    results
        .filter((r) => r.status === "rejected")
        .forEach((r) =>
            console.error("Notification failed:", r.reason?.message || r.reason)
        );
};
