
import pandas as pd
import spacy
from pathlib import Path
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity


# ==========================================
# 1. CHARGER LE MODELE NLP FRANCAIS
# ==========================================

nlp = spacy.load("fr_core_news_sm")


# ==========================================
# 2. CHARGER LA BASE DE CONNAISSANCES
# ==========================================

BASE_DIR = Path(__file__).resolve().parent
DATA_PATH = BASE_DIR / "DATA" / "knowledge_base.csv"

df = pd.read_csv(DATA_PATH)

# Vérifier les colonnes
if not {"question", "answer"}.issubset(df.columns):
    raise ValueError("Le fichier CSV doit contenir question et answer")

# Supprimer les lignes vides
df = df.dropna(subset=["question", "answer"]).reset_index(drop=True)


# ==========================================
# 3. PRETRAITEMENT DES QUESTIONS
# ==========================================

def preprocess(text):

    doc = nlp(str(text))

    tokens = [
        token.lemma_.lower()
        for token in doc
        if not token.is_stop
        and not token.is_punct
        and token.is_alpha
    ]

    return " ".join(tokens)


df["cleaned_question"] = df["question"].apply(preprocess)


# ==========================================
# 4. TRANSFORMATION TF-IDF
# ==========================================

vectorizer = TfidfVectorizer(
    ngram_range=(1, 2)
)

tfidf_matrix = vectorizer.fit_transform(
    df["cleaned_question"]
)


# ==========================================
# 5. FONCTION POUR REPONDRE
# ==========================================

def get_response(question_user):

    # Prétraitement de la question utilisateur
    cleaned_user = preprocess(question_user)

    # Vérifier si la question contient des mots utiles
    if not cleaned_user.strip():
        return "Veuillez poser une question valide."

    # Transformation en vecteur TF-IDF
    user_vector = vectorizer.transform([cleaned_user])

    # Calcul de similarité
    similarities = cosine_similarity(
        user_vector,
        tfidf_matrix
    )

    # Trouver la question la plus similaire
    best_index = similarities.argmax()

    # Score de similarité
    best_score = similarities[0][best_index]

    # Seuil de confiance
    if best_score >= 0.20:

        answer = df.iloc[best_index]["answer"]

        return answer

    else:
        return "Désolé, je ne connais pas encore la réponse à cette question."


# ==========================================
# 6. TEST DU CHATBOT
# ==========================================

if __name__ == "__main__":

    print("================================")
    print("       CHATBOT HTML NLP")
    print("================================")

    while True:

        question = input("\nVous : ")

        if question.lower() in ["exit", "quit", "stop"]:

            print("Chatbot : Au revoir !")
            break

        response = get_response(question)

        print("Chatbot :", response)
