Store Rating Platform 🏪⭐
A full-stack web application that allows users to submit ratings for stores. Built with React.js frontend, Express.js backend, and MySQL database.

🚀 Tech Stack
Frontend: React.js with React Router

Backend: Express.js with Node.js

Database: MySQL

Authentication: JWT (JSON Web Tokens)

Password Hashing: bcrypt




📋 Features Implemented
👨‍💼 System Administrator
✅ Add new stores, users, and admin users

✅ Dashboard with platform statistics (total users, stores, ratings)

✅ View all users with details (name, email, address, role)

✅ View all stores with details (name, email, address, rating)

✅ Role-based access control

✅ Logout functionality





👤 Normal User
✅ Sign up and login with validation

✅ Update password functionality

✅ View all registered stores with search functionality

✅ Submit ratings (1-5 stars) for stores

✅ Modify previously submitted ratings

✅ View personal rating history





🏪 Store Owner
✅ View store dashboard with average rating

✅ See list of users who rated their store

✅ Update password functionality

✅ Role-specific access




🗄️ Database Schema
Tables
users - User accounts with roles

id, name, email, password_hash, address, role (admin/user/owner)

stores - Store information

id, name, email, address, owner_id (foreign key)

ratings - User ratings for stores

id, user_id, store_id, rating (1-5), created_at





🛠️ Installation & Setup
Prerequisites
Node.js (v14 or higher)

MySQL Server

npm or yarn




Backend Setup
bash
# Clone the repository
git clone <your-repo-url>
cd backend




# Install dependencies
npm install



# Set up environment variables
Create a .env file with:
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=rating_platform
JWT_SECRET=your_secret_key




# Start the server
npm start
Frontend Setup
bash
cd frontend




# Install dependencies
npm install




# Start the development server
npm start
📁 Project Structure
text
src/
├── components/
│   ├── Login.js
│   ├── Signup.js
│   ├── AdminDashboard.js
│   ├── UserDashboard.js
│   ├── OwnerDashboard.js
│   ├── Profile.js
│   └── Navbar.js
├── services/
│   └── api.js
├── App.js
├── App.css
└── index.js





🔐 API Endpoints

Authentication

POST /auth/signup - User registration

POST /auth/login - User login

PUT /auth/update-password - Password update

Admin Routes
GET /admin/dashboard - Platform statistics

GET /admin/users - List all users

GET /admin/stores - List all stores

POST /admin/users/add - Add new user

POST /admin/stores/add - Add new store

User Routes
GET /stores - List all stores (with search)

POST /stores/:id/rate - Submit/update rating

Owner Routes
GET /owner/my-store - Store owner's store details

GET /owner/my-ratings - Ratings for owner's store





✅ Validation Rules
Name: 20-60 characters

Email: Standard email format

Password: 8-16 characters, 1 uppercase, 1 special character

Address: Maximum 400 characters

Rating: 1-5 stars





🎨 UI/UX Features
Responsive design for mobile and desktop

Modern gradient backgrounds and clean card layouts

Loading states and error handling

Intuitive navigation with role-based menus

Real-time form validation





🚀 How to Use
Sign up as a new user or use existing credentials

Login with your email and password

Browse stores and submit ratings (as user)

Manage platform (as admin - add users/stores)

Monitor ratings (as store owner)

Update your password in profile settings




📝 Default Test Accounts
Admin: admin@example.com / Test@123

User: user@example.com / Test@123

Owner: owner@example.com / Test@123

🔧 Development Notes
JWT tokens stored in localStorage

Password hashing with bcrypt

CORS enabled for frontend-backend communication

Role-based route protection

SQL injection prevention with parameterized queries




📊 Future Enhancements
Email notifications

Password reset functionality

Advanced filtering and sorting

Store and user editing capabilities

Rating comments and reviews

Data visualization charts




👨‍💻 Developer
Developed as part of FullStack Intern Coding Challenge