# Student Portfolio

A full-stack student portfolio application built with Node.js, Express.js, MongoDB, and vanilla front-web technologies (HTML, CSS, JS).

## Prerequisites
- Node.js installed
- MongoDB installed and running locally on port 27017 (`mongodb://127.0.0.1:27017`)

## How to Run

1. **Install dependencies:**
   Open your terminal in the project directory and run:
   ```bash
   npm install
   ```

2. **Start the application:**
   ```bash
   node server.js
   ```

3. **Access the web app:**
   Open your browser and navigate to `http://localhost:3000`.

---

## How to Access the Database via Terminal

You can interact with your local MongoDB database (`PortfolioDB`) directly from your terminal using the MongoDB shell.

1. **Open the MongoDB shell:**
   Depending on your MongoDB version, use either `mongosh` or `mongo`.
   ```bash
   mongosh
   ```

2. **Select the database:**
   Once inside the shell, switch to the `PortfolioDB` database:
   ```bash
   test> use PortfolioDB
   ```

3. **View the saved projects:**
   To retrieve and see all projects saved from your webpage, query the `projects` collection:
   ```bash
   PortfolioDB> db.projects.find()
   ```

4. **Exit the shell:**
   ```bash
   PortfolioDB> exit
   ```
