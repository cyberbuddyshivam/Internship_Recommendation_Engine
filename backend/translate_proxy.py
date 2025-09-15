# backend/translate_proxy.py
from flask import Blueprint, request, jsonify
import requests

translate_bp = Blueprint('translate', __name__)
CACHE = {}
LIBRE_URL = 'http://localhost:5000/translate'  # LibreTranslate container

@translate_bp.route('/api/translate', methods=['POST'])
def translate_route():
    data = request.get_json() or {}
    source = data.get('source', 'en')
    target = data.get('target', 'hi')
    fmt = data.get('format', 'text')

    # single string
    if 'q' in data and isinstance(data['q'], str):
        text = data['q']
        key = (source, target, fmt, text)
        if key in CACHE:
            return jsonify({'translatedText': CACHE[key]})
        resp = requests.post(LIBRE_URL, json={ 'q': text, 'source': source, 'target': target, 'format': fmt }, timeout=15)
        translated = resp.json().get('translatedText')
        CACHE[key] = translated
        return jsonify({'translatedText': translated})

    # batch of strings
    if 'texts' in data and isinstance(data['texts'], list):
        texts = data['texts']
        out = []
        for text in texts:
            key = (source, target, fmt, text)
            if key in CACHE:
                out.append(CACHE[key])
                continue
            resp = requests.post(LIBRE_URL, json={ 'q': text, 'source': source, 'target': target, 'format': fmt }, timeout=15)
            translated = resp.json().get('translatedText')
            CACHE[key] = translated
            out.append(translated)
        return jsonify({'translations': out})

    return jsonify({'error': 'no q or texts provided'}), 400
