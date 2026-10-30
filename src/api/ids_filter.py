import json
import time
import requests
from src.utils.progressbar import progressBar

URL = "https://openaccess-api.clevelandart.org/api/artworks/?"
headers = {'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_11_5) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/50.0.2661.102 Safari/537.36'}

params = {
    'highlight': '1',
    'cc0': True,
    'limit': 100,
    'skip': 0
}

results = []
page = 1
partial=0

while True:
    r = requests.get(URL, headers=headers, params=params, timeout=30)
    r.raise_for_status()

    response = r.json()

    data=response['data']

    for artwork in data:
        artwork_id = artwork['id']
        results.append({"id": artwork_id})
        partial+=1
        progressBar(partial,response['info']['total'], 20)


    if response['info']['total']<=params['skip']+params['limit']:
        break

    params['skip'] += 100
    time.sleep(1)

filePath = "src/data/artworks-ids.json"


with open(filePath, "w", encoding="utf-8") as f:
    json.dump(results, f, ensure_ascii=False)
