import json
import os
import random
from flask import Flask, render_template

app = Flask(__name__)


with open(os.path.join(os.path.dirname(__file__), 'heroes.json')) as f:
    HEROES = json.load(f)

@app.route('/')
def index():
    heroes = HEROES.copy()
    random.shuffle(heroes)
    return render_template('index.html', heroes=heroes)

if __name__ == "__main__":
    app.run(debug=True)