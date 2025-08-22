import express from "express";
import cors from "cors";
import axios from "axios";

const app = express();
app.use(express.json());
app.use(cors());

const TOKEN = process.env.TELEGRAM_BOT_TOKEN; // التوكن نخليه متغير بيئة (مو بالكود)
const SECRET = process.env.SECRET_KEY; // مفتاح حماية إضافي

// فحص السيرفر
app.get("/health", (req, res) => res.send("OK"));

// تحقق من المفتاح قبل الإرسال
app.use((req, res, next) => {
  if (SECRET && req.headers["x-api-key"] !== SECRET) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  next();
});

// إرسال رسالة
app.post("/send", async (req, res) => {
  try {
    const { chat_id, text } = req.body;
    if (!chat_id || !text) return res.status(400).json({ error: "Missing chat_id or text" });
    const resp = await axios.post(`https://api.telegram.org/bot${TOKEN}/sendMessage`, {
      chat_id,
      text
    });
    res.json(resp.data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Server running on port", PORT));