from flask import Flask, render_template, request, jsonify

app = Flask(__name__)

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/generate", methods=["POST"])
def generate_testcase():
    data = request.json
    user_story = data.get("story", "")

    # Simple rule-based test case generation
    test_cases = [
        {
            "title": "Verify feature works as expected",
            "steps": [
                "Open the application",
                "Perform action mentioned in user story",
                "Observe system behavior"
            ],
            "expected": "System behaves according to user story"
        }
    ]

    return jsonify(test_cases)

if __name__ == "__main__":
    app.run(debug=True)