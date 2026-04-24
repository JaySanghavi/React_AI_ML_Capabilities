# 🚀 AI Microfrontend Platform

A modern **frontend AI system** built using:

- React + TypeScript + Vite  
- Tailwind CSS  
- Module Federation (Microfrontends)  
- GraphQL API  
- Object Detection using TensorFlow.js (COCO-SSD)  
- OCR using Tesseract.js  

---

# 📌 Features

- Microfrontend architecture (Host + Remotes)  
- Browser-based AI inference (no backend ML required)  
- Object detection (people, objects, etc.)  
- OCR text extraction  
- GraphQL backend for extensibility  
- Tailwind-based UI  

---

# 🏗️ Architecture

Host App (React - Vite)
|
| Module Federation
|

| |
Vision MFE OCR MFE
(Object Detection) (Text Recognition)
| |
TensorFlow.js Tesseract.js
|
Browser (WebGL / CPU)
|
GraphQL API (optional)


---

# 📁 Project Structure


ai-mfe-platform
│
├── host-app
│
├── vision-mfe
│ └── Object Detection (COCO-SSD)
│
├── ocr-mfe
│ └── OCR (Tesseract.js)
│
└── graphql-server


---

# ⚙️ Setup Instructions

## 1. Clone the Repository

```bash
git clone <your-repo-url>
cd ai-mfe-platform

2. Install Dependencies
Host App
cd host-app
npm install

Vision MFE
cd ../vision-mfe
npm install

OCR MFE
cd ../ocr-mfe
npm install

GraphQL Server
cd ../graphql-server
npm install

---

## ▶️ Running the Application

Run each service in a separate terminal.

1. Start GraphQL Server
cd graphql-server
node index.js

Runs on:

http://localhost:4000
2. Start Vision Microfrontend
cd vision-mfe
npm run dev

Runs on:

http://localhost:3001
3. Start OCR Microfrontend
cd ocr-mfe
npm run dev

Runs on:

http://localhost:3002
4. Start Host App
cd host-app
npm run dev

Open:

http://localhost:3000

---

## 🧠 How It Works -

Object Detection
Uses COCO-SSD model via TensorFlow.js
Runs directly in browser using WebGL backend
Outputs bounding boxes, classes, and confidence scores

Example:

[
  {
    "class": "person",
    "score": 0.89
  }
]

---

## OCR (Text Recognition) - 

Uses Tesseract.js
Performs client-side OCR
Supports preprocessing for better accuracy

---

# ⚡ Performance Notes - 

TensorFlow.js requires a backend:
WebGL (recommended)
CPU fallback
OCR accuracy depends heavily on image quality
Models are loaded in browser (no server inference)

---

# 🛠️ Tech Stack

Layer	Technology
Frontend	React + TypeScript
Build Tool	Vite
Styling	Tailwind CSS
Microfrontend	Module Federation
ML (Vision)	TensorFlow.js
ML (OCR)	Tesseract.js
API	GraphQL (Apollo Server)

---

#⚠️ Known Limitations

OCR may produce noisy results on low-quality images
COCO-SSD is not as accurate as modern YOLO models
WebGPU support is limited (fallback to WebGL/CPU)
Large models may increase load time

---

#🚀 Future Improvements

 YOLO ONNX + WebGPU integration
 Real-time webcam detection
 OCR preprocessing pipeline (denoise, threshold)
 Shared state across microfrontends (Redux/Zustand)
 Authentication + GraphQL persistence
 Docker setup

---

#🧪 Example Use Cases

Smart document scanner
AI dashboard
Retail analytics
Manufacturing inspection
Accessibility tools

---

#🧑‍💻 Development Tips

Ensure all MFEs are running before opening host app
Use React.lazy for remote loading
Keep shared dependencies consistent across MFEs
Use browser dev tools for debugging TensorFlow models

---

# 📄 License

No License

---

#🙌 Acknowledgements

TensorFlow.js
Tesseract OCR
Vite ecosystem
Module Federation community

---


# Author

Jay Sanghavi

GitHub: https://github.com/JaySanghavi