# 📝 Full-Stack Notes App (Multi-Page Application)

A complete **Notes Application** built with **Node.js, Express, MongoDB**, and **Vanilla HTML, CSS, and JavaScript**.  
This app allows users to **create, edit, delete, and view notes** — each stored securely in MongoDB and rendered on multiple pages using client-side JavaScript.

---

### 🔗 **See the original EJS version**
_This project is an evolution from my earlier Server-Side Rendered (SSR) Notes App built with EJS templates. You can find the EJS version [here](https://github.com/shahidx05/Notes-App-SSR) to see my progression as a developer._

---

## 🚀 Features

### Backend (API)
- ✅ RESTful API for all CRUD operations  
- ✅ MongoDB data persistence  
- ✅ Modular Express routes and controllers  
- ✅ Error handling and async operations  

### Frontend (Multi-Page Application)
- 🧠 Create, edit, and delete notes  
- 🗒️ View full note content with creation date  
- ✂️ Smart preview (truncated text in list view)  
- ⚡ Smooth navigation between pages  
- 🎨 Responsive and modern design  

---

## 🛠️ Tech Stack

### Backend
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js)
![Express](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb)

### Frontend
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript)
![HTML](https://img.shields.io/badge/HTML-E34F26?style=for-the-badge&logo=html5)
![CSS](https://img.shields.io/badge/CSS-1572B6?style=for-the-badge&logo=css3)

---

## 📸 Preview  

### 🏠 Home Page  
![Notes Home](/frontend/images/1.png)  

### 📄 Single Note  
![Notes Detail](/frontend/images/2.png)  

### ➕ Add/Edit Note  
![Add Note](/frontend/images/3.png)  

---

## 📂 Installation & Setup

This is a full-stack project with a separate backend and frontend.
```
/Notes-App-CSR/
├── /backend/
│ ├── server.js
│ ├── routes/
│ ├── models/
│ ├── controllers/
│ └── .env
└── /frontend/
├── index.html
├── create.html
├── edit.html
├── add.html
├── js/
├── css/
└── images/
```

### **Backend Setup**

1.  **Clone the Repository**
    ```bash
    git clone https://github.com/shahidx05/Notes-App-CSR
    ```
2.  **Navigate to the Backend Directory**
    ```bash
    cd Notes-App-CSR/backend
    ```
3.  **Install Dependencies**
    ```bash
    npm install
    ```
4.  **Set Up Environment Variables**
    Create a `.env` file in the `/backend` folder and add your variables:
    ```
    MONGO_URI=your_mongodb_connection_string
    PORT=5000
    ```
5.  **Run the Server**
    ```bash
    npm start
    ```
    The API will now be running on `http://localhost:5000`.

---
### **Frontend Setup**

The frontend needs the backend server to be running to fetch and manage tasks.

1.  **Navigate to the Frontend Directory**
    ```bash
    cd ../frontend 
    ``` 
    (This command assumes you are in the `/backend` directory)

2.  **Open in Browser**
    Open the `index.html` file in your web browser. For the best experience, use a live server extension (like **Live Server** in VS Code).

    ```
    Your Notes App is ready to use!
    ```

# 👨‍💻 Author

**Shahid Khan**

🚀 Learning in public | #WebDev #BuildInPublic

🔗 [LinkedIn](https://www.linkedin.com/in/shahidx05) • [X (Twitter)](https://twitter.com/shahidx_05)
