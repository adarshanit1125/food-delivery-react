A responsive food delivery web application built using React.js, where customers can browse food items and place orders, and restaurants can manage orders and menu items through a dashboard.

🚀 Live Demo
🔗 Live Website: https://foodiieexpress.netlify.app/

📌 Features
👤 Customer
- Browse food items
- Add food to cart with quantity control.
- View cart total
- Place order without login
- Order success confirmation
- Mobile-friendly UI

👨‍🍳 Restaurant (Admin)
- Secure restaurant login
- View incoming customer orders
- Update order status (Pending → Preparing → Completed)
- Add new food items
- Edit existing food items
- Delete food items
- Menu updates reflect instantly for customers

📱 Extra
- Responsive design (mobile, tablet, desktop)
- Smooth animations & icons
- QR code support to open restaurant website

🛠️ Tech Stack
- Frontend: React.js
- State Management: Context API
- Routing: React Router DOM
- Styling: Tailwind CSS
- Animations: Framer Motion
- Icons: React Icons
- Deployment: Netlify
- Version Control: Git & GitH

## 📁 Project Architecture

```bash
src/
├── components/
│   ├── Navbar.jsx
│   └── FoodCard.jsx
│
├── context/
│   ├── AuthContext.jsx
│   ├── CartContext.jsx
│   ├── FoodContext.jsx
│   └── OrderContext.jsx
│
├── pages/
│   ├── Home.jsx
│   ├── Cart.jsx
│   ├── Orders.jsx
│   └── OrderSuccess.jsx
│
├── dashboard/
│   ├── Dashboard.jsx
│   └── MenuManager.jsx
│
├── App.jsx
└── main.jsx


1️⃣ Clone the repository
git clone https://github.com/your-username/food-delivery-react.git

2️⃣ Navigate to project folder
cd food-delivery-react

3️⃣ Install dependencies
npm install

4️⃣ Start development server
npm run dev

🔐 Authentication Logic
- Customers do not need login
- Only restaurants can log in to access dashboard
- Protected routes prevent unauthorized access

🧪 Future Enhancements
- Backend integration (Node.js + MongoDB)
- Payment gateway (Razorpay / Stripe)
- Multiple restaurants support
- Food image upload
- Order notifications
- User reviews & ratings

📚 What I Learned
- Building scalable React applications
- Managing global state using Context API
- Role-based access control
- Responsive UI design
- Real-world project structure

⭐ If you like this project:
Give it a ⭐ on GitHub — it motivates me to build more!
