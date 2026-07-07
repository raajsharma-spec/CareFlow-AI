# 🏥 CareFlow AI

> **A modern Clinic Lead Management Dashboard designed to help healthcare providers manage patient leads, optimize follow-ups, and identify product insights through workflow analytics.**


🌐 **Live Demo:** https://careflow-kappa.vercel.app/dashboard

📂 **Repository:** https://github.com/raajsharma-spec/CareFlow-AI

---

# 📌 Overview

CareFlow AI is a frontend-first SaaS dashboard that simulates how healthcare organizations can manage patient acquisition and clinic operations more efficiently.

The application focuses on solving a common operational problem:

> Clinics often receive patient enquiries from multiple sources but struggle to track follow-ups, measure conversions, and identify where potential patients are dropping off.

Instead of simply storing patient information, CareFlow AI helps visualize the complete lead journey and provides actionable recommendations to improve clinic performance.

---

# 🎯 Problem Statement

Healthcare providers frequently face challenges such as:

- Missed patient follow-ups
- Poor visibility into lead status
- Manual tracking using spreadsheets
- Low conversion from enquiry to consultation
- No centralized workflow for counselors or clinic staff
- Difficulty identifying bottlenecks in patient onboarding

These issues reduce operational efficiency and directly impact patient conversions.

---

# 💡 Solution

CareFlow AI provides a centralized dashboard that enables clinics to:

- Track patient leads throughout their lifecycle
- Monitor conversion performance
- Organize leads visually
- Identify overdue follow-ups
- View operational analytics
- Receive smart workflow recommendations
- Improve decision-making through product insights

---

# ✨ Key Features

## 📊 Dashboard

- Total Leads
- Active Patients
- Converted Leads
- Lost Leads
- Pending Follow-ups
- Conversion Rate
- Interactive Charts
- Performance Overview

---

## 👥 Lead Management

Manage patient enquiries efficiently.

Features include:

- Add Lead
- Edit Lead
- Delete Lead
- Search
- Filter
- Sorting
- Priority Tracking
- Follow-up Scheduling

Each lead contains:

- Patient Name
- Phone Number
- Clinic
- Assigned Counselor
- Lead Source
- Current Status
- Priority
- Next Follow-up Date
- Notes

---

## 📋 Kanban Workflow

Visualize patient progress using a drag-and-drop workflow.

Lead stages include:

- New
- Contacted
- Consultation
- Approved
- Converted
- Lost

This makes it easier for clinic teams to identify pending actions.

---

## 📈 Analytics

Provides meaningful insights such as:

- Conversion Rate
- Lead Source Distribution
- Weekly Performance
- Clinic Performance
- Lead Status Breakdown
- Operational Trends

Charts are designed to help product and business teams make informed decisions.

---

## 💡 Product Insights

One of the core highlights of CareFlow AI.

The application automatically identifies workflow bottlenecks and generates rule-based recommendations such as:

- Follow-up overdue
- Low conversion warning
- Consultation backlog
- High-priority patient reminders
- Workflow improvement suggestions

This section demonstrates product thinking rather than simple data visualization.

---

# 🚀 Why I Built This

I built CareFlow AI to demonstrate product thinking around healthcare workflows.

After studying how clinics manage patient enquiries, I wanted to design a dashboard that simplifies lead tracking, improves follow-up visibility, and helps identify operational bottlenecks through actionable insights.

Rather than focusing only on CRUD operations, the project emphasizes workflow optimization, user experience, and data-driven decision making.

---

# 🏗️ Project Architecture

```
src
│
├── components
│   ├── Dashboard
│   ├── LeadTable
│   ├── Charts
│   ├── Navbar
│   ├── Sidebar
│   ├── KPI Cards
│   └── UI Components
│
├── pages
│   ├── Dashboard
│   ├── Leads
│   ├── Kanban
│   ├── Analytics
│   ├── ProductInsights
│   └── About
│
├── hooks
│
├── utils
│
├── store
│
└── assets
```

---

# ⚙️ Tech Stack

### Frontend

- React
- Vite
- Tailwind CSS
- React Router
- Framer Motion

### State Management

- Zustand

### Forms

- React Hook Form

### Charts

- Recharts

### Icons

- Lucide React

### Storage

- Browser LocalStorage

### Deployment

- Vercel

---

# 🎨 Design Goals

The application was designed with the following principles:

- Clean SaaS dashboard
- Responsive layout
- Minimal learning curve
- Fast interactions
- Modern UI
- Product-first workflow
- Accessible navigation

---

# 📱 Responsive Design

The application is fully responsive and optimized for:

- Desktop
- Laptop
- Tablet
- Mobile

---

# 🔮 Future Improvements

Possible future enhancements include:

- Authentication
- Multi-clinic support
- Role-based access control
- Backend integration
- Real-time notifications
- WhatsApp API integration
- AI-generated patient follow-up suggestions
- Appointment scheduling
- Predictive patient conversion scoring
- CSV export
- Cloud database support

---

# 🌟 What Makes This Project Different?

Unlike a traditional CRUD dashboard, CareFlow AI focuses on product thinking.

Instead of simply storing patient data, it:

- Visualizes the complete patient journey
- Highlights workflow bottlenecks
- Tracks conversion metrics
- Generates actionable recommendations
- Simulates real operational challenges faced by healthcare startups

The goal is not just to manage data, but to help clinics make better operational decisions.

---

# 📸 Screenshots

> Add screenshots of:

- Dashboard
- Lead Management
- Kanban Board
- Analytics
- Product Insights

---

# 🧪 Running Locally

```bash
git clone https://github.com/yourusername/careflow-ai

cd careflow-ai

npm install

npm run dev
```

---

# 👨‍💻 Developer

**Raaj Sharma**

Computer Science Engineering Student

Interested in

- Product Engineering
- Full Stack Development
- AI & ML
- DevOps
- SaaS Products

GitHub:
https://github.com/yourusername

LinkedIn:
https://linkedin.com/in/yourprofile

---

# 📄 License

This project was built for learning, portfolio demonstration, and product design exploration.
