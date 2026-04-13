import Booking from "../models/Booking.js";
import sendEmail from "../services/emailService.js";

export const createBooking = async (req, res) => {
  try {
    console.log("📥 Incoming Data:", req.body);

    const { name, email, phone, place, date, people, transport } = req.body;

    // VALIDATION
    if (!name || !email || !phone || !place || !date || !people || !transport) {
      return res.status(400).json({
        success: false,
        message: "All fields are required ❗"
      });
    }

    const peopleCount = Number(people);

    if (isNaN(peopleCount) || peopleCount <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid people count ❗"
      });
    }

    // SAVE
    const booking = await Booking.create({
      name,
      email,
      phone,
      place,
      date,
      people: peopleCount,
      transport
    });

    console.log("✅ Saved to DB");

    // EMAIL
    const msg = `
      <h2>Booking Confirmed 🎉</h2>
      <p>Name: ${name}</p>
      <p>Place: ${place}</p>
      <p>Date: ${date}</p>
      <p>People: ${peopleCount}</p>
    `;

    await sendEmail(email, "Booking Confirmed", msg);

    res.status(201).json({
      success: true,
      message: "Booking successful 🎉",
      booking
    });

  } catch (err) {
    console.error("❌ ERROR:", err);

    res.status(500).json({
      success: false,
      message: "Server Error",
      error: err.message
    });
  }
};