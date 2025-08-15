from flask import Flask, request, jsonify
from flask_cors import CORS
import pandas as pd
import pickle

app = Flask(__name__)
CORS(app)

model = pickle.load(open('model/sentiment_model.pkl', 'rb'))
vectorizer = pickle.load(open('model/tfidf_vectorizer.pkl', 'rb'))

@app.route('/analyze', methods=['POST'])
def analyze():
    file = request.files['file']
    df = pd.read_csv(file, encoding='ISO-8859-1')
    
    reviews = df['review'].astype(str)
    X = vectorizer.transform(reviews)
    predictions = model.predict(X)
    
    df['sentiment'] = predictions

    sentiment_counts = {
    'positive': int((df['sentiment'] == 'positive').sum()),
    'negative': int((df['sentiment'] == 'negative').sum()),
    'neutral': int((df['sentiment'] == 'neutral').sum())
}
    
    insights = {
        "sentiment_distribution": sentiment_counts,
        "negative_focus": df[df['sentiment'] == 'negative']['review'].head(10).tolist(),
        "positive_strength": df[df['sentiment'] == 'positive']['review'].head(10).tolist()
    }
    return jsonify(insights)

if __name__ == '__main__':
    app.run(debug=True)
