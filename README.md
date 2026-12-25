# Simple Chatbot — NLP Project

## Description
This project is a simple chatbot developed using Natural Language Processing (NLP).

It uses **TF-IDF** and **Cosine Similarity** to identify the most relevant question in a predefined knowledge base and return its associated answer.

The chatbot does not generate new answers. It retrieves predefined responses from a CSV file.

## Technologies Used
- Python
- Flask
- Pandas
- NumPy
- Scikit-learn
- NLTK
- spaCy
- HTML, CSS and JavaScript

## Project Structure
```text
chatbot/
├── DATA/
│   └── knowledge_base.csv
├── Static/
│   ├── script.js
│   └── style.css
├── Templates/
│   └── index.html
├── app.py
├── nlp_engine.py
├── requirements.txt
├── .gitignore
└── README.md
```

## Installation

1. Clone the repository:
   ```bash
   git clone YOUR_GITHUB_REPOSITORY_URL
   ```

2. Install the dependencies:
   ```bash
   pip install -r requirements.txt
   ```

3. Run the application:
   ```bash
   python app.py
   ```

4. Open your browser at:
   `http://127.0.0.1:5000`

## Author
Abdellah Ouadrib

IDIA Student — EST Khénifra