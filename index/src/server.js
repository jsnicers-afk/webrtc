import express from "express";
import { WebSocketServer } from "ws";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// 🌐 Порт для Render
const PORT = process.env.PORT || 3000;

// ✅ Простий endpoint для перевірки
app.get("/", (req, res) => {
  res.send("✅ Shataza WebSocket Server працює!");
});

// 🚀 Запуск HTTP сервера
const server = app.listen(PORT, () => {
  console.log(`✅ Сервер запущено на порту ${PORT}`);
});

// 🔌 Ініціалізація WebSocket сервера
const wss = new WebSocketServer({ server });

wss.on("connection", (ws, req) => {
  console.log("🔗 Нове WS підключення");

  ws.on("message", (msg) => {
    console.log("📨 Повідомлення:", msg.toString());

    // Відправляємо повідомлення всім клієнтам
    wss.clients.forEach((client) => {
      if (client.readyState === ws.OPEN) {
        client.send(msg.toString());
      }
    });
  });

  ws.on("close", () => console.log("❌ Клієнт відключився"));
});
