
from flask import Flask, render_template, request, jsonify

# =====================================
# 1. IMPORT NLP ENGINE
# =====================================

from nlp_engine import get_response, df, preprocess, vectorizer, tfidf_matrix
from sklearn.metrics.pairwise import cosine_similarity


# =====================================
# 2. INITIALIZE FLASK
# =====================================

app = Flask(__name__)

THRESHOLD = 0.20


# =====================================
# 3. HOME PAGE
# =====================================

@app.route('/')
def index():

    return render_template('index.html')


# =====================================
# 4. CHAT API
# =====================================

@app.route('/api/chat', methods=['POST'])
def chat():

    try:

        # 1. Get user message
        data = request.get_json(silent=True)

        if not isinstance(data, dict):
            return jsonify({
                "error": "Requête JSON invalide."
            }), 400

        user_message = data.get('message', '')

        if not isinstance(user_message, str):
            return jsonify({
                "error": "Le message doit être un texte."
            }), 400

        user_message = user_message.strip()

        if not user_message:
            return jsonify({
                "error": "Veuillez saisir une question."
            }), 400


        # 2. Preprocessing
        cleaned_query = preprocess(user_message)

        if not cleaned_query:
            return jsonify({
                "answer": "Veuillez saisir une question valide.",
                "score": 0.0
            })


        # 3. TF-IDF Transformation
        user_vector = vectorizer.transform([cleaned_query])


        # 4. Cosine Similarity
        similarities = cosine_similarity(
            user_vector,
            tfidf_matrix
        ).flatten()


        # 5. Find Best Match
        if len(similarities) == 0:
            return jsonify({
                "error": "La base de connaissances est vide."
            }), 500

        best_idx = int(similarities.argmax())

        best_score = float(similarities[best_idx])


        # 6. Check Threshold
        if best_score < THRESHOLD:

            return jsonify({
                "answer": "Désolé, je n'ai pas compris votre question. Pouvez-vous reformuler ?",
                "score": best_score
            })


        # 7. Get Answer
        answer = df.iloc[best_idx]['answer']

        matched_question = df.iloc[best_idx]['question']

        if not isinstance(answer, str) or not answer.strip():

            return jsonify({
                "answer": "Aucune réponse disponible pour cette question.",
                "score": best_score
            })


        # 8. Return Response
        return jsonify({

            "answer": answer,

            "score": round(best_score, 3),

            "matched_question": matched_question

        })


    except Exception as e:

        print("Erreur Chatbot :", str(e))

        return jsonify({
            "error": "Une erreur interne est survenue."
        }), 500


# =====================================
# 5. RUN APPLICATION
# =====================================

if __name__ == '__main__':

    print("===================================")
    print("       WEBINTELLIGENCE CHATBOT")
    print("===================================")

    print("Base de connaissances :", len(df), "questions")
    print("Modèle NLP chargé avec succès !")

    app.run(
        debug=True,
        host='127.0.0.1',
        port=5000
    )
