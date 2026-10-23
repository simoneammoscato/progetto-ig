import json
import time
import requests
from src.utils.progressbar import progressBar


URL = "https://api.artic.edu/api/v1/artworks/"
headers = {'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_11_5) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/50.0.2661.102 Safari/537.36'}


def extract(data):
    return {
        "id": data['id'],
        "title": data['title'],
        "date_display": data['date_display'],
        "date_start": data['date_start'],
        "date_end": data['date_end'],
        "artist_display": data['artist_display'],
        "place_of_origin": data['place_of_origin'],
        "description" : data['description'],
        "dimensions": data['dimensions'],
        "medium_display": data['medium_display'],
        "edition": data['edition'],
        "alt_titles" : data['alt_titles'],
        "image_id" : data['image_id'],
        "technique_titles" : data['technique_titles'],
        "material_titles" : data['material_titles'],
        "style_titles" : data['style_titles'],
        "artist_titles" : data['artist_titles'],
    }

filePathRead = 'data/artworks-ids.json'
results = []

with open(filePathRead, 'r') as f:
    artworks_ids = json.load(f)
    for (i, artwork) in enumerate(artworks_ids):
        id=artwork['id']
        artwork_url = URL+str(id)

        r = requests.post(artwork_url, headers=headers, timeout=30)
        r.raise_for_status()

        response = r.json()
        artwork = extract(response['data'])
        results.append(artwork)
        progressBar(i+1,len(artworks_ids),20)

        time.sleep(1)

filePathWrite = 'data/artworks.json'

with open(filePathWrite, "w", encoding="utf-8") as f:
    json.dump(results, f, ensure_ascii=False, separators=(",", ":"), indent=2)


