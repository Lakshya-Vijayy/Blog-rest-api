# Blog REST API – CRUD Operations

### A RESTful API for managing blog posts, built with Node.js, Express.js, and MongoDB.

## 🚀 Overview

Blog REST API is a backend application that allows users to create, read, update, and delete blog posts using RESTful API endpoints.

It is built using Node.js and Express.js, with MongoDB as the database and Mongoose for database operations.

The API includes input validation, error handling, middleware, and proper HTTP status codes. It is deployed publicly using Render and MongoDB Atlas.

## ✨ Features

- **Create Posts:** Add new blog posts.
- **Get All Posts:** Retrieve all available blog posts.
- **Get Single Post:** Retrieve a specific post using its ID.
- **Update Posts:** Update existing posts, including partial updates.
- **Delete Posts:** Remove blog posts.
- **Input Validation:** Validate required fields and incoming data.
- **Error Handling:** Centralized error handling middleware.
- **MongoDB Integration:** Store blog posts in MongoDB.
- **RESTful Architecture:** Organized API endpoints and HTTP methods.
- **Public Deployment:** Hosted on Render with MongoDB Atlas.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | Backend framework |
| MongoDB | NoSQL database |
| Mongoose | MongoDB object modeling |
| Express Validator | Input validation |
| Morgan | HTTP request logging |
| CORS | Cross-Origin Resource Sharing |
| Dotenv | Environment variable management |
| Nodemon | Development server |

## 📁 Project Structure

```text
blog-api/
│
├── config/
│   └── db.js
│
├── controllers/
│   └── postController.js
│
├── middleware/
│   ├── errorHandler.js
│   ├── notFound.js
│   ├── validateObjectId.js
│   ├── validatePost.js
│   └── validateUpdatePost.js
│
├── models/
│   └── Post.js
│
├── routes/
│   └── postRoutes.js
│
├── .env
├── .env.example
├── .gitignore
├── app.js
├── server.js
├── package.json
├── package-lock.json
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Lakshya-Vijayy/Blog-rest-api.git
```

### 2. Navigate to the Project Directory

```bash
cd Blog-rest-api
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory.

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/blogDB
```

For MongoDB Atlas, use your Atlas connection string:

```env
PORT=5000
MONGO_URI=mongodb+srv://USERNAME:PASSWORD@YOUR_CLUSTER.mongodb.net/blogDB?retryWrites=true&w=majority
```

**Important:** Replace the placeholders with your own credentials. Never upload your `.env` file or database credentials to GitHub.

### 5. Run the Application

For development:

```bash
npm run dev
```

For production:

```bash
npm start
```

The local server runs at:

```text
http://localhost:5000
```

## 🌐 API Endpoints

### Base URL

```text
https://YOUR-RENDER-URL.onrender.com
```

Replace this with your actual Render deployment URL.

### 1. Create a Blog Post

- **Method:** POST
- **Endpoint:** `/posts`
- **Description:** Creates a new blog post.

Request Body:

```json
{
  "title": "Introduction to Node.js",
  "content": "Node.js is a JavaScript runtime.",
  "author": "Lakshya",
  "category": "Technology"
}
```

Expected Status Code: `201 Created`

### 2. Get All Blog Posts

- **Method:** GET
- **Endpoint:** `/posts`
- **Description:** Retrieves all blog posts.

Expected Status Code: `200 OK`

### 3. Get a Single Blog Post

- **Method:** GET
- **Endpoint:** `/posts/:id`
- **Description:** Retrieves a specific blog post using its MongoDB ID.

Example:

```text
/posts/65f123456789abcdef123456
```

Expected Status Code: `200 OK`

### 4. Update a Blog Post

- **Method:** PUT
- **Endpoint:** `/posts/:id`
- **Description:** Updates an existing blog post. Supports partial updates.

Request Body:

```json
{
  "title": "Updated Node.js Guide"
}
```

Expected Status Code: `200 OK`

### 5. Delete a Blog Post

- **Method:** DELETE
- **Endpoint:** `/posts/:id`
- **Description:** Deletes a blog post using its ID.

Expected Status Code: `200 OK`

## 🗄️ Database Model

Each blog post contains the following fields:

| Field | Type | Description |
|---|---|---|
| title | String | Title of the blog post |
| content | String | Main content |
| author | String | Name of the author |
| category | String | Blog category |
| createdAt | Date | Post creation date |

MongoDB automatically creates the database and collection when the first document is inserted.

## 🛡️ Validation and Error Handling

The API includes:

- Required field validation.
- Input validation using Express Validator.
- MongoDB ObjectId validation.
- Handling of empty update requests.
- Handling of invalid request data.
- Handling of non-existent blog posts.
- Handling of undefined API routes.
- Centralized error handling middleware.

## 📊 HTTP Status Codes

| Status Code | Description |
|---|---|
| 200 | OK – Request successful |
| 201 | Created – Resource created |
| 400 | Bad Request – Invalid input |
| 404 | Not Found – Resource or route not found |
| 500 | Internal Server Error |

## 🚀 Deployment

The application is publicly deployed using:

- **Backend Hosting:** Render
- **Database Hosting:** MongoDB Atlas
- **Source Code:** GitHub

### Live API

Add your deployed Render URL here:

`https://YOUR-RENDER-URL.onrender.com`

## 🧪 API Testing

The API was tested using Postman.

The following operations were verified:

- Creating blog posts.
- Retrieving all blog posts.
- Retrieving individual blog posts.
- Updating complete and partial post data.
- Deleting blog posts.
- Handling invalid input.
- Handling invalid MongoDB IDs.
- Handling non-existent posts.
- Handling undefined routes.

## 🔮 Future Improvements

- User authentication and authorization.
- JWT-based authentication.
- User-specific blog posts.
- Pagination and search functionality.
- Image uploads.
- Comments and likes.
- API documentation using Swagger.

## 👨‍💻 Author

**Lakshya Vijay**

B.Tech – Computer Science and Engineering

Gurukula Kangri Vishwavidyalaya

### GitHub

[github.com/Lakshya-Vijayy](https://github.com/Lakshya-Vijayy)

---

⭐ If you find this project useful, consider giving it a star on GitHub!

**Built with Node.js, Express.js, and MongoDB.**