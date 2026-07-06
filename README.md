# Trash to Treasure

Trash to Treasure is a web-based recycling marketplace that encourages users to reduce waste by giving reusable items a second life. Instead of throwing away unused items, users can upload them to the platform so others can collect or purchase them.

The application provides a simple marketplace experience while promoting sustainable living and environmental awareness.

---

## About The Project

Trash to Treasure allows users to:

- Create an account and log in securely.
- Upload reusable items with photos and descriptions.
- Browse available items.
- Purchase or claim uploaded items.
- Track transaction status.
- Earn points from completed recycling activities.

The project uses **Supabase** as its backend service for authentication, database management, and image storage.

---

##  Features

###  Authentication
- User registration
- User login
- Secure authentication using Supabase Auth

###  Upload Item
- Upload item image
- Item name
- Description
- Category
- Location
- Store image in Supabase Storage

###  Marketplace
- Browse available recycled items
- View item details
- Purchase items

###  Transaction Tracking
- View purchased items
- Monitor transaction status
- Update payment status

###  Reward System
- Users earn recycling points
- Points are stored in the database

---

##  Tech Stack

### Frontend
- HTML5
- CSS3
- JavaScript (Vanilla)

### Backend
- Supabase Authentication
- Supabase Database (PostgreSQL)
- Supabase Storage

---

##  Database Structure

### users

| Column | Type |
|---------|------|
| id | UUID |
| email | Text |
| username | Text |
| points | Integer |
| created_at | Timestamp |

---

### items

| Column | Type |
|---------|------|
| id | UUID |
| user_id | UUID |
| name | Text |
| description | Text |
| location | Text |
| category | Text |
| photo_url | Text |
| price | Numeric |
| status | Text |
| created_at | Timestamp |

---

### payments

| Column | Type |
|---------|------|
| id | UUID |
| item_id | UUID |
| buyer_id | UUID |
| seller_id | UUID |
| status | Text |
| created_at | Timestamp |

---

##  Project Structure

```
Trash-To-Treasure
│
├── index.html
├── login.html
├── home.html
├── upload.html
├── buy.html
├── tracking.html
├── statusinfo.html
│
├── App.css
├── Styles.css
│
├── assets/
│
└── README.md
```

---

## Getting Started

### 1. Clone Repository

```bash
git clone https://github.com/RasyaPutra831/Trash-To-Treasure.git
```

### 2. Open Project

Open the project folder using VS Code.

### 3. Configure Supabase

Replace your own Supabase credentials:

```javascript
const SUPABASE_URL = "YOUR_SUPABASE_URL";
const SUPABASE_KEY = "YOUR_SUPABASE_ANON_KEY";
```

### 4. Run

Use Live Server extension in Visual Studio Code.

---

## Screens

- Login Page
- Home Page
- Upload Item
- Marketplace
- Tracking Page
- Status Information

---

##  Future Improvements

- Responsive mobile layout
- Advanced search & filtering
- Wishlist feature
- Real-time notifications
- Chat between buyer and seller
- User profile management
- Admin dashboard


##  Author
**Rasya Putra**

Information Systems Student

President University

GitHub:
https://github.com/RasyaPutra831

##  License
This project was developed for educational purposes.
