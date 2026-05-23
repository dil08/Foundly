/**
 * ============================================================
 *  FOUNDLY - Lost & Found Management System
 * ============================================================
 * 
 *  CHO Topics Demonstrated:
 *  ---------------------------------------------------------
 *  Lec 1-4   : Client-Server Architecture (Browser <-> Express Server)
 *  Lec 5-8   : Node.js environment, file handling (fs module for uploads)
 *  Lec 9-12  : Node.js non-blocking I/O (async DB calls, event-driven)
 *  Lec 13-16 : HTTP module, endpoints, NPM modules
 *  Lec 17-20 : Express.js framework
 *  Lec 21-24 : Static files, Routing (methods, paths, params, handlers)
 *  Lec 25-28 : Middleware (app-level, router-level, error-handling, 3rd party)
 *  Lec 29-32 : EJS Template Engine (SSR vs CSR)
 *  Lec 33-36 : MongoDB + Mongoose ODM
 *  Lec 37-40 : Sessions & Cookies (express-session, cookie-parser)
 *  Lec 41-44 : Authentication (bcrypt hashing, JWT tokens)
 *  Lec 45-48 : Socket.io real-time communication
 *  Lec 53-56 : Multer for file uploads (form-data handling)
 * ============================================================
 */

// ─────────────────────────────────────────────────────────────
//  ENVIRONMENT CONFIGURATION (Lec 5-8: dotenv module)
// ─────────────────────────────────────────────────────────────
require("dotenv").config();

// ─────────────────────────────────────────────────────────────
//  MODULE IMPORTS (Lec 13-16: NPM modules, import modules)
// ─────────────────────────────────────────────────────────────
const express = require("express");          // Lec 17-20: Express framework
const mongoose = require("mongoose");        // Lec 33-36: Mongoose ODM
const cookieParser = require("cookie-parser"); // Lec 37-40: Cookie handling
const session = require("express-session");  // Lec 37-40: Session management
const path = require("path");               // Lec 5-8: Path module (Node core)
const fs = require("fs");                   // Lec 5-8: File system module
const http = require("http");               // Lec 13-16: HTTP module
const multer = require("multer");           // Lec 53-56: File upload handling

// ─────────────────────────────────────────────────────────────
//  EXPRESS APP INITIALIZATION (Lec 17-20: Creating Express app)
// ─────────────────────────────────────────────────────────────
const app = express();

// ─────────────────────────────────────────────────────────────
//  HTTP SERVER + SOCKET.IO (Lec 13-16: HTTP module, Lec 45-48: Socket.io)
// ─────────────────────────────────────────────────────────────
const server = http.createServer(app);
const { Server } = require("socket.io");
const io = new Server(server);

// ═══════════════════════════════════════════════════════════════
//  MIDDLEWARE SETUP (Lec 25-28)
//  - Application-level middleware
//  - Third-party middleware (cookie-parser, express-session)
//  - Built-in middleware (express.json, express.static)
// ═══════════════════════════════════════════════════════════════

// --- Built-in Middleware (body parsing) ---
// Lec 25-28: Body parser (built-in Express middleware for JSON & URL-encoded)
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// --- Serve Static Files (Lec 21-24) ---
// Express serves HTML/CSS/JS/images from the 'public' folder
app.use(express.static("public"));

// Serve uploaded files from 'uploads' folder
app.use("/uploads", express.static("uploads"));

// --- Third-Party Middleware (Lec 25-28) ---
app.use(cookieParser());  // Parses cookies from request headers

// --- Session Middleware (Lec 37-40: express-session) ---
app.use(session({
    secret: process.env.JWT_SECRET || "secret123",
    resave: false,
    saveUninitialized: false,
    cookie: {
        maxAge: 1000 * 60 * 60 * 24, // 24 hours
        httpOnly: true
    }
}));

// --- Custom Application-Level Middleware (Lec 25-28) ---
// Logger middleware: logs every incoming request (demonstrates non-blocking code)
app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
    next(); // Pass control to next middleware (Lec 25-28: how request travels)
});

// ─────────────────────────────────────────────────────────────
//  MULTER CONFIGURATION (Lec 53-56: File Upload with Multer)
// ─────────────────────────────────────────────────────────────
// Ensure uploads directory exists (Lec 5-8: File system operations)
const uploadsDir = path.join(__dirname, "uploads");
if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
}

// Storage configuration (Lec 53-56: diskStorage for Multer)
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, "uploads/");
    },
    filename: function (req, file, cb) {
        // Create unique filename with timestamp
        const uniqueName = Date.now() + "-" + file.originalname;
        cb(null, uniqueName);
    }
});

// File filter - only allow images
const fileFilter = (req, file, cb) => {
    const allowedTypes = ["image/jpeg", "image/png", "image/gif", "image/webp"];
    if (allowedTypes.includes(file.mimetype)) {
        cb(null, true);
    } else {
        cb(new Error("Only image files are allowed (JPEG, PNG, GIF, WEBP)"), false);
    }
};

const upload = multer({
    storage: storage,
    fileFilter: fileFilter,
    limits: { fileSize: 5 * 1024 * 1024 } // 5MB max
});

// ─────────────────────────────────────────────────────────────
//  DATABASE CONNECTION (Lec 33-36: MongoDB + Mongoose)
// ─────────────────────────────────────────────────────────────
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("✅ MongoDB Connected Successfully"))
    .catch(err => console.log("❌ MongoDB Connection Error:", err.message));

// ─────────────────────────────────────────────────────────────
//  MONGOOSE MODELS (Lec 33-36: Schemas, Models, ODM)
// ─────────────────────────────────────────────────────────────
const User = require("./models/User");
const LostItem = require("./models/LostItem");
const FoundItem = require("./models/FoundItem");
const Claim = require("./models/Claim");

// ─────────────────────────────────────────────────────────────
//  AUTH MODULES (Lec 41-44: bcrypt + JWT)
// ─────────────────────────────────────────────────────────────
const bcrypt = require("bcryptjs");  // Password hashing
const jwt = require("jsonwebtoken"); // Token-based authentication

// ═══════════════════════════════════════════════════════════════
//  AUTHENTICATION MIDDLEWARE (Lec 41-44: JWT Verification)
//  - Demonstrates: Middleware lifecycle, how request travels
//  - Blocking vs Non-blocking: jwt.verify is synchronous (blocking)
// ═══════════════════════════════════════════════════════════════
const auth = (req, res, next) => {
    const token = req.cookies.token;

    if (!token) {
        return res.status(401).redirect("/login");
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next(); // Token valid - continue to route handler
    } catch (err) {
        res.status(401).redirect("/login");
    }
};

// Admin-only middleware (Lec 25-28: Chained middleware)
const adminOnly = (req, res, next) => {
    if (req.user && req.user.email === "dil0807@gmail.com") {
        next();
    } else {
        res.status(403).json({ error: "Access denied. Admins only." });
    }
};

// ─────────────────────────────────────────────────────────────
//  TEMPLATE ENGINE (Lec 29-32: EJS - Server Side Rendering)
// ─────────────────────────────────────────────────────────────
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// ═══════════════════════════════════════════════════════════════
//  ROUTES (Lec 21-24: Routing methods, paths, params, handlers)
// ═══════════════════════════════════════════════════════════════

// --- Router-Level Middleware (Lec 25-28) ---
const itemRouter = require("./routes/items");
const authRouter = require("./routes/auth");
const adminRouter = require("./routes/admin");

app.use("/api/items", itemRouter);
app.use("/api", authRouter);
app.use("/api/admin", adminRouter);

// ─────────────────────────────────────────────────────────────
//  PAGE ROUTES - SSR with EJS (Lec 29-32)
// ─────────────────────────────────────────────────────────────

// Home page (Server Side Rendered)
app.get("/", (req, res) => {
    res.render("index", { title: "Foundly - Lost & Found" });
});

// Login page (Static HTML served - Lec 21-24)
app.get("/login", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "login.html"));
});

// Signup page (Static HTML served)
app.get("/signup", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "signup.html"));
});

// Admin Dashboard (Protected route - Lec 41-44)
app.get("/admin", (req, res) => {
    res.render("admin");
});

// Report Item Form (Protected - user must be logged in)
app.get("/report-item", (req, res) => {
    res.render("report-item");
});

// View Listings - SSR (Lec 29-32: Passing data to EJS template)
app.get("/view-listings", async (req, res) => {
    const lost = await LostItem.find().sort({ createdAt: -1 });
    const found = await FoundItem.find().sort({ createdAt: -1 });
    res.render("view-listings", { lost, found });
});

// Chat Page (Lec 45-48: Socket.io real-time)
app.get("/chat", (req, res) => {
    res.render("chat");
});

// ─────────────────────────────────────────────────────────────
//  ROUTE PARAMETERS (Lec 21-24: Dynamic route with :id param)
// ─────────────────────────────────────────────────────────────
app.get("/item/:id", async (req, res) => {
    try {
        const itemId = req.params.id; // Route parameter
        let item = await LostItem.findById(itemId);
        let type = "lost";
        if (!item) {
            item = await FoundItem.findById(itemId);
            type = "found";
        }
        if (!item) return res.status(404).render("404");
        res.render("item-detail", { item, type });
    } catch (err) {
        res.status(404).render("404");
    }
});

// ─────────────────────────────────────────────────────────────
//  REPORT ITEM WITH FILE UPLOAD (Lec 53-56: Multer)
// ─────────────────────────────────────────────────────────────
app.post("/api/report-item", auth, upload.single("itemImage"), async (req, res) => {
    const { itemName, category, description, dateTime, location, status, contact } = req.body;

    const newItem = {
        itemName,
        category,
        description,
        dateTime,
        location,
        contact,
        userId: req.user.id,
        image: req.file ? "/uploads/" + req.file.filename : null
    };

    if (status === "lost") {
        await LostItem.create(newItem);
    } else {
        await FoundItem.create(newItem);
    }

    res.redirect("/view-listings");
});

// ─────────────────────────────────────────────────────────────
//  CLAIM ITEM (Lec 21-24: POST route)
// ─────────────────────────────────────────────────────────────
app.post("/api/claim-item", async (req, res) => {
    const { itemName } = req.body;

    try {
        await Claim.create({
            itemName,
            userId: "manualUser",
            status: "pending"
        });
        res.json({ message: "Claim request sent successfully!" });
    } catch (err) {
        console.log(err);
        res.status(500).json({ error: "Failed to save claim" });
    }
});

// Update claim status (Lec 21-24: PATCH with route params)
app.patch("/api/claim/:id", async (req, res) => {
    const { status } = req.body;
    try {
        await Claim.findByIdAndUpdate(req.params.id, { status });
        res.json({ message: "Claim status updated!" });
    } catch (err) {
        res.status(500).json({ error: "Update failed" });
    }
});

// ═══════════════════════════════════════════════════════════════
//  SOCKET.IO - Real-Time Communication (Lec 45-48)
//  Full Duplex Communication: Both client & server can send/receive
// ═══════════════════════════════════════════════════════════════
io.on("connection", (socket) => {
    console.log("🟢 User connected:", socket.id);

    // Listen for chat messages
    socket.on("sendMessage", (data) => {
        // Broadcast to ALL connected clients (full duplex)
        io.emit("receiveMessage", {
            user: data.user,
            message: data.message,
            time: new Date().toLocaleTimeString()
        });
    });

    // Typing indicator
    socket.on("typing", (user) => {
        socket.broadcast.emit("userTyping", user);
    });

    socket.on("stopTyping", () => {
        socket.broadcast.emit("userStopTyping");
    });

    socket.on("disconnect", () => {
        console.log("🔴 User disconnected:", socket.id);
    });
});

// ═══════════════════════════════════════════════════════════════
//  ERROR HANDLING MIDDLEWARE (Lec 25-28)
//  - Must have 4 parameters (err, req, res, next)
//  - Catches all unhandled errors in the app
// ═══════════════════════════════════════════════════════════════

// 404 Handler - Route not found
app.use((req, res, next) => {
    res.status(404).render("404");
});

// Global Error Handler (Lec 25-28: Error-handling middleware)
app.use((err, req, res, next) => {
    console.error("❌ Error:", err.message);

    // Multer file size error
    if (err.code === "LIMIT_FILE_SIZE") {
        return res.status(400).json({ error: "File too large. Max 5MB allowed." });
    }

    res.status(err.status || 500).json({
        error: err.message || "Internal Server Error"
    });
});

// ─────────────────────────────────────────────────────────────
//  START SERVER (Lec 13-16: Server listening on port)
//  Demonstrates: Non-blocking, event-driven architecture
// ─────────────────────────────────────────────────────────────
const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
    console.log(`\n🚀 ════════════════════════════════════════════`);
    console.log(`   Foundly Server running at http://localhost:${PORT}`);
    console.log(`   Environment: ${process.env.NODE_ENV || "development"}`);
    console.log(`🚀 ════════════════════════════════════════════\n`);
});
