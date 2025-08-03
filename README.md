# 🚀 QuickTask AI

<div align="center">
  <img src="https://img.shields.io/badge/React-18.3.1-61DAFB?style=for-the-badge&logo=react&logoColor=white" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-5.8.3-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Express.js-4.21.2-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express.js" />
  <img src="https://img.shields.io/badge/OpenAI-GPT-412991?style=for-the-badge&logo=openai&logoColor=white" alt="OpenAI" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-3.4.17-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Vite-6.3.5-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
</div>

<div align="center">
  <h3>🎯 Your Smart To-Do Manager with AI Assistant</h3>
  <p>A modern, full-stack productivity application that combines task management with AI-powered assistance</p>
</div>

---

## ✨ Features

### 📋 **Task Management**

* ➕ **Create Tasks**: Add new tasks with a clean, intuitive interface
* ✅ **Toggle Completion**: Mark tasks as complete/incomplete with smooth animations
* 🗑️ **Delete Tasks**: Remove tasks with confirmation and visual feedback
* 📊 **Task Summary**: Real-time display of completed vs total tasks
* 🎨 **Beautiful UI**: Glass morphism design with hover effects and animations

### 🧠 **AI Assistant**

* 💬 **Smart Conversations**: Powered by OpenAI GPT for intelligent responses
* 🔄 **Real-time Chat**: Instant AI responses with typing indicators
* 💡 **Productivity Tips**: Get personalized advice for better task management
* 🧠 **Context Awareness**: AI understands your productivity needs
* ✨ **Smooth Animations**: Typewriter effects and message transitions

### 🎭 **Visual Excellence**

* 🌈 **Animated Gradients**: Dynamic background with smooth color transitions
* 🎪 **Micro-interactions**: Hover effects, loading animations, and transitions
* 📱 **Responsive Design**: Perfect experience on desktop, tablet, and mobile
* 🎨 **Modern UI**: Clean, professional design with Tailwind CSS
* ⚡ **Performance**: Optimized animations and smooth 60fps interactions

---

## 🛠️ Tech Stack

### **Frontend**

* **React 18.3.1** - Modern UI library with hooks and functional components
* **TypeScript 5.8.3** - Type-safe development with enhanced developer experience
* **Tailwind CSS 3.4.17** - Utility-first CSS framework for rapid styling
* **Vite 6.3.5** - Lightning-fast build tool and development server
* **Zustand 5.0.3** - Lightweight state management solution
* **Lucide React** - Beautiful, customizable icons

### **Backend**

* **Node.js** - JavaScript runtime for server-side development
* **Express.js 4.21.2** - Fast, unopinionated web framework
* **OpenAI API 5.11.0** - GPT integration for AI-powered responses
* **CORS 2.8.5** - Cross-origin resource sharing middleware
* **UUID 11.1.0** - Unique identifier generation for tasks

### **Development Tools**

* **ESLint** - Code linting and formatting
* **Nodemon** - Auto-restart development server
* **Concurrently** - Run multiple npm scripts simultaneously
* **TypeScript ESLint** - TypeScript-specific linting rules

---

## 🚀 Quick Start

### **Prerequisites**

* Node.js 18+ installed on your machine
* OpenAI API key (get one from [OpenAI Platform](https://platform.openai.com/))
* Git for version control

### **Installation**

1. **Clone the repository**

   ```bash
   git clone https://github.com/lazywolf01/Todo-App-with-AI-assistance.git
   cd Todo-App-with-AI-assistance
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Environment setup**

   ```bash
   # Copy the example environment file
   cp .env.example .env

   # Edit .env and add your OpenAI API key
   OPENAI_API_KEY=your_openai_api_key_here
   PORT=5000
   ```

4. **Start the development server**

   ```bash
   npm run dev
   ```

5. **Open your browser**

   * Frontend: `http://localhost:5173`
   * Backend API: `http://localhost:5000`

---

## 📖 Usage Guide

### **Task Management**

1. **Adding Tasks**: Type your task in the input field and click "Add Task" or press Enter
2. **Completing Tasks**: Click the checkbox next to any task to mark it as complete
3. **Deleting Tasks**: Click the trash icon to remove a task permanently
4. **Viewing Progress**: Check the task summary at the bottom for your completion stats

### **AI Assistant**

1. **Ask Questions**: Type any question in the AI chat input field
2. **Get Responses**: Receive intelligent, contextual responses from GPT
3. **Clear Chat**: Use the "Clear Chat" button to start a fresh conversation
4. **Productivity Tips**: Ask for advice on time management, productivity, or task organization

---

## 🔌 API Documentation

### **Task Management Endpoints**

#### `GET /api/tasks`

Retrieve all tasks

```json
[
  {
    "id": "uuid-string",
    "text": "Complete project documentation",
    "completed": false,
    "createdAt": "2024-01-15T10:30:00.000Z"
  }
]
```

#### `POST /api/tasks`

Create a new task

```json
{
  "text": "New task description"
}
```

#### `PUT /api/tasks/:id`

Toggle task completion status

```json
{
  "completed": true
}
```

#### `DELETE /api/tasks/:id`

Delete a task

```json
{
  "success": true
}
```

### **AI Assistant Endpoint**

#### `POST /api/ai/ask`

Send a question to the AI assistant

```json
{
  "question": "How can I be more productive?"
}
```

---

## 🚀 Deployment

### **Vercel (Recommended)**

1. **Push to GitHub** (already done!)
2. **Connect to Vercel**:

   * Visit [vercel.com](https://vercel.com)
   * Import your GitHub repository
   * Add environment variables in Vercel dashboard
3. **Deploy**: Vercel will automatically deploy your app

### **Environment Variables for Production**

```bash
OPENAI_API_KEY=your_production_openai_api_key
PORT=5000
NODE_ENV=production
```

### **Build Commands**

```bash
npm run build
npm run preview
npm run check
npm run lint
```

---

## 📇 Project Structure

```
QuickTask-AI/
├── api/                    # Backend Express.js application
│   ├── app.ts             
│   ├── index.ts           
│   ├── server.ts          
│   └── routes/            
│       ├── ai.ts          
│       ├── auth.ts        
│       └── tasks.ts       
├── src/                    # Frontend React application
│   ├── App.tsx            
│   ├── main.tsx           
│   ├── index.css          
│   ├── components/        
│   │   ├── TaskManager.tsx
│   │   ├── AIAssistant.tsx
│   │   └── Empty.tsx      
│   ├── hooks/             
│   │   └── useTheme.ts    
│   ├── lib/               
│   │   └── utils.ts       
│   └── pages/             
│       └── Home.tsx       
├── public/                
├── package.json           
├── tailwind.config.js     
├── vite.config.ts         
├── vercel.json            
└── README.md              
```

---

## 🤝 Contributing

### **Getting Started**

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Make your changes
4. Run tests: `npm run check && npm run lint`
5. Commit changes: `git commit -m 'Add amazing feature'`
6. Push to branch: `git push origin feature/amazing-feature`
7. Open a Pull Request

### **Development Guidelines**

* Follow TypeScript best practices
* Use meaningful commit messages
* Add comments for complex logic
* Ensure responsive design
* Test on multiple browsers
* Maintain consistent code style

### **Code Style**

* Use ESLint configuration provided
* Follow React functional component patterns
* Use Tailwind CSS for styling
* Implement proper error handling
* Add loading states for async operations

---

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

* **OpenAI** for providing the GPT API
* **Vercel** for excellent deployment platform
* **Tailwind CSS** for the amazing utility-first framework
* **React Team** for the incredible UI library
* **Vite** for the lightning-fast build tool
---

<div align="center">
  <h3>🌟 Star this repository if you found it helpful!</h3>
  <p>Built with ❤️ by <strong>Alok</strong> </p>
  <img src="https://img.shields.io/github/stars/lazywolf01/Todo-App-with-AI-assistance?style=social" alt="GitHub stars" />
  <img src="https://img.shields.io/github/forks/lazywolf01/Todo-App-with-AI-assistance?style=social" alt="GitHub forks" />
  <img src="https://img.shields.io/github/watchers/lazywolf01/Todo-App-with-AI-assistance?style=social" alt="GitHub watchers" />
</div>

---

**Happy Coding! 🚀✨**
