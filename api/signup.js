import mongoose from "mongoose";

// MongoDB schema
const UserSchema = new mongoose.Schema({
  email: { type: String, unique: true, required: true },
  createdAt: { type: Date, default: Date.now }
});

const User = mongoose.models.User || mongoose.model("User", UserSchema);

// Connect function
async function connectDB() {
  if (mongoose.connection.readyState >= 1) return;
  return mongoose.connect(process.env.MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
  });
}

export default async function handler(req, res) {
  if (req.method === "POST") {
    try {
      await connectDB();

      const { email } = JSON.parse(req.body);
      if (!email) return res.status(400).json({ error: "Email required" });

      const user = await User.create({ email });
      return res.status(201).json({ message: "User created", user });
    } catch (err) {
      return res.status(500).json({ error: err.message });
    }
  } else {
    res.setHeader("Allow", ["POST"]);
    return res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
