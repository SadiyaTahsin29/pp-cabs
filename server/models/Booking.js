import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    place: { type: String, required: true },
    date: { type: String, required: true },
    people: { type: Number, required: true },
    transport: { type: String, required: true } // 🔥 ADD THIS
  },
  { timestamps: true }
);

export default mongoose.model("Booking", bookingSchema);