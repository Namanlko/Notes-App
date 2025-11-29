# 🌿 **Simple Notes Taking Application**

A clean, modern, and minimalist **Notes App** built with Node.js and Express.
Designed for simplicity, fast performance, and an elegant user experience.



## ✨ **Features**

* 📝 Full CRUD operations (Create, Read, Update, Delete)
* 📱 Fully responsive UI (mobile, tablet, desktop)
* 🎨 Aesthetic, modern interface with smooth animations
* 💾 JSON-based storage (lightweight — no DB required)
* ⚡ Fast interactions & real-time visual feedback
* 🔔 Instant notifications for actions
* 🔤 Character-limit validation
* 🔐 CORS enabled for cross-origin communication



## 🧰 **Tech Stack**

### **Backend:**

* **Node.js** (v14+)
* **Express.js**
* **JSON File Database**
* **CORS Enabled**

### **Frontend:**

* **HTML5** (semantic structure)
* **CSS3** (Flexbox + Grid)
* **Vanilla JavaScript (ES6+)**
* **SVG Icons for UI clarity**

---

## 📂 **Project Structure:**

```
notes-app/
├── backend/
│   ├── package.json
│   ├── server.js          # Express API and core logic
│   └── notes.json         # Auto-created JSON database
├── frontend/
│   ├── index.html         # UI layout
│   ├── style.css          # Aesthetic responsive design
│   └── script.js          # API calls + UI logic
└── README.md
```

## 📦 **Install Prerequisites:**

### Ubuntu/Debian

```bash
sudo apt update && sudo apt upgrade -y
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs
node --version
npm --version
```

### CentOS/RHEL

```bash
curl -fsSL https://rpm.nodesource.com/setup_18.x | sudo bash -
sudo yum install -y nodejs
node --version
npm --version
```

### Windows

1. Download Node.js from the official website
2. Install (use LTS)
3. Verify:

```cmd
node --version
npm --version
```

### macOS

```bash
brew install node
node --version
npm --version
```


## 🚀 **Application Setup:**

### 1️⃣ Clone or Download

```bash
git clone <repository-url>
cd notes-app
```

### 2️⃣ Install Backend Dependencies

```bash
cd backend
npm install
```

### 3️⃣ (Optional) Environment Variables

```bash
echo "PORT=3000" > .env
echo "NODE_ENV=production" >> .env
```

### 4️⃣ Fix Permissions

```bash
chmod 755 backend/server.js
chmod 664 backend/notes.json || true
```


## 🧪 **Run the Application:**

### Development

```bash
cd backend
npm run dev
```

### Production

```bash
cd backend
npm start
```

### Using PM2 (Recommended)

```bash
npm install -g pm2
pm2 start server.js --name "notes-app"
pm2 startup
pm2 save
pm2 logs notes-app
```



## 🌐 **Access Application:**

* Local: **[http://localhost:3000](http://localhost:3000)**
* Remote server: **[http://your-ip:3000](http://your-ip:3000)**


## 🛠 **Configuration Guide:**

### Change Port

**Via Environment Variable:**

```bash
export PORT=8080
```

**Via `.env`:**

```bash
PORT=8080
```

**Directly in server.js:**

```js
const PORT = process.env.PORT || 3000;
```
