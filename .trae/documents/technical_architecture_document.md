# QuickTask AI - Technical Architecture Document

## 1. Architecture Design

```mermaid
graph TD
  A[User Browser] --> B[React Frontend Application]
  B --> C[Express.js Backend API]
  C --> D[OpenAI GPT API]
  C --> E[In-Memory Task Storage]

  subgraph "Frontend Layer"
    B
  end

  subgraph "Backend Layer"
    C
    E
  end

  subgraph "External Services"
    D
  end
```

## 2. Technology Description

* Frontend: React.js\@18 + CSS3 + Vite

* Backend: Node.js + Express.js\@4

## 3. Data Service

* OpenAI GPT API: AI-powered question answering

* In-Memory Storage: Task data persistence during session

## 4. API Definitions

### 4.1 Core API

**Task Management APIs**

```
GET /tasks
```

Retrieve all tasks

Response:

| Param Name | Param Type | Description           |
| ---------- | ---------- | --------------------- |
| tasks      | array      | Array of task objects |

Example Response:

```json
[
  {
    "id": "1",
    "text": "Complete project documentation",
    "completed": false
  }
]
```

```
POST /tasks
```

Add a new task

Request:

| Param Name | Param Type | isRequired | Description      |
| ---------- | ---------- | ---------- | ---------------- |
| text       | string     | true       | Task description |

Response:

| Param Name | Param Type | Description         |
| ---------- | ---------- | ------------------- |
| task       | object     | Created task object |

```
PUT /tasks/:id
```

Toggle task completion status

Request:

| Param Name | Param Type | isRequired | Description           |
| ---------- | ---------- | ---------- | --------------------- |
| completed  | boolean    | true       | New completion status |

Response:

| Param Name | Param Type | Description         |
| ---------- | ---------- | ------------------- |
| task       | object     | Updated task object |

```
DELETE /tasks/:id
```

Delete a task

Response:

| Param Name | Param Type | Description     |
| ---------- | ---------- | --------------- |
| success    | boolean    | Deletion status |

**AI Assistant API**

```
POST /ask
```

Send question to AI and get response

Request:

| Param Name | Param Type | isRequired | Description     |
| ---------- | ---------- | ---------- | --------------- |
| question   | string     | true       | User's question |

Response:

| Param Name | Param Type | Description           |
| ---------- | ---------- | --------------------- |
| answer     | string     | AI-generated response |

Example Request:

```json
{
  "question": "How can I be more productive?"
}
```

Example Response:

```json
{
  "answer": "Here are some productivity tips: 1. Prioritize tasks, 2. Take regular breaks, 3. Eliminate distractions..."
}
```

## 5. Server Architecture Diagram

```mermaid
graph TD
  A[Client / Frontend] --> B[Controller Layer]
  B --> C[Service Layer]
  C --> D[External API Layer]
  C --> E[Data Storage Layer]

  subgraph Server
    B
    C
    D
    E
  end
```

## 6. Data Model

### 6.1 Data Model Definition

```mermaid
erDiagram
  TASK {
    string id PK
    string text
    boolean completed
    datetime createdAt
  }
```

### 6.2 Data Definition Language

**Task Interface (TypeScript)**

```typescript
interface Task {
  id: string;
  text: string;
  completed: boolean;
  createdAt: Date;
}
```

**Environment Variables**

```bash
# .env file
OPENAI_API_KEY=your_openai_api_key_here
PORT=5000

# .env.example file
OPENAI_API_KEY=your_openai_api_key_here
PORT=5000
```

**Initial Data Structure**

```javascript
// In-memory task storage
let tasks = [
  {
    id: '1',
    text: 'Welcome to QuickTask AI!',
    completed: false,
    createdAt: new Date()
  }
];
```

