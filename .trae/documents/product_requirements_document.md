# QuickTask AI - Product Requirements Document

## 1. Product Overview
QuickTask AI is a simple full-stack web application that allows users to manage their daily tasks and interact with an AI assistant via a text input field. The application serves as a productivity tool with AI capabilities, designed for recruiters or hiring managers reviewing internship candidates and end-users needing smart task management.

## 2. Core Features

### 2.1 User Roles
[No specific user roles required - single user access model]

### 2.2 Feature Module
Our QuickTask AI application consists of the following main pages:
1. **Homepage**: header section, task manager, AI assistant interface, footer.

### 2.3 Page Details

| Page Name | Module Name | Feature description |
|-----------|-------------|---------------------|
| Homepage | Header Section | Display "QuickTask AI" title and "Your smart to-do manager with an AI helper" subtitle with center alignment, modern font, and soft shadows |
| Homepage | Task Manager | Create new tasks via input field, view all tasks in card format, mark tasks as complete/incomplete with checkbox, delete tasks with trash icon |
| Homepage | AI Assistant | Submit questions via text input field, display AI-generated responses in styled message box, interact with OpenAI GPT API |
| Homepage | Footer | Display minimal footer with "Built by [Your Name] for Fallon Studio Assignment" |

## 3. Core Process

**Main User Flow:**
Users access the homepage where they can manage tasks on the left side and interact with AI on the right side. Task management includes adding new tasks, marking them complete/incomplete, and deleting them. AI interaction involves typing questions and receiving intelligent responses.

```mermaid
graph TD
  A[Homepage] --> B[Task Manager]
  A --> C[AI Assistant]
  B --> D[Add Task]
  B --> E[Complete Task]
  B --> F[Delete Task]
  C --> G[Ask Question]
  C --> H[Get AI Response]
```

## 4. User Interface Design

### 4.1 Design Style
- Primary color: #4A90E2 (buttons and highlights)
- Secondary color: #333333 (text)
- Background color: #f9f9f9
- Accent color: #f5f5f5 (task cards background)
- Button style: Primary button style with rounded corners
- Font: Modern, clean typography
- Layout style: 2-column card-based layout with soft shadows
- Icons: Trash icon for delete functionality, checkbox for task completion

### 4.2 Page Design Overview

| Page Name | Module Name | UI Elements |
|-----------|-------------|-------------|
| Homepage | Header Section | Center-aligned title and subtitle with modern font, soft shadows, background #f9f9f9 |
| Homepage | Task Manager | Left column with section title, input field (placeholder: "Add a new task..."), "Add Task" button (#4A90E2), task cards with checkboxes and delete icons |
| Homepage | AI Assistant | Right column with section title "Ask QuickTask AI", input field (placeholder: "Ask a question..."), "Get Answer" button, styled response message box |
| Homepage | Footer | Minimal footer with attribution text, subtle styling |

### 4.3 Responsiveness
Mobile-first responsive design: On mobile devices, Task Manager and AI Assistant sections stack vertically, buttons and inputs become full-width for better touch interaction.