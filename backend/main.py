import os
from flask import Flask, render_template, send_from_directory, request, jsonify
from flask_cors import CORS
from translate_proxy import translate_bp

# ✅ Import both functions from your logic module
from recomm import recommend_internships_final, suggest_skills_final

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
FRONTEND_DIR = os.path.join(BASE_DIR, "..", "frontend", "dist")

app = Flask(
    __name__,
    template_folder=FRONTEND_DIR,
    static_folder=os.path.join(FRONTEND_DIR, "assets")
)

CORS(app, resources={r"/api/*": {"origins": "http://localhost:5173"}})
app.register_blueprint(translate_bp)
# --- Frontend Serving Routes (no change) ---
@app.route("/")
def home():
    return render_template("index.html")

@app.route("/assets/<path:filename>")
def assets(filename):
    return send_from_directory(os.path.join(FRONTEND_DIR, "assets"), filename)

# --- API Routes ---

# ✅ Internship Recommendation API (no change)
@app.route("/api/recommend", methods=["POST"])
def recommend():
    data = request.get_json()
    recs = recommend_internships_final(
        user_skills=data.get("skills", []),
        user_location=data.get("location", ""),
        user_education=data.get("education", ""),
        user_interest=data.get("interest", ""),
        relocation_preference=data.get("relocation_preference", "willing to relocate")
    )
    return jsonify(recs)

# ✅ NEW: Skill Suggestion API
@app.route("/api/suggest-skills", methods=["POST"])
def suggest_skills():
    data = request.get_json()
    suggestions = suggest_skills_final(
        user_skills=data.get("skills", []),
        user_location=data.get("location", ""),
        user_interest=data.get("interest", "")
    )
    return jsonify(suggestions)

# --- Run the Server ---
if __name__ == "__main__":
    app.run(debug=True, port=3000)