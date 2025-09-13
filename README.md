# Portfolio Website

A modern, responsive portfolio website built with React, Node.js, and MongoDB. Features a beautiful UI with dark mode support, smooth animations, and a contact form with backend integration.

## 🚀 Features

### Frontend
- **Modern React Application** with functional components and hooks
- **Responsive Design** that works on all devices
- **Dark Mode Toggle** with system preference detection
- **Smooth Animations** using Framer Motion
- **Beautiful UI** built with Tailwind CSS
- **Contact Form** with real-time validation and toast notifications
- **SEO Optimized** with proper meta tags

### Backend
- **Node.js/Express** REST API
- **MongoDB** database for storing contact messages
- **CORS enabled** for cross-origin requests
- **Environment variables** for configuration
- **Input validation** using express-validator
- **Proper error handling** with meaningful error messages
- **Separation of concerns** with routes and controllers
- **Security middleware** with helmet and morgan

## 📁 Project Structure

```
My Portfolio/
├── frontend/                 # React frontend application
│   ├── public/              # Static assets
│   ├── src/
│   │   ├── components/      # Reusable components
│   │   │   ├── Navbar.jsx
│   │   │   └── Footer.jsx
│   │   ├── pages/          # Page components
│   │   │   ├── Home.jsx
│   │   │   ├── About.jsx
│   │   │   ├── Projects.jsx
│   │   │   ├── Resume.jsx
│   │   │   └── Contact.jsx
│   │   ├── App.jsx         # Main app component
│   │   ├── main.jsx        # Entry point
│   │   └── index.css       # Global styles
│   ├── package.json
│   └── vite.config.js
├── backend/                 # Node.js backend application
│   ├── controllers/         # Business logic controllers
│   │   └── contactController.js
│   ├── models/             # Database models
│   │   └── Contact.js
│   ├── routes/             # API routes
│   │   └── contact.js
│   ├── index.js            # Server entry point
│   └── package.json
├── package.json            # Root package.json
└── README.md
```

## 🛠️ Technologies Used

### Frontend
- **React 18** - UI library
- **React Router DOM** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Lucide React** - Icon library
- **React Hot Toast** - Toast notifications
- **Vite** - Build tool and dev server

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **CORS** - Cross-origin resource sharing
- **Express Validator** - Input validation
- **Helmet** - Security middleware
- **Morgan** - HTTP request logger

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- MongoDB (local or cloud)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd My\ Portfolio
   ```

2. **Install dependencies**
   ```bash
   npm run install-deps
   ```

3. **Set up environment variables**
   
   Create a `.env` file in the backend directory:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/portfolio
   # or your MongoDB Atlas connection string
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/portfolio
   ```

4. **Start the development servers**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   
   The frontend will be available at `http://localhost:5173`
   The backend API will be available at `http://localhost:5000`

## 📱 Pages

### Home
- Hero section with introduction
- Skills overview
- Featured projects preview
- Call-to-action section

### About
- Personal introduction
- Technical skills with progress bars
- Work experience timeline
- Education background

### Projects
- Project showcase with filtering
- Detailed project descriptions
- Technology stack for each project
- Links to live demos and source code

### Resume
- Professional experience
- Education history
- Skills categorized by type
- Certifications
- Downloadable resume option

### Contact
- Contact form with validation
- Contact information
- Social media links
- Availability status

## 📝 API Endpoints

### Contact Form
- **POST** `/api/contact` - Submit contact form
  - Body: `{ name, email, message }`
  - Response: `{ success: true, message: "Message sent successfully" }`

### Admin Endpoints
- **GET** `/api/contact` - Get all contact submissions (for admin purposes)
  - Response: `{ success: true, count: number, data: [...] }`

## 🎨 Customization

### Personal Information
Update the following files with your information:
- `frontend/src/pages/Home.jsx` - Update name and introduction
- `frontend/src/pages/About.jsx` - Update personal details and experience
- `frontend/src/pages/Projects.jsx` - Add your projects
- `frontend/src/pages/Resume.jsx` - Update work experience and education
- `frontend/src/pages/Contact.jsx` - Update contact information and social links
- `frontend/src/components/Navbar.jsx` - Update name in logo
- `frontend/src/components/Footer.jsx` - Update name and social links

### Styling
- Colors: Update the primary color palette in `frontend/src/index.css`
- Fonts: Change the font family in `frontend/tailwind.config.js`
- Animations: Modify animation settings in `frontend/src/index.css`

### Backend Configuration
- Database: Update MongoDB connection string in backend `.env`
- Port: Change the server port in backend `.env`
- CORS: Configure CORS settings in `backend/index.js`
- Validation: Modify validation rules in `backend/controllers/contactController.js`
- Response messages: Update success/error messages in `backend/controllers/contactController.js`

## 🚀 Deployment

### Frontend Deployment (Vercel/Netlify)
1. Build the frontend:
   ```bash
   npm run build
   ```
2. Deploy the `dist` folder to your preferred hosting service

### Backend Deployment (Heroku/Railway/Render)
1. Set up environment variables in your hosting platform
2. Deploy the backend folder
3. Update the frontend API URL to point to your deployed backend



## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Tailwind CSS](https://tailwindcss.com/) for the utility-first CSS framework
- [Framer Motion](https://www.framer.com/motion/) for smooth animations
- [Lucide React](https://lucide.dev/) for beautiful icons
- [React Hot Toast](https://react-hot-toast.com/) for toast notifications
- [Express.js](https://expressjs.com/) for the web framework
- [Mongoose](https://mongoosejs.com/) for MongoDB object modeling

## 📞 Support

If you have any questions or need help with the project, feel free to:
- Open an issue on GitHub
- Contact me through the contact form on the website
- Send me an email at vasanthan.t@example.com

---

Made with ❤️ by Vasanthan T 