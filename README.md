# Blog API - Express Sequelize TP

## Description

REST API built with Express.js, MySQL and Sequelize.

## Technologies

* Node.js
* Express.js
* MySQL
* Sequelize
* dotenv
* cors

## Installation

Clone the project:

```bash
git clone <repository-url>
cd blog-api-sequelize
```

Install dependencies:

```bash
npm install
```

Create `.env` file:

```env
PORT=3000
DB_HOST=localhost
DB_PORT=3306
DB_NAME=blog_api
DB_USER=root
DB_PASSWORD=
```

Run project:

```bash
npm run dev
```

## API Routes

### Get all posts

GET `/posts`

### Get post by id

GET `/posts/:id`

### Create post

POST `/posts`

### Update post

PUT `/posts/:id`

### Delete post

DELETE `/posts/:id`
