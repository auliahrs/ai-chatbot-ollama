from flask import Flask, request, jsonify
from flask_cors import CORS
import requests

app = Flask(__name__)
CORS(app)

OLLAMA_URL = "http://localhost:11434/api/generate"

chat_history = []

@app.route("/chat", methods=["POST"])
def chat():
    global chat_history

    data = request.get_json()
    user_message = data.get("message", "").strip()

    if not user_message:
        return jsonify({"reply": "Empty message."}), 400

    system_prompt = (
        "You are a helpful AI assistant. "
        "Answer clearly and concisely. "
        "If you do not know the answer, say you do not know."
    )

    chat_history.append(f"User: {user_message}")

    prompt = system_prompt + "\n\n" + "\n".join(chat_history) + "\nAssistant:"

    payload = {
        "model": "phi3:mini",
        "prompt": prompt,
        "stream": False
    }

    response = requests.post(OLLAMA_URL, json=payload)
    result = response.json()

    bot_reply = result.get("response", "No response from model.").strip()

    chat_history.append(f"Assistant: {bot_reply}")

    return jsonify({"reply": bot_reply})

@app.route("/clear", methods=["POST"])
def clear_chat():
    global chat_history
    chat_history = []
    return jsonify({"message": "Chat history cleared."})

if __name__ == "__main__":
    app.run(debug=True, port=5000)