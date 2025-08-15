import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
import pickle

df = pd.read_csv('sample_reviews.csv', encoding='ISO-8859-1', names=['sentiment', 'id', 'date', 'query', 'user', 'text'])
df['sentiment'] = df['sentiment'].replace({0: 'negative', 2: 'neutral', 4: 'positive'})

X = df['text']
y = df['sentiment']

tfidf = TfidfVectorizer(stop_words='english', max_features=10000)
X_vec = tfidf.fit_transform(X)

model = LogisticRegression(max_iter=200)
model.fit(X_vec, y)

with open("model/sentiment_model.pkl", "wb") as f:
    pickle.dump(model, f)

with open("model/tfidf_vectorizer.pkl", "wb") as f:
    pickle.dump(tfidf, f)

print("Model training complete and saved.")
