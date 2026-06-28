from flask import Flask, render_template, jsonify
import json

app = Flask(__name__)

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/api/alerts")
def get_alerts():
    with open("alerts.json", "r") as file:
        alerts = json.load(file)
    return jsonify(alerts)

if __name__ == "__main__":
    app.run(debug=True, port=5001)