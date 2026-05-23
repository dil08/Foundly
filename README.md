# 🔍 FOUNDLY - Lost & Found Management System

## 📌 Complete Project Documentation + Viva Preparation Guide

---

# 📖 TABLE OF CONTENTS

1. [Project Overview](#-project-overview)
2. [How to Run (Windows)](#-how-to-run-on-windows)
3. [What Was Done Earlier (Original)](#-what-was-done-earlier-original-project)
4. [What We Changed & Enhanced Today](#-what-we-changed--enhanced-today)
5. [Complete CHO Topic Mapping](#-complete-cho-topic-mapping)
6. [Project Architecture & Flow](#-project-architecture--flow)
7. [VIVA Questions & Answers (Hinglish)](#-viva-questions--answers-hinglish)

---

# 🎯 Project Overview

**Foundly** ek full-stack web application hai jo campus ke students aur staff ko help karti hai lost items report karne, track karne, aur recover karne mein.

**Tech Stack:**
- **Backend:** Node.js + Express.js
- **Database:** MongoDB + Mongoose ODM
- **Template Engine:** EJS (Server Side Rendering)
- **Authentication:** JWT + Bcrypt.js
- **Real-Time:** Socket.io (Full Duplex Communication)
- **File Upload:** Multer (multipart/form-data)
- **Session:** express-session + cookie-parser
- **Frontend:** Bootstrap 5, Font Awesome, Custom CSS

---

# 🖥️ How to Run on Windows

### Prerequisites Install Karo:

```
1. Node.js → https://nodejs.org (LTS version download karo)
2. MongoDB → https://www.mongodb.com/try/download/community
   (Install as Service check karo, auto-start hoga)
```

### Steps:

```bash
# Step 1: Project folder mein jao
cd C:\Users\YourName\Downloads\Foundly

# Step 2: Dependencies install karo
npm install

# Step 3: MongoDB service check karo (Services mein jaake "MongoDB Server" start karo)

# Step 4: Server start karo
npm start

# Step 5: Browser mein open karo
http://localhost:3000
```

### Agar Error Aaye:

| Error | Solution |
|-------|----------|
| MongoDB connection failed | Services.msc → MongoDB Server → Start |
| Port 3000 in use | `netstat -ano \| findstr :3000` → `taskkill /PID <id> /F` |
| Module not found | `npm install` dobara run karo |

---

# 📦 What Was Done Earlier (Original Project)

### Original Structure Thi:

```
Foundly/
├── server.js          ← Sab kuch ek hi file mein tha
├── models/            ← Basic schemas (image field nahi tha)
├── views/             ← Basic EJS pages (4 pages)
├── public/            ← Static files (login.html, signup.html, style.css)
└── .env               ← Environment variables
```

### Original Features:
- ✅ Basic Express server setup
- ✅ MongoDB connection with Mongoose
- ✅ User signup/login (Bcrypt + JWT)
- ✅ Cookie-parser & express-session
- ✅ EJS template engine
- ✅ Report lost/found items (without image)
- ✅ View listings with basic matching
- ✅ Admin panel (basic)
- ✅ Socket.io setup (backend only, no chat UI)
- ✅ Static file serving
- ✅ Basic dark theme CSS

### Kya MISSING Tha:
- ❌ Router-level middleware (sab server.js mein tha)
- ❌ Error handling middleware
- ❌ Multer file upload
- ❌ Chat page UI (Socket.io ka frontend nahi tha)
- ❌ 404 error page
- ❌ Item detail page with route params
- ❌ Proper code comments showing CHO topics
- ❌ Admin stats API
- ❌ Logout route (session destroy)
- ❌ Responsive modern UI

---

# ✨ What We Changed & Enhanced Today

### 1. **Router-Level Middleware Added (Lec 25-28)**
```
NEW: routes/auth.js    → Login, Signup, Logout routes
NEW: routes/items.js   → Items CRUD with router middleware
NEW: routes/admin.js   → Admin APIs with stats endpoint
```

**Pehle:** Sab routes `server.js` mein the (messy code)
**Ab:** Modular routing with `express.Router()` — clean, organized

---

### 2. **Multer File Upload (Lec 53-56)**
```
NEW: uploads/ folder created
NEW: Multer configuration in server.js
CHANGED: Report form now has enctype="multipart/form-data"
CHANGED: Models mein 'image' field added
```

**Pehle:** File upload ka input tha but backend mein handle nahi hota tha
**Ab:** Properly configured Multer with:
- diskStorage (custom filename with timestamp)
- fileFilter (only images allowed)
- Size limit (5MB max)

---

### 3. **Socket.io Chat UI (Lec 45-48)**
```
NEW: views/chat.ejs — Full real-time chat page
```

**Pehle:** Socket.io sirf backend mein tha, koi chat page nahi tha
**Ab:** Complete chat room with:
- Real-time message sending/receiving
- Typing indicator
- Connection status (green/red)
- XSS prevention
- Message timestamps

---

### 4. **Error Handling Middleware (Lec 25-28)**
```
NEW: 404 handler middleware in server.js
NEW: Global error handler (4 params: err, req, res, next)
NEW: views/404.ejs — Beautiful error page
```

---

### 5. **Route Parameters & Item Detail (Lec 21-24)**
```
NEW: GET /item/:id — Dynamic route with params
NEW: views/item-detail.ejs — Single item view
```

---

### 6. **Enhanced Admin Dashboard**
```
NEW: /api/admin/stats endpoint
CHANGED: Admin shows Lost/Found/Users/Claims counts
CHANGED: Better UI with 4 stat cards
```

---

### 7. **Complete UI Overhaul**
```
CHANGED: style.css — Complete rewrite (premium dark theme)
CHANGED: All pages — Enhanced with animations, gradients, glow effects
CHANGED: Responsive design for all screen sizes
NEW: Tech stack section on homepage
NEW: Better navbar with dropdown menu
NEW: Smooth animations (fadeInUp, float, slideIn)
```

---

### 8. **Code Comments & Documentation**
```
CHANGED: server.js — Every section has CHO lecture reference
CHANGED: All models — JSDoc comments with topic mapping
CHANGED: All routes — Explained what each demonstrates
NEW: README.md — Complete documentation
```

---

# 📚 Complete CHO Topic Mapping

## Lecture 1-4: Client-Server Architecture

**Kahan Use Hua:**
- Browser (Client) request bhejta hai → Express (Server) handle karta hai → Response return karta hai
- `server.listen(3000)` — Server port 3000 pe listen karta hai

**Flow:**
```
Browser → HTTP Request → Express Server → Process → Response → Browser
                                ↕
                            MongoDB
```

---

## Lecture 5-8: Node.js Setup, File Handling, File Dependency

**Kahan Use Hua:**
- `require()` — Module import system (CommonJS)
- `fs.existsSync()` + `fs.mkdirSync()` — Uploads folder create
- `path.join(__dirname, "uploads")` — File path handling
- `package.json` — Dependency management

**Files:** `server.js` (top section)

---

## Lecture 9-12: Node.js Advantages (Non-Blocking, Event-Driven)

**Kahan Use Hua:**
- `async/await` — Non-blocking database calls
- `mongoose.connect().then()` — Asynchronous DB connection
- Socket.io events — Event-driven architecture
- Single-threaded event loop — Handles multiple users simultaneously

**Example:**
```javascript
// Non-blocking: Ye line execute hone ke baad next line immediately run hogi
const users = await User.find(); // DB call async hai
```

---

## Lecture 13-16: HTTP Module, Endpoints, NPM, Modules

**Kahan Use Hua:**
- `const http = require("http")` — HTTP module for Socket.io server
- `http.createServer(app)` — Raw HTTP server create
- Multiple API endpoints (GET, POST, PATCH, DELETE)
- `npm install` — Package management

**Endpoints Created:**
- `GET /` — Home page
- `POST /api/login` — Login endpoint
- `GET /api/items` — Fetch items
- `PATCH /api/claim/:id` — Update claim

---

## Lecture 17-20: Express.js Framework

**Kahan Use Hua:**
- `const express = require("express")` — Framework import
- `const app = express()` — App creation
- `app.get()`, `app.post()`, `app.patch()`, `app.delete()` — Route methods
- `app.use()` — Middleware registration
- `app.set("view engine", "ejs")` — Configuration

---

## Lecture 21-24: Static Files, Routing, Route Parameters

**Kahan Use Hua:**

**Static Files:**
```javascript
app.use(express.static("public"));     // CSS, HTML, images serve
app.use("/uploads", express.static("uploads")); // Uploaded files serve
```

**Routing Methods:**
```javascript
app.get("/")           // GET method
app.post("/api/login") // POST method
app.patch("/api/claim/:id") // PATCH method
router.delete("/:id")  // DELETE method
```

**Route Parameters:**
```javascript
app.get("/item/:id", async (req, res) => {
    const itemId = req.params.id;  // :id se value extract
    const item = await LostItem.findById(itemId);
});
```

**Response Methods:**
```javascript
res.render("index")          // EJS render
res.json({ data })           // JSON response
res.redirect("/login")       // Redirect
res.sendFile(path)           // Static file send
res.status(404).render("404") // Status code + render
```

---

## Lecture 25-28: Middleware (IMPORTANT!)

**Types of Middleware Used:**

### 1. Application-Level Middleware
```javascript
// Runs for EVERY request
app.use(express.json());        // Parse JSON body
app.use(express.urlencoded());  // Parse form data
app.use(cookieParser());        // Parse cookies

// Custom Logger Middleware
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next(); // MUST call next() to pass control
});
```

### 2. Router-Level Middleware
```javascript
const router = express.Router();
router.use((req, res, next) => {
    console.log("Items router accessed");
    next();
});
app.use("/api/items", router); // Mount router
```

### 3. Error-Handling Middleware (4 parameters!)
```javascript
app.use((err, req, res, next) => {
    // Must have 4 params: err, req, res, next
    console.error(err.message);
    res.status(500).json({ error: err.message });
});
```

### 4. Third-Party Middleware
```javascript
app.use(cookieParser());    // cookie-parser
app.use(session({...}));    // express-session
app.use(express.json());    // body-parser (built-in)
```

### 5. Built-in Middleware
```javascript
app.use(express.static("public")); // Serve static files
app.use(express.json());           // JSON parser
app.use(express.urlencoded());     // URL-encoded parser
```

**Middleware Flow (How Request Travels):**
```
Request → Logger → cookieParser → session → Route Handler → Response
                                                    ↓ (if error)
                                          Error Handler Middleware
```

---

## Lecture 29-32: EJS Template Engine (SSR vs CSR)

**Kahan Use Hua:**
```javascript
app.set("view engine", "ejs");  // EJS configure
res.render("index", { title: "Foundly" }); // Data pass to template
```

**EJS Syntax:**
```html
<%= variable %>      <!-- Output value (escaped) -->
<%- htmlContent %>   <!-- Output raw HTML -->
<% if (condition) { %> <!-- Logic -->
<% } %>
<% items.forEach(item => { %>  <!-- Loops -->
    <p><%= item.name %></p>
<% }) %>
```

**SSR vs CSR:**
| SSR (Server Side Rendering) | CSR (Client Side Rendering) |
|---|---|
| Server pe HTML generate hota hai | Browser mein JavaScript se DOM update hota hai |
| EJS pages (index.ejs, view-listings.ejs) | Fetch API + DOM manipulation (admin.ejs ka JS) |
| SEO friendly | Fast after initial load |
| Har request pe full page render | Single page, partial updates |

---

## Lecture 33-36: MongoDB + Mongoose ODM

**Kahan Use Hua:**

**Connection:**
```javascript
mongoose.connect(process.env.MONGO_URI)
```

**Schema Definition:**
```javascript
const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, unique: true },
    password: String
}, { timestamps: true }); // Auto createdAt, updatedAt
```

**CRUD Operations:**
```javascript
// Create
await User.create({ name, email, password });

// Read
await LostItem.find();                    // All documents
await LostItem.findById(id);             // By ID
await User.findOne({ email });           // By field
await User.countDocuments();             // Count

// Update
await Claim.findByIdAndUpdate(id, { status });

// Delete
await LostItem.findByIdAndDelete(id);
```

**SQL vs NoSQL:**
| SQL (MySQL, PostgreSQL) | NoSQL (MongoDB) |
|---|---|
| Tables & Rows | Collections & Documents |
| Fixed Schema | Flexible Schema |
| JOIN operations | Embedded documents |
| SQL queries | Mongoose methods |

---

## Lecture 37-40: Sessions & Cookies

**Kahan Use Hua:**

**Cookie-Parser:**
```javascript
app.use(cookieParser());

// Set cookie
res.cookie("token", jwtToken, { httpOnly: true, maxAge: 86400000 });

// Read cookie
const token = req.cookies.token;

// Clear cookie
res.clearCookie("token");
```

**Express-Session:**
```javascript
app.use(session({
    secret: "secret123",
    resave: false,
    saveUninitialized: false,
    cookie: { maxAge: 86400000, httpOnly: true }
}));

// Store in session
req.session.user = { id: user._id, name: user.name };

// Destroy session (logout)
req.session.destroy();
```

**Cookie vs Session:**
| Cookie | Session |
|---|---|
| Client side store hota hai | Server side store hota hai |
| Browser mein dikhta hai | Server memory/DB mein |
| Size limit ~4KB | No practical limit |
| Less secure (editable) | More secure |
| `res.cookie()` | `req.session` |

---

## Lecture 41-44: Authentication (Bcrypt + JWT)

**Kahan Use Hua:**

**Bcrypt (Password Hashing):**
```javascript
// Signup: Hash password
const hashed = await bcrypt.hash(password, 10); // 10 = salt rounds

// Login: Compare password
const match = await bcrypt.compare(inputPassword, user.password);
```

**JWT (JSON Web Token):**
```javascript
// Generate token (after login)
const token = jwt.sign(
    { id: user._id, email: user.email },  // Payload
    process.env.JWT_SECRET,                // Secret key
    { expiresIn: "24h" }                   // Options
);

// Verify token (auth middleware)
const decoded = jwt.verify(token, process.env.JWT_SECRET);
req.user = decoded; // { id, email }
```

**JWT Structure:**
```
Header.Payload.Signature
eyJhbGciOiJIUzI1NiJ9.eyJpZCI6IjEyMyJ9.signature
```

**Auth Middleware Flow:**
```
Request → Check Cookie for Token → Verify JWT → Decoded User → next()
                                    ↓ (if invalid)
                              401 Unauthorized → Redirect to /login
```

---

## Lecture 45-48: Socket.io (Full Duplex Communication)

**Kahan Use Hua:** `views/chat.ejs` + `server.js`

**Server Side:**
```javascript
const io = new Server(server);

io.on("connection", (socket) => {
    // Jab user connect kare
    socket.on("sendMessage", (data) => {
        io.emit("receiveMessage", data); // Broadcast to ALL
    });
    socket.on("typing", (user) => {
        socket.broadcast.emit("userTyping", user); // All EXCEPT sender
    });
});
```

**Client Side:**
```javascript
const socket = io(); // Connect to server

// Send message
socket.emit("sendMessage", { user: "John", message: "Hello" });

// Receive message
socket.on("receiveMessage", (data) => {
    // Display message in chat
});
```

**HTTP vs WebSocket:**
| HTTP | WebSocket (Socket.io) |
|---|---|
| Request-Response (half duplex) | Full duplex (both way simultaneous) |
| Client initiates always | Both can initiate |
| Connection close after response | Persistent connection |
| Polling needed for updates | Instant push |

---

## Lecture 53-56: Multer (File Upload)

**Kahan Use Hua:**

**Configuration:**
```javascript
const multer = require("multer");

const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, "uploads/"),
    filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname)
});

const upload = multer({
    storage: storage,
    fileFilter: (req, file, cb) => {
        // Only allow images
        if (file.mimetype.startsWith("image/")) cb(null, true);
        else cb(new Error("Only images allowed"), false);
    },
    limits: { fileSize: 5 * 1024 * 1024 } // 5MB
});
```

**Route mein use:**
```javascript
app.post("/api/report-item", auth, upload.single("itemImage"), handler);
//                            ↑          ↑                        ↑
//                     Auth middleware  Multer middleware    Route handler
```

**Form mein (IMPORTANT):**
```html
<form action="/api/report-item" method="POST" enctype="multipart/form-data">
    <input type="file" name="itemImage">
</form>
```

> ⚠️ `enctype="multipart/form-data"` MUST hai! Bina iske Multer file read nahi kar payega.

**Access uploaded file:**
```javascript
req.file.filename    // "1716500000000-photo.jpg"
req.file.path        // "uploads/1716500000000-photo.jpg"
req.file.mimetype    // "image/jpeg"
req.file.size        // bytes
```

---

# 🏗️ Project Architecture & Flow

```
┌──────────────────────────────────────────────────────────────┐
│                        BROWSER (Client)                        │
│  ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐          │
│  │  HTML   │ │   CSS   │ │   JS    │ │ Socket  │          │
│  └────┬────┘ └─────────┘ └────┬────┘ └────┬────┘          │
└───────┼────────────────────────┼───────────┼─────────────────┘
        │ HTTP Request           │ Fetch API │ WebSocket
        ▼                        ▼           ▼
┌──────────────────────────────────────────────────────────────┐
│                     EXPRESS SERVER (Node.js)                   │
│                                                               │
│  ┌─── Middleware Chain ───────────────────────────────────┐  │
│  │ Logger → cookieParser → session → bodyParser → routes  │  │
│  └────────────────────────────────────────────────────────┘  │
│                                                               │
│  ┌─── Routes ──────────┐  ┌─── Socket.io ──────────────┐   │
│  │ /api/auth (auth.js) │  │ Real-time events            │   │
│  │ /api/items (items.js)│  │ sendMessage/receiveMessage  │   │
│  │ /api/admin (admin.js)│  └────────────────────────────┘   │
│  └─────────────────────┘                                     │
│                                                               │
│  ┌─── Auth Middleware ─┐  ┌─── Multer ─────────────────┐   │
│  │ JWT verify          │  │ File upload to /uploads     │   │
│  │ Cookie check        │  └────────────────────────────┘   │
│  └─────────────────────┘                                     │
└──────────────────────────────┬───────────────────────────────┘
                               │ Mongoose Queries
                               ▼
┌──────────────────────────────────────────────────────────────┐
│                     MONGODB DATABASE                           │
│  ┌────────┐ ┌──────────┐ ┌───────────┐ ┌────────┐          │
│  │ Users  │ │ LostItems│ │FoundItems │ │ Claims │          │
│  └────────┘ └──────────┘ └───────────┘ └────────┘          │
└──────────────────────────────────────────────────────────────┘
```

---

# 🎤 VIVA Questions & Answers (Hinglish)

---

## 🔹 Q1: Ye project kis architecture pe based hai?

**Answer:** Ye project **Client-Server Architecture** pe based hai.
- **Client** = Browser (HTML/CSS/JS)
- **Server** = Node.js + Express.js
- **Database** = MongoDB

Browser HTTP request bhejta hai, Express server process karta hai, MongoDB se data fetch/store karta hai, aur response wapas browser ko bhejta hai.

**Follow-up:** Kya aur koi architecture hota hai?
- **Microservices** — Multiple small services
- **Peer-to-Peer** — No central server
- **MVC** — Model-View-Controller (humne loosely follow kiya hai)

---

## 🔹 Q2: Node.js kya hai? Iske advantages kya hain?

**Answer:** Node.js ek **JavaScript runtime environment** hai jo V8 engine pe run karta hai. Ye server-side pe JavaScript run karne deta hai.

**Advantages:**
1. **Non-blocking I/O** — Async operations, ek request doosri ko block nahi karti
2. **Single-threaded event loop** — Kam memory use, zyada concurrent connections handle
3. **NPM ecosystem** — Lakho packages available
4. **Same language (JS)** — Frontend + Backend same language
5. **Fast execution** — V8 engine bahut fast hai

**Disadvantages:**
- CPU-intensive tasks mein slow (single thread)
- Callback hell (solved with async/await)
- Not suitable for heavy computation

**Alternate:** Python (Django/Flask), Java (Spring), PHP (Laravel), Go

---

## 🔹 Q3: Express.js kya hai? Plain Node.js HTTP module se kya farak hai?

**Answer:** Express.js ek **web framework** hai Node.js ke liye. Ye HTTP module ke upar built hai.

| HTTP Module (Plain) | Express.js |
|---|---|
| Manual routing (`if url === "/login"`) | `app.get("/login")` |
| Manual body parsing | `express.json()` built-in |
| No middleware concept | Full middleware support |
| Verbose code | Clean, minimal code |
| No template engine | `app.set("view engine", "ejs")` |

**Alternate frameworks:** Koa.js, Fastify, Hapi.js, NestJS

---

## 🔹 Q4: Middleware kya hota hai? Kitne types hote hain?

**Answer:** Middleware ek **function** hai jo request aur response ke beech mein execute hota hai. Isko access milta hai `req`, `res`, aur `next` ka.

**5 Types:**
1. **Application-level** → `app.use(fn)` — Har request pe run hota hai
2. **Router-level** → `router.use(fn)` — Specific router ke requests pe
3. **Error-handling** → `(err, req, res, next)` — 4 parameters MUST
4. **Built-in** → `express.static()`, `express.json()`
5. **Third-party** → `cookie-parser`, `express-session`, `multer`

**IMPORTANT: `next()` call karna zaroori hai!** Bina `next()` ke request stuck ho jayega.

**Flow:** Request → Middleware 1 → Middleware 2 → ... → Route Handler → Response

---

## 🔹 Q5: `next()` kya karta hai? Agar na call karein toh?

**Answer:** `next()` control ko **next middleware/route handler** ko pass karta hai.

Agar `next()` nahi call kiya:
- Request **hang** ho jayega
- Client ko response nahi milega
- Eventually timeout error aayega

```javascript
app.use((req, res, next) => {
    console.log("Logged");
    next(); // ← Ye hatao toh request stuck ho jayega
});
```

---

## 🔹 Q6: Blocking vs Non-Blocking code explain karo.

**Answer:**

**Blocking (Synchronous):**
```javascript
const data = fs.readFileSync("file.txt"); // Ye line tak sab ruka rahega
console.log(data); // Tab ye chalega
```

**Non-Blocking (Asynchronous):**
```javascript
fs.readFile("file.txt", (err, data) => {
    console.log(data); // Jab file read ho jayegi tab chalega
});
console.log("Ye pehle print hoga!"); // Ye immediately chalega
```

**Project mein:**
- `await User.findOne()` — Non-blocking DB call (async/await syntax)
- `jwt.verify()` — Blocking (synchronous)

---

## 🔹 Q7: EJS kya hai? SSR vs CSR explain karo.

**Answer:** EJS (Embedded JavaScript) ek **template engine** hai. Server pe HTML generate karta hai with dynamic data.

**SSR (Server Side Rendering):**
- Server HTML banata hai → Browser ko bhejta hai
- Example: `res.render("index", { title: "Foundly" })`
- Pro: SEO friendly, fast first load
- Con: Har page change pe server hit

**CSR (Client Side Rendering):**
- Browser ko JS bhejte hain → JS DOM update karta hai
- Example: `fetch('/api/items')` → JavaScript se table create
- Pro: Fast navigation, less server load
- Con: SEO issues, slow initial load

**Humara project HYBRID hai:**
- Home page = SSR (EJS render)
- Admin dashboard data = CSR (Fetch API se load)

---

## 🔹 Q8: MongoDB kya hai? SQL vs NoSQL?

**Answer:** MongoDB ek **NoSQL document database** hai. Data JSON-like documents (BSON) mein store hota hai.

| SQL (MySQL/PostgreSQL) | NoSQL (MongoDB) |
|---|---|
| Tables, Rows, Columns | Collections, Documents, Fields |
| Fixed schema | Flexible schema |
| JOIN for relations | Embedding/Referencing |
| `SELECT * FROM users` | `User.find()` |
| ACID transactions | Eventually consistent (mostly) |
| Vertical scaling | Horizontal scaling |

**Mongoose ODM kya hai?**
- ODM = Object Document Mapper
- JavaScript objects ko MongoDB documents mein map karta hai
- Schema validation provide karta hai
- Methods deta hai: `.find()`, `.create()`, `.findByIdAndUpdate()`

---

## 🔹 Q9: Session vs Cookie vs JWT explain karo.

**Answer:**

| | Cookie | Session | JWT |
|---|---|---|---|
| **Store** | Browser | Server | Browser (cookie/localStorage) |
| **Size** | ~4KB | Unlimited | ~1KB |
| **Security** | Less (editable) | More (server-side) | Good (signed) |
| **Scalability** | Good | Bad (server memory) | Best (stateless) |
| **Expires** | Set by server | Set by maxAge | In payload |

**Humara project mein teeno use hue:**
1. **Cookie** → JWT token store karne ke liye (`res.cookie("token", jwt)`)
2. **Session** → User data server-side (`req.session.user = {...}`)
3. **JWT** → Stateless authentication token

**JWT Flow:**
```
Login → Server creates JWT → Sends in Cookie → Browser stores
Next Request → Cookie sent automatically → Server verifies JWT → Access granted
```

---

## 🔹 Q10: Bcrypt kya karta hai? Salt kya hota hai?

**Answer:** Bcrypt ek **password hashing algorithm** hai.

- **Hashing** = One-way function (password → hash, but hash → password NAHI)
- **Salt** = Random string jo hash mein mix hoti hai (same password ka different hash)
- **Salt Rounds** = Kitni baar hashing karna hai (10 rounds = secure enough)

```javascript
// Hash: "password123" → "$2a$10$N9qo8uLOickgx2ZMRZoMyeIj..."
const hash = await bcrypt.hash("password123", 10);

// Compare: Original se compare (TRUE/FALSE)
const isMatch = await bcrypt.compare("password123", hash); // true
```

**Kya plain text store kar sakte hain?**
- NEVER! Agar database hack ho gaya toh sab passwords leak ho jayenge.

---

## 🔹 Q11: Socket.io kya hai? HTTP se kya farak hai?

**Answer:** Socket.io ek library hai jo **real-time, bidirectional** communication enable karti hai using WebSockets.

| HTTP | WebSocket (Socket.io) |
|---|---|
| Half-duplex (one at a time) | Full-duplex (both simultaneously) |
| Client always initiates | Either side can send |
| Connection closes after response | Persistent open connection |
| Need polling for real-time | Instant push notifications |
| Stateless | Stateful connection |

**Key Methods:**
```javascript
socket.emit("event", data)      // Send to server/one client
io.emit("event", data)          // Send to ALL clients
socket.broadcast.emit()         // All EXCEPT sender
socket.on("event", callback)    // Listen for event
```

**Use Cases:** Chat, live notifications, gaming, stock prices, collaborative editing

---

## 🔹 Q12: Multer kya hai? File upload kaise kaam karta hai?

**Answer:** Multer ek **middleware** hai jo `multipart/form-data` handle karta hai (file uploads).

**Flow:**
```
Form (enctype="multipart/form-data")
    → Browser sends file as binary stream
    → Multer middleware intercepts
    → Saves to disk (diskStorage) or memory (memoryStorage)
    → File info available in req.file
    → Route handler processes
```

**MUST have in form:**
```html
<form enctype="multipart/form-data" method="POST">
```

**Without `enctype`:** Multer ko file milegi hi nahi!

**Storage Options:**
1. `diskStorage` — Save to server filesystem (humne ye use kiya)
2. `memoryStorage` — Keep in memory as Buffer (for cloud upload like S3/Cloudinary)

**Alternate:** Busboy, Formidable, express-fileupload

---

## 🔹 Q13: `require()` vs `import` kya farak hai?

**Answer:**

| `require()` (CommonJS) | `import` (ES Modules) |
|---|---|
| `const x = require("x")` | `import x from "x"` |
| Synchronous loading | Can be async |
| `module.exports = x` | `export default x` |
| Node.js default | Need `"type": "module"` in package.json |
| Runtime loading | Compile-time (tree-shaking possible) |

Humne **CommonJS** use kiya hai (`"type": "commonjs"` in package.json).

---

## 🔹 Q14: Environment Variables (.env) kyu use karte hain?

**Answer:** Sensitive information (passwords, API keys, secrets) ko code mein hardcode nahi karte. `.env` file mein rakhte hain.

**Reasons:**
1. **Security** — Code share karein toh secrets expose na hon
2. **Flexibility** — Different environments (dev/production) ke liye different values
3. **Best practice** — Industry standard

```javascript
require("dotenv").config(); // .env file load karo
const secret = process.env.JWT_SECRET; // Access variable
```

**`.env` ko `.gitignore` mein daalna chahiye!** (Git pe push mat karo)

---

## 🔹 Q15: Error handling middleware mein 4 parameters kyu zaroori hain?

**Answer:** Express internally check karta hai ki middleware function mein **kitne parameters** hain:
- 3 params `(req, res, next)` → Normal middleware
- 4 params `(err, req, res, next)` → Error-handling middleware

Agar 3 params doge toh Express isko normal middleware samjhega, error handler ki tarah invoke nahi karega.

```javascript
// ✅ Error handler (4 params)
app.use((err, req, res, next) => {
    res.status(500).json({ error: err.message });
});

// ❌ Ye error handler NAHI hai (3 params)
app.use((req, res, next) => {
    // Ye normal middleware hai
});
```

---

## 🔹 Q16: `express.Router()` kyu use karte hain?

**Answer:** Code ko **modular** aur **organized** banane ke liye.

**Without Router (Messy):**
```javascript
// server.js mein 50+ routes — unmanageable!
app.get("/api/items", ...)
app.post("/api/items", ...)
app.get("/api/admin/users", ...)
app.post("/api/login", ...)
```

**With Router (Clean):**
```javascript
// routes/items.js
const router = express.Router();
router.get("/", getAllItems);
router.get("/:id", getOneItem);
module.exports = router;

// server.js
app.use("/api/items", require("./routes/items"));
```

**Benefits:**
- Separation of concerns
- Easy to maintain
- Team mein divide kar sakte hain
- Each router can have its own middleware

---

## 🔹 Q17: CORS kya hota hai? Humne kyu nahi use kiya?

**Answer:** CORS = Cross-Origin Resource Sharing. Jab frontend aur backend **different domains** pe hote hain toh browser block karta hai.

**Humne kyu nahi use kiya:**
- Humara frontend aur backend SAME server pe hai (localhost:3000)
- Same origin hai, toh CORS issue nahi aata

**Agar React frontend alag port pe hota (localhost:5173):**
```javascript
const cors = require("cors");
app.use(cors({ origin: "http://localhost:5173", credentials: true }));
```

---

## 🔹 Q18: `app.use()` vs `app.get()` mein kya farak hai?

**Answer:**

| `app.use()` | `app.get()` |
|---|---|
| ALL HTTP methods (GET, POST, etc.) | Only GET method |
| Middleware register karta hai | Route handler register karta hai |
| Path prefix match karega | Exact path match |
| `app.use("/api", router)` matches `/api/anything` | `app.get("/api")` matches ONLY `/api` |

---

## 🔹 Q19: Project mein security measures kya hain?

**Answer:**
1. **Bcrypt** — Passwords hashed (not plain text)
2. **JWT** — Stateless secure tokens
3. **httpOnly Cookie** — JavaScript access nahi kar sakta (XSS prevention)
4. **Auth Middleware** — Protected routes (unauthorized access block)
5. **File Filter** — Only images allowed (malicious file upload prevention)
6. **Size Limit** — 5MB max (DoS prevention)
7. **Input Validation** — Required fields check
8. **XSS Prevention** — Chat messages escaped before rendering

---

## 🔹 Q20: Agar 1000 users simultaneously connect karein toh kya hoga?

**Answer:** Node.js handle kar lega because:
1. **Single-threaded event loop** — Context switching overhead nahi
2. **Non-blocking I/O** — Database calls block nahi karti
3. **Socket.io** — Persistent connections efficiently manage karta hai

**But limitations:**
- CPU-intensive tasks slow karenge (single thread)
- Memory increase hogi (sessions + socket connections)
- MongoDB connections ki limit hogi

**Solution for scale:**
- Clustering (multiple Node processes)
- Load balancer (Nginx)
- Redis for sessions (instead of memory)
- MongoDB Atlas (cloud, auto-scaling)

---

## 🔹 BONUS: Quick Fire Questions

**Q: `res.send()` vs `res.json()` vs `res.render()`?**
- `res.send()` — Any type of response (string, buffer, object)
- `res.json()` — Specifically JSON (sets Content-Type: application/json)
- `res.render()` — Render EJS template to HTML

**Q: `req.body` vs `req.params` vs `req.query`?**
- `req.body` — POST body data (`{ name: "John" }`)
- `req.params` — URL parameters (`/item/:id` → `req.params.id`)
- `req.query` — Query string (`?page=2` → `req.query.page`)

**Q: HTTP Status Codes?**
- `200` — OK (success)
- `201` — Created
- `301` — Redirect (permanent)
- `400` — Bad Request
- `401` — Unauthorized (not logged in)
- `403` — Forbidden (logged in but no permission)
- `404` — Not Found
- `500` — Internal Server Error

**Q: `findOne()` vs `findById()`?**
- `findOne({ email })` — Any field se search
- `findById(id)` — Specifically `_id` field se search

**Q: `app.listen()` vs `server.listen()`?**
- `app.listen()` — Express internally `http.createServer` karta hai
- `server.listen()` — Humne manually `http.createServer(app)` kiya (Socket.io ke liye zaroori)

---

# 📁 Final Project Structure

```
Foundly/
├── server.js              ← Main entry (Express + Socket.io + Middleware)
├── .env                   ← Environment variables (secrets)
├── package.json           ← Dependencies & scripts
├── README.md              ← This file!
│
├── models/                ← Mongoose Models (Lec 33-36)
│   ├── User.js            ← User schema (name, email, hashed password)
│   ├── LostItem.js        ← Lost item schema (+ image field)
│   ├── FoundItem.js       ← Found item schema (+ image field)
│   └── Claim.js           ← Claim schema (pending/approved/rejected)
│
├── routes/                ← Router-Level Middleware (Lec 25-28)
│   ├── auth.js            ← POST /signup, POST /login, GET /logout
│   ├── items.js           ← GET/POST/DELETE items API
│   └── admin.js           ← GET users, claims, stats
│
├── views/                 ← EJS Templates - SSR (Lec 29-32)
│   ├── index.ejs          ← Home page (hero, features, tech stack)
│   ├── admin.ejs          ← Admin dashboard (stats, users, claims)
│   ├── report-item.ejs    ← Report form (Multer file upload)
│   ├── view-listings.ejs  ← All listings with matching
│   ├── chat.ejs           ← Real-time chat (Socket.io)
│   ├── item-detail.ejs    ← Single item view (/item/:id)
│   └── 404.ejs            ← Error page
│
├── public/                ← Static Files (Lec 21-24)
│   ├── style.css          ← Premium dark theme CSS
│   ├── login.html         ← Login page
│   ├── signup.html        ← Signup page
│   └── photos/            ← Static images
│
└── uploads/               ← Multer uploaded files (Lec 53-56)
```

---

# ✅ Evaluation Checklist

| # | CHO Topic | ✅ Implemented | File |
|---|-----------|---------------|------|
| 1 | Client-Server Architecture | ✅ | Entire project |
| 2 | Node.js, File Handling | ✅ | server.js (fs, path) |
| 3 | Non-blocking, Event-driven | ✅ | All async/await calls |
| 4 | HTTP Module, NPM, Endpoints | ✅ | server.js, package.json |
| 5 | Express.js Framework | ✅ | server.js |
| 6 | Static Files, Routing, Params | ✅ | server.js, routes/ |
| 7 | All 5 Middleware Types | ✅ | server.js, routes/ |
| 8 | EJS Template (SSR vs CSR) | ✅ | views/*.ejs |
| 9 | MongoDB + Mongoose | ✅ | models/, CRUD operations |
| 10 | Sessions & Cookies | ✅ | routes/auth.js |
| 11 | JWT + Bcrypt Auth | ✅ | routes/auth.js, server.js |
| 12 | Socket.io (Full Duplex) | ✅ | views/chat.ejs, server.js |
| 13 | Multer File Upload | ✅ | server.js, report-item.ejs |
| 14 | Error Handling | ✅ | server.js, views/404.ejs |

---

**🎓 Good luck with your evaluation! Ye project sabhi CHO topics cover karta hai with practical implementation.**

---
© 2026 Foundly - Lost & Found Management System | Academic Project
