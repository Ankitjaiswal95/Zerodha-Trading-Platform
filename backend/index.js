require("dotenv").config();

const dns = require("dns");
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const { HoldingsModel } = require("./model/HoldingsModel");
const { OrdersModel } = require("./model/OrdersModel");
const { PositionsModel } = require("./model/PositionsModel");
const { UserModel, hashPassword, verifyPassword } = require("./model/UserModel");

if (!process.env.RENDER) {
  try {
    dns.setServers(["8.8.8.8", "1.1.1.1"]);
  } catch (err) {
    console.warn("Could not set custom DNS servers, using system default:", err.message);
  }
}

const PORT = process.env.PORT || 3002;
const uri = process.env.MONGO_URL || "mongodb://127.0.0.1:27017/zerodha";

const app = express();

app.use(cors());
app.use(express.json());

let dbConnected = false;
let fallbackOrders = [];

const fallbackHoldings = [
  {
    name: "BHARTIARTL",
    qty: 2,
    avg: 538.05,
    price: 541.15,
    net: "+0.58%",
    day: "+2.99%",
  },
  {
    name: "HDFCBANK",
    qty: 2,
    avg: 1383.4,
    price: 1522.35,
    net: "+10.04%",
    day: "+0.11%",
  },
  {
    name: "HINDUNILVR",
    qty: 1,
    avg: 2335.85,
    price: 2417.4,
    net: "+3.49%",
    day: "+0.21%",
  },
  {
    name: "INFY",
    qty: 1,
    avg: 1350.5,
    price: 1555.45,
    net: "+15.18%",
    day: "-1.60%",
    isLoss: true,
  },
  {
    name: "ITC",
    qty: 5,
    avg: 202.0,
    price: 207.9,
    net: "+2.92%",
    day: "+0.80%",
  },
  {
    name: "RELIANCE",
    qty: 3,
    avg: 2810.0,
    price: 2875.2,
    net: "+2.33%",
    day: "-0.10%",
  },
  {
    name: "TCS",
    qty: 1,
    avg: 3150.0,
    price: 3194.8,
    net: "+1.43%",
    day: "+0.55%",
  },
  {
    name: "SBIN",
    qty: 4,
    avg: 410.0,
    price: 430.2,
    net: "+4.88%",
    day: "+0.75%",
  },
  {
    name: "AXISBANK",
    qty: 5,
    avg: 850.0,
    price: 840.1,
    net: "-1.16%",
    day: "-0.40%",
    isLoss: true,
  },
  {
    name: "TATAMOTORS",
    qty: 6,
    avg: 965.25,
    price: 982.4,
    net: "+1.78%",
    day: "+0.63%",
  },
  {
    name: "MARUTI",
    qty: 1,
    avg: 12250.0,
    price: 11980.5,
    net: "-2.20%",
    day: "-0.35%",
    isLoss: true,
  },
];

app.get("/allHoldings", async (req, res) => {
  try {
    if (dbConnected) {
      const holdings = await HoldingsModel.find();
      if (holdings.length === 0) {
        return res.json(fallbackHoldings);
      }
      return res.json(holdings);
    }

    return res.json(fallbackHoldings);
  } catch (error) {
    console.error("Error fetching holdings:", error);
    res.status(500).json({ error: "Unable to fetch holdings" });
  }
});

app.post("/newOrder", async (req, res) => {
  try {
    if (dbConnected) {
      const newOrder = new OrdersModel(req.body);
      const savedOrder = await newOrder.save();
      return res.status(201).json(savedOrder);
    }

    const savedOrder = { id: fallbackOrders.length + 1, ...req.body, createdAt: new Date() };
    fallbackOrders.push(savedOrder);
    return res.status(201).json(savedOrder);
  } catch (error) {
    console.error("Error saving order:", error);
    res.status(500).json({ error: "Unable to save order" });
  }
});

app.post("/signup", async (req, res) => {
  try {
    const username = String(req.body.username || "").trim();
    const email = String(req.body.email || "").trim().toLowerCase();
    const phone = String(req.body.phone || "").replace(/\D/g, "");
    const password = String(req.body.password || "");

    if (!username || !email || !phone || !password) {
      return res.status(400).json({ error: "All fields are required" });
    }

    if (password.length < 6) {
      return res.status(400).json({ error: "Password must be at least 6 characters long" });
    }

    if (!dbConnected) {
      return res.status(503).json({ error: "Database offline. Signup unavailable." });
    }

    const existingUser = await UserModel.findOne({
      $or: [{ username }, { email }, { phone }],
    });

    if (existingUser) {
      if (existingUser.username === username) {
        return res.status(400).json({ error: "Username is already taken" });
      }
      if (existingUser.email === email) {
        return res.status(400).json({ error: "Email is already registered" });
      }
      if (existingUser.phone === phone) {
        return res.status(400).json({ error: "Phone number is already registered" });
      }
    }

    const { salt, hash } = hashPassword(password);
    const newUser = new UserModel({
      username,
      email,
      phone,
      passwordHash: hash,
      passwordSalt: salt,
    });

    await newUser.save();

    res.status(201).json({
      message: "Signup successful",
      user: {
        id: newUser._id,
        username: newUser.username,
        email: newUser.email,
        phone: newUser.phone,
      },
    });
  } catch (error) {
    console.error("Signup error:", error);
    res.status(500).json({ error: "Internal server error during signup" });
  }
});

// NOTE: development-only seeding endpoint removed. Use `seed.js` with secure env injection to seed the DB.

app.post("/login", async (req, res) => {
  try {
    const identifier = String(req.body.identifier || "").trim();
    const normalizedIdentifier = identifier.toLowerCase();
    const phoneIdentifier = identifier.replace(/\D/g, "");
    const password = String(req.body.password || "");

    if (!identifier || !password) {
      return res.status(400).json({ error: "All fields are required" });
    }

    if (!dbConnected) {
      return res.status(503).json({ error: "Database offline. Login unavailable." });
    }

    const user = await UserModel.findOne({
      $or: [
        { username: identifier },
        { email: normalizedIdentifier },
        { phone: phoneIdentifier || identifier },
      ],
    });

    if (!user) {
      return res.status(400).json({ error: "Invalid username, email, phone, or password" });
    }

    const isMatch = verifyPassword(password, user.passwordSalt, user.passwordHash);
    if (!isMatch) {
      return res.status(400).json({ error: "Invalid username, email, phone, or password" });
    }

    res.status(200).json({
      message: "Login successful",
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        phone: user.phone,
      },
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ error: "Internal server error during login" });
  }
});

app.get("/health", (req, res) => {
  res.json({ status: "ok", dbConnected });
});

app.get("/", (req, res) => {
  res.send("Backend is running");
});

const WebSocket = require("ws");

// Live ticker memory cache
const activeStocks = {
  INFY: { price: 1555.45, base: 1555.45 },
  ONGC: { price: 116.8, base: 116.8 },
  TCS: { price: 3194.8, base: 3194.8 },
  KPITTECH: { price: 266.45, base: 266.45 },
  QUICKHEAL: { price: 308.55, base: 308.55 },
  WIPRO: { price: 577.75, base: 577.75 },
  "M&M": { price: 779.8, base: 779.8 },
  RELIANCE: { price: 2112.4, base: 2112.4 },
  HUL: { price: 512.4, base: 512.4 },
  BHARTIARTL: { price: 541.15, base: 541.15 },
  HDFCBANK: { price: 1522.35, base: 1522.35 },
  HINDUNILVR: { price: 2417.4, base: 2417.4 },
  ITC: { price: 207.9, base: 207.9 },
  SBIN: { price: 430.2, base: 430.2 },
  SGBMAY29: { price: 4719.0, base: 4719.0 },
  TATAPOWER: { price: 124.15, base: 124.15 },
};

function setupWebSocketServer(server) {
  const wss = new WebSocket.Server({ server });

  wss.on("error", (error) => {
    console.error("WebSocket server error:", error);
    if (error.code === "EADDRINUSE") {
      console.warn("WebSocket port is already in use. Retrying on the next port...");
    }
  });

  console.log("WebSocket Market Stream active.");

  // Broadcast ticks to all connected clients every 1 second
  setInterval(() => {
    Object.keys(activeStocks).forEach((symbol) => {
      const stock = activeStocks[symbol];
      // Random walk change between -0.15% and +0.20%
      const changePercent = (Math.random() * 0.35 - 0.15) / 100;
      let newPrice = stock.price * (1 + changePercent);

      // Boundaries to prevent excessive divergence
      if (newPrice < stock.base * 0.75) newPrice = stock.base * 0.75;
      if (newPrice > stock.base * 1.25) newPrice = stock.base * 1.25;

      stock.price = parseFloat(newPrice.toFixed(2));
    });

    const ticks = Object.keys(activeStocks).map((symbol) => {
      const stock = activeStocks[symbol];
      const diff = stock.price - stock.base;
      const percentValue = ((diff / stock.base) * 100).toFixed(2);
      const isDown = diff < 0;

      return {
        name: symbol,
        price: stock.price,
        percent: `${diff >= 0 ? "+" : ""}${percentValue}%`,
        isDown,
        day: `${diff >= 0 ? "+" : ""}${percentValue}%`,
        net: `${diff >= 0 ? "+" : ""}${percentValue}%`,
      };
    });

    const payload = JSON.stringify(ticks);
    wss.clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(payload);
      }
    });
  }, 1000);

  wss.on("connection", (ws) => {
    console.log("Kite Dashboard subscribed to live WebSocket tick feed.");
    
    // Send initial pricing immediately
    const ticks = Object.keys(activeStocks).map((symbol) => {
      const stock = activeStocks[symbol];
      const diff = stock.price - stock.base;
      const percentValue = ((diff / stock.base) * 100).toFixed(2);
      const isDown = diff < 0;

      return {
        name: symbol,
        price: stock.price,
        percent: `${diff >= 0 ? "+" : ""}${percentValue}%`,
        isDown,
        day: `${diff >= 0 ? "+" : ""}${percentValue}%`,
        net: `${diff >= 0 ? "+" : ""}${percentValue}%`,
      };
    });
    ws.send(JSON.stringify(ticks));
  });
}

function startServer(port) {
  const server = app.listen(port);

  server.on("listening", () => {
    console.log(`App started on port ${port}`);
    if (!dbConnected) {
      console.warn("Backend started in fallback mode because MongoDB is unavailable.");
    }
    setupWebSocketServer(server);
  });

  server.on("error", (error) => {
    if (error.code === "EADDRINUSE") {
      console.warn(`Port ${port} is already in use. Trying port ${port + 1}...`);
      startServer(port + 1);
    } else {
      console.error("Server error:", error);
      process.exit(1);
    }
  });
}

mongoose
  .connect(uri)
  .then(() => {
    dbConnected = true;
    console.log("MongoDB connected.");
  })
  .catch((error) => {
    console.error("MongoDB connection failed:", error);
  })
  .finally(() => {
    startServer(PORT);
  });
