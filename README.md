# ਬੋਲ - Punjabi Text-to-Speech (Gurmukhi TTS) Web Application

A minimalist, high-performance browser application designed to convert Punjabi (Gurmukhi) text into natural audio using the Google Cloud Text-to-Speech API.

---

## 🌟 Key Features

1. **100% Client-Side & Secure**:
   - Runs directly in your browser without requiring a backend server.
   - Your Google Cloud API key is saved solely in your local browser `localStorage` and never transmitted to any third-party server.
2. **Punjabi Gurmukhi Optimized**:
   - Clean Punjabi typography rendering with Google Font `Noto Sans Gurmukhi`.
   - Natural Gurmukhi sentence-aware chunking (recognizes Punjabi danda `।`, double danda `॥`, newlines, question marks, and exclamation marks).
3. **Long Text Automatic Chunking**:
   - Long articles or books are split cleanly into **Part 1, Part 2, Part 3...** cards.
   - Each part has its own audio player, scrub timeline, and individual MP3 download button.
   - Includes **"Download Combined MP3"** to merge all parts into a single seamless audio file.
4. **Voice Customization & Speech Tuning**:
   - Complete support for all Google Cloud Punjabi (`pa-IN`) voices:
     - **Neural2**: `pa-IN-Neural2-A`, `pa-IN-Neural2-B`, `pa-IN-Neural2-C`, `pa-IN-Neural2-D`
     - **WaveNet**: `pa-IN-Wavenet-A`, `pa-IN-Wavenet-B`, `pa-IN-Wavenet-C`, `pa-IN-Wavenet-D`
     - **Standard**: `pa-IN-Standard-A`, `pa-IN-Standard-B`, `pa-IN-Standard-C`, `pa-IN-Standard-D`
   - Speaking Speed / Rate slider (0.5x to 2.0x).
   - Voice Pitch adjustment slider (-10.0 to +10.0 semitones).
5. **Cost & Character Counter**:
   - Real-time Gurmukhi character and word counter.
   - Google Cloud TTS estimated token cost and free-tier allowance indicator.

---

## 🚀 How to Run the App

### Method 1: Open Directly in Any Web Browser
Simply double-click `index.html` or drag and drop `index.html` into Chrome, Safari, Edge, or Firefox.

### Method 2: Run with a Lightweight Local Server (Optional)
If you prefer running via a local server:

**Using Python:**
```bash
python3 -m http.server 8000
```
Then open: `http://localhost:8000`

**Using Node.js (npx):**
```bash
npx serve .
```

---

## 🔑 How to Get a Free Google Cloud TTS API Key

1. Go to the [Google Cloud Console](https://console.cloud.google.com/).
2. Create a new project (or select an existing one).
3. In the search bar at the top, type **"Cloud Text-to-Speech API"** and click **Enable**.
4. Navigate to **APIs & Services > Credentials**.
5. Click **Create Credentials** at the top and choose **API key**.
6. Copy your generated API key.
7. Open the app, click **"API Key Settings"** in the top right, paste your key, and click **Save Key**.

> **Note on Free Tier**: Google Cloud Text-to-Speech includes **1,000,000 to 4,000,000 characters completely free** every month!

---

## ⚠️ Common Issues & Troubleshooting

| Issue / Error | Cause & Fix |
| :--- | :--- |
| **"Requests to this API are blocked"** | **Fix:** Open [Google Cloud Library](https://console.cloud.google.com/apis/library/texttospeech.googleapis.com) and click **Enable** on **Cloud Text-to-Speech API**. |
| **"API restrictions blocking key"** | **Fix:** In [Credentials](https://console.cloud.google.com/apis/credentials), click your API Key name. Under **API restrictions**, select *"Don't restrict key"* (or add *"Cloud Text-to-Speech API"*). |
| **"Application / Website restrictions"** | **Fix:** Under **Application restrictions** on your API key, set to *"None"* so direct browser requests are permitted. |

---

## 📁 Project Structure

```
├── index.html     # Semantic HTML5 UI layout and Gurmukhi editor
├── style.css      # Clean, minimalist, responsive CSS design system
├── app.js         # Gurmukhi sentence chunker, Google TTS REST client, Audio Player
└── README.md      # User documentation & setup guide
```
