
Quiz Application

A full-stack Quiz Application built with **MERN (MongoDB, Express, React, Node.js)**, allowing users to take quizzes, submit answers, and see their scores instantly.




## Features
 
- ✅ Automatic scoring  
- 📊 Fetch and store quiz data using **MongoDB Atlas**  
- 💻 Fully responsive UI built with React  
- 🔗 RESTful API backend with Express.js  
- ⚡ Easy to extend with more quizzes  


## API Reference

#### Get all quiz questions

```http
  GET /api/questions
```

| Parameter | Type     | Description                |
| :-------- | :------- | :------------------------- |
| `none` |  | No parameters required |

#### Submit quiz answers

```http
  POST /api/submit
```

| Parameter | Type     | Description                       |
| :-------- | :------- | :-------------------------------- |
| `answers`      | `array` | **Required**: Array of objects with _id of question and selected option index |



#### Add questions

```http
  POST /api/addQuestion
```

| Parameter | Type     | Description                       |
| :-------- | :------- | :-------------------------------- |
| `questions`      | `array` | **Required**. Array of question objects |



## Environment Variables

To run this project, you will need to add the following environment variables to your .env file

`MONGO_DB_URL`: Your MongoDB URL

`PORT`: 5000


## Installation

Install my-project with npm

Go to the GitHub repository: Quiz-Application

Click Fork to create copy.

```bash
git clone https://github.com/sumitchaturvedi15/Quiz-Application.git

cd Quiz-Application

```

Setup Backend (Server)

```bash
cd server

npm install express mongoose cors dotenv

npm install --save-dev nodemon
```
Create a .env file in the server folder with the following content:

```bash
MONGO_DB_URL=your_mongodb_connection_string

PORT=5000
```

Setup Frontend (Client)

```bash
npm create vite@latest

npm install axios react-router-dom

npm install tailwindcss @tailwindcss/vite
 
npm i -D daisyui@latest

npm run dev
```
## 🚀 About Me
Hi, I'm Sumit Chaturvedi!!

I'm a full stack developer & competetive programmer.

Studying at  Institute of Engineering & Technology, Devi Ahilya University, Indore


