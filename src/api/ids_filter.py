import json
import time
import requests

URL = "https://api.artic.edu/api/v1/artworks/search?"
headers = {'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_11_5) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/50.0.2661.102 Safari/537.36'}

query= {
    "query" : {
        "bool" : {
            "filter" : [
                {"term" : {"is_public_domain": True}},
                {"match": {"category_ids": "PC-831"}}
            ]
        }
    },
    "fields":["id"]
}

results = []
page = 1

while True:
    r = requests.post(URL, params={"page":page, "limit": 100}, headers=headers, json=query, timeout=30)
    r.raise_for_status()

    response = r.json()

    data=response.get("data")

    for artwork in data:
        artwork_id = artwork['id']
        results.append({"id": artwork_id})

    if page>=response["pagination"]["total_pages"]:
        break

    page+=1
    time.sleep(1)


with open("artworks-ids.json", "w", encoding="utf-8") as f:
    json.dump(results, f, ensure_ascii=False)
