# 🤖 Simple NLP Chatbot

<p align="center">
  **An intelligent Python-based chatbot specialized in HTML & CSS development questions, powered by Natural Language Processing (NLP).**
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Python-3.9%2B-blue?logo=python" />
  <img src="https://img.shields.io/badge/Domain-Web%20Development-orange" />
  <img src="https://img.shields.io/badge/HTML-Questions-orange?logo=html5" />
  <img src="https://img.shields.io/badge/CSS-Questions-blue?logo=css3" />
  <img src="https://img.shields.io/badge/Status-Completed-success" />
  <img src="https://img.shields.io/badge/Platform-Windows-lightgrey?logo=windows" />
</p>

---

## 📌 About the Project

**Simple NLP Chatbot** is a Python-based conversational application designed to answer questions related to **Web Development, particularly HTML and CSS**.

The chatbot allows users to ask questions about HTML elements, tags, attributes, CSS selectors, properties, styling, and other fundamental web development concepts.

It uses Natural Language Processing (NLP) techniques to analyze user questions and retrieve the most relevant answers from a predefined knowledge base.

The matching process relies on text preprocessing, TF-IDF vectorization, and cosine similarity to identify the closest question and provide an appropriate response.

## ✨ Features

- 🤖 Natural Language Processing (NLP).
- 🌐 Specialized in HTML and CSS development questions.
- 🏷️ Explanations of HTML elements, tags, and attributes.
- 🎨 Explanations of CSS properties, selectors, and styling.
- 🔤 Text preprocessing and normalization.
- 📊 TF-IDF vectorization.
- 🔍 Cosine similarity for question matching.
- 📚 Knowledge-base-driven responses.
- 💬 Interactive web-based chatbot interface.

## 🖥️ Screenshots

### Chatbot Interface

<p align="center">
  <img src="RESUMER/chatbot-interface.jpeg" alt="Simple NLP Chatbot Interface" width="85%" />
</p>

### Chatbot Conversation

<p align="center">
  <img src="RESUMER/chatbot-conversation.jpeg" alt="HTML and CSS Chatbot Conversation Example" width="85%" />
</p>

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| Python | Main programming language |
| NLP | Natural Language Processing |
| TF-IDF | Text vectorization |
| Cosine Similarity | Question matching |
| HTML | Web page structure |
| CSS | Interface styling |
| JavaScript | Frontend interactions |
| CSV | Knowledge base storage |

## 📂 Project Structure

```text
simple-nlp-chatbot/
│
├── DATA/
│   └── knowledge_base.csv
│
├── RESUMER/
│   ├── chatbot-interface.jpeg
│   ├── chatbot-conversation.jpeg
│   ├── chatbot-project-report.pdf
│   └── chatbot-project-presentation.pptx
│
├── Static/
│   ├── script.js
│   └── style.css
│
├── Templates/
│   └── index.html
│
├── .gitignore
├── app.py
├── nlp_engine.py
├── requirements.txt
└── README.md
```

## ⚙️ Installation and Execution

### 1. Clone the repository

```bash
git clone https://github.com/abdellahouadrib2007-stack/simple-nlp-chatbot.git
```

### 2. Navigate to the project directory

```bash
cd simple-nlp-chatbot
```

### 3. Create a virtual environment

```bash
python -m venv .venv
```

### 4. Activate the environment

**Windows PowerShell:**

```powershell
.\.venv\Scripts\Activate.ps1
```

### 5. Install dependencies

```bash
pip install -r requirements.txt
```

### 6. Run the application

```bash
python app.py
```

Open the local URL displayed in the terminal to start interacting with the chatbot.

## 📊 Knowledge Base

The chatbot uses a predefined CSV knowledge base located at:

`DATA/knowledge_base.csv`

The knowledge base contains questions and answers related to **HTML and CSS development**.

It covers topics such as:

- HTML elements and tags.
- HTML attributes and document structure.
- CSS selectors and properties.
- Colors, backgrounds, and typography.
- Layout and styling concepts.
- Common HTML and CSS questions.

The chatbot compares user questions with the stored questions to retrieve the most relevant predefined answers.

## 📚 Project Documentation

Additional project documents are available in the `RESUMER/` directory:

- 📄 [Project Report (PDF)](RESUMER/chatbot-project-report.pdf)
- 📊 [Project Presentation (PowerPoint)](RESUMER/chatbot-project-presentation.pptx)

## 🎯 Project Objectives

- Explore Natural Language Processing concepts.
- Develop an educational chatbot specialized in HTML and CSS.
- Help users understand fundamental Web Development concepts.
- Apply text preprocessing and normalization techniques.
- Implement TF-IDF vectorization and cosine similarity.
- Build a practical Python-based NLP application.
- Integrate NLP techniques into an interactive web interface.

## 👨‍💻 Author

**Abdellah Ouadrib**

Data & AI Engineering Student  
EST Khénifra – Morocco

- 🔗 **GitHub:** [@abdellahouadrib2007-stack](https://github.com/abdellahouadrib2007-stack)
- 💼 **LinkedIn:** [Abdellah Ouadrib](https://www.linkedin.com/in/abdellahouadrib2007-stack/)

---

<p align="center">
  ⭐ If you find this project interesting, consider giving it a star!
</p>
