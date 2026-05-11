# EduBW — Botswana Student E-Learning Platform

A full-featured educational website demo built for Botswana's BGCSE and JCE students.

## 📁 Project Structure

```
edubw/
├── index.html          ← Main HTML (all pages)
├── css/
│   └── style.css       ← All styles (Botswana colors + design system)
├── js/
│   └── main.js         ← All JS (routing, quiz engine, auth, analysis)
└── assets/
    └── icons/
        └── logo.png    ← Add your logo here!
```

## 🎨 Pages Included

| Page | Description |
|------|-------------|
| **Home** | Landing page with features, subjects, CTA |
| **Register** | Sign up with BGCSE / JCE selector |
| **Login** | Student login page |
| **Dashboard** | Student home with progress & quick actions |
| **Subjects** | Maths, Science, English, Setswana with tabs |
| **Past Papers** | Papers listing with solutions access |
| **Progress Analysis** | Charts & study recommendations |
| **Pricing** | 3 plans: Starter (Free), Standard (P149), Premium (P299) |
| **Quiz** | Interactive 5-question quiz per subject |

## 🇧🇼 Botswana Brand Colors

- Sky Blue: `#75AADB`
- Black: `#0D0D0D`
- White: `#FFFFFF`
- Accent Gold: `#D4A017` (for CTA & highlights)

## 🚀 How to Run

1. Open the `edubw/` folder in VS Code
2. Install the **Live Server** extension
3. Right-click `index.html` → **Open with Live Server**
4. That's it — no build step needed!

## 🖼️ Adding Your Logo

Replace the placeholder logo element in `index.html`:

```html
<!-- Find this in the navbar: -->
<div style="width:40px;height:40px;...">E</div>

<!-- Replace with your logo: -->
<img src="assets/icons/logo.png" alt="EduBW Logo" style="height:40px;" />
```

## 📋 Student Types

- **BGCSE** — Form 4 & 5 students (Botswana General Certificate of Secondary Education)
- **JCE** — Form 3 students (Junior Certificate Examination)

Students select their type at registration and content/materials are labelled accordingly.

## 💳 Pricing Plans (in BWP)

| Plan | Price | Key Features |
|------|-------|-------------|
| Starter | Free | 1 subject, 10 videos/month, limited access |
| Standard | P149/mo | All 4 subjects, unlimited content, past papers + solutions |
| Premium | P299/mo | Everything + mock exams, offline download, parent view |

## ✏️ Quiz Engine

- 5 questions per subject (Maths, Science, English, Setswana)
- Real BGCSE/JCE-style questions
- Instant feedback with full explanations
- Scores saved to progress analysis
- To add more questions, edit `js/main.js` → `quizData` object

## 📊 Progress Tracking

- Average scores per subject
- Visual progress bars
- AI-style study recommendations
- Scores update in real-time after each quiz

## 🔧 Next Steps (Production)

- [ ] Connect to a backend (Node.js / Firebase / Supabase)
- [ ] Add real authentication
- [ ] Upload actual video content (YouTube embed or hosted .mp4)
- [ ] Add real PDF past papers
- [ ] Integrate mobile money payment (Orange Money, MyZaka)
- [ ] Add more subjects (Social Studies, Agriculture, etc.)
- [ ] Mobile app version

---

Made with 🇧🇼 for Botswana students. *Pula!*
