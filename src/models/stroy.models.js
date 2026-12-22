import mongoose, { Schema } from "mongoose";
import mongooseAggregatePaginate from "mongoose-aggregate-paginate-v2";

// A part someone added to an open story. Only the story's owners can remove it.
const partSchema = new Schema(
    {
        author: {
            type: Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        text: {
            type: String,
            required: true,
            trim: true,
            maxlength: 5000,
        },
    },
    { timestamps: true }
);

const storySchema = new Schema(
    {
        owners: [
            {
                type: Schema.Types.ObjectId,
                ref: "User",
            },
        ],

        title: {
            type: String,
            required: true,
            trim: true,
            unique: true,
        },
        description: {
            type: String,
            required: [true, "Description is requierd"],
        },
        avatar: {
            type: String,
        },
        story: {
            type: String,
            required: true,
        },
        isEditable: {
            type: Boolean,
            required: true,
            default: false,
        },
        genre: {
            type: String,
            required: true,
            trim: true,
        },
        // Open stories take new parts from anyone who is signed in.
        isOpen: {
            type: Boolean,
            default: false,
        },
        parts: [partSchema],
    },
    {
        timestamps: true,
    }
);

storySchema.plugin(mongooseAggregatePaginate);
export const Story = mongoose.model("Story", storySchema);
