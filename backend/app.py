from flask import Flask, request, jsonify
from flask_cors import CORS
from pymongo import MongoClient
from werkzeug.security import generate_password_hash, check_password_hash
import re

app = Flask(__name__)
CORS(app)

# MongoDB connection
client = MongoClient("mongodb://localhost:27017/")
db = client["resume_ai"]
users_collection = db["users"]
history_collection = db["history"]

# ---------------- VALIDATION ----------------

def valid_email(email):
    return re.match(r"[^@]+@[^@]+\.[^@]+", email)

def valid_password(password):
    # 4 letters + 4 numbers (no symbols)
    return re.match(r"^[A-Za-z]{4}[0-9]{4}$", password)

# ---------------- REGISTER ----------------

@app.route("/register", methods=["POST"])
def register():
    data = request.json

    name = data.get("name")
    username = data.get("username")
    email = data.get("email")
    password = data.get("password")

    if not valid_email(email):
        return jsonify({"msg": "Invalid email format"}), 400

    if not valid_password(password):
        return jsonify({"msg": "Password must be 4 letters + 4 numbers"}), 400

    # check if user already exists
    if users_collection.find_one({"username": username}) or users_collection.find_one({"email": email}):
        return jsonify({"msg": "User already exists"}), 400

    hashed = generate_password_hash(password)

    users_collection.insert_one({
        "name": name,
        "username": username,
        "email": email,
        "password": hashed
    })

    return jsonify({"msg": "Registration successful"})


# ---------------- LOGIN ----------------

@app.route("/login", methods=["POST"])
def login():
    data = request.json

    user = users_collection.find_one({
        "$or": [
            {"username": data.get("user")},
            {"email": data.get("user")}
        ]
    })

    if not user:
        return jsonify({"msg": "User not found"}), 404

    if not check_password_hash(user["password"], data.get("password")):
        return jsonify({"msg": "Wrong password"}), 401

    return jsonify({
        "msg": "Login success",
        "user_id": str(user["_id"]),
        "username": user["username"]
    })


# ---------------- RESUME ANALYSIS ----------------

@app.route("/analyze", methods=["POST"])
def analyze():
    user_id = request.form.get("user_id")

    # Dummy AI analysis (you can replace with NLP later)
    result = {
        "name": "Candidate",
        "fraud_score": 20,
        "skill_match": 75,
        "experience_validity": "Valid",
        "skills": ["Python", "Java", "ML"]
    }

    history_collection.insert_one({
        "user_id": user_id,
        "result": result
    })

    return jsonify(result)


# ---------------- GET USER HISTORY ----------------

@app.route("/history/<user_id>", methods=["GET"])
def history(user_id):
    data = list(history_collection.find({"user_id": user_id}))
    for d in data:
        d["_id"] = str(d["_id"])
    return jsonify(data)
@app.route("/")
def home():
    return "Backend is running successfully"

if __name__ == "__main__":
    app.run(debug=True)