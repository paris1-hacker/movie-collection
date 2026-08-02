# 🎬 Movie Collection API

A simple RESTful API built with **Node.js** and **Express.js** for storing and retrieving a collection of favorite movies. The API stores data in an in-memory array, so no database is required.

---

## 📌 Features

- View all movies
- Add a new movie
- JSON request and response format
- In-memory data storage (no database)

---

## 🛠️ Technologies Used

- Node.js
- Express.js
- Nodemon (Development)

---

## 📁 Project Structure

```
movie-collection-api/
│
├── controllers/
│   └── movieController.js
│
├── data/
│   └── movies.js
│
├── routes/
│   └── movieRoutes.js
│
├── app.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

---

## 🚀 Installation

### 1. Clone the repository

```bash
git clone https://github.com/your-username/movie-collection-api.git
```

### 2. Navigate into the project

```bash
cd movie-collection-api
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Or run normally:

```bash
npm start
```

---

## 🌐 Base URL

```
http://localhost:3000
```

---

# API Endpoints

## 1. Home Route

### GET /

Returns a welcome message.

### Response

```text
Welcome to the Movie Collection API
```

---

## 2. Get All Movies

### GET /movies

Returns all movies stored in the array.

### Example Response

```json
[
  {
    "title": "Black Panther",
    "genre": "Action",
    "year": 2018
  }
]
```

---

## 3. Add a Movie

### POST /movies

### Request Body

```json
{
  "title": "Black Panther",
  "genre": "Action",
  "year": 2018
}
```

### Successful Response

```json
{
  "message": "Movie added successfully",
  "movie": {
    "title": "Black Panther",
    "genre": "Action",
    "year": 2018
  }
}
```

### Validation Error

```json
{
  "message": "Title, genre and year are required."
}
```

---

# 🧪 Testing with Postman

## POST /movies

1. Open Postman.
2. Select **POST**.
3. Enter the URL:

```
http://localhost:3000/movies
```

4. Go to **Body → raw → JSON**.
5. Enter:

```json
{
  "title": "Black Panther",
  "genre": "Action",
  "year": 2018
}
```

6. Click **Send**.

### Screenshot

![POST Endpoint](docs/post.png)

---

## GET /movies

1. Select **GET**.
2. Enter:

```
http://localhost:3000/movies
```

3. Click **Send**.

Expected response:

```json
[
  {
    "title": "Black Panther",
    "genre": "Action",
    "year": 2018
  }
]
```

### Screenshot
![GET Endpoint](docs/get.png)

# 📋 Example Workflow

1. Start the server.

```bash
npm run dev
```

2. Send a **POST** request to add a movie.

3. Send a **GET** request to retrieve all movies.

4. Verify that the newly added movie appears in the response.

---

 [THIS PROJECT IS DONE AND IMPLEMENTED BY ] 
## 👤 Group Leader
**Ofem Patrick**
Backend Engineer | Node.js | Express.js / Django | Python 


## 👤 Group Member
**Ayade Divine Ayade**
Software Engineer | Node.js | Express.js
24/CSC/050

## 👤 Group Member
**Abi Douyila**
Software Engineer | Node.js | Express.js
24/CSC/004

## 👤 Group Member
**Aja Chiwendu Gloria**
Software Engineer | Node.js | Express.js
24/CSC/014

## 👤 Group Member
**Oduma Albert Joseph**
Software Engineer | Node.js | Express.js
24/CSC/226

## 👤 Group Member
**Christiana Inyang Efiong**
Software Engineer | Node.js | Express.js
24/CSC/100


## 👤 Group Member
**Oto-Obong Joseph Tom**
Software Engineer | Node.js | Express.js
24/CSC/275


