import json
import time
import requests
from src.utils.progressbar import progressBar
import os


URL = "https://openaccess-api.clevelandart.org/api/artworks/"
headers = {'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_11_5) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/50.0.2661.102 Safari/537.36'}


def extract(data):
    try:
        alt_title = data['title_in_original_language']
    except KeyError:
        alt_title = None

    try:
        measurements = data['measurements']
    except KeyError:
        measurements = None

    alt_images = []
    for alt_image in data['alternate_images']:
        try:
            alt_images.append({
                "url": alt_image["web"]["url"],
                "width": alt_image["web"]["width"], 
                "height": alt_image["web"]["height"], 
            })
        except KeyError:
            pass

    return {
        "id": data['id'],
        "title": data['title'],
        "accession_number": data['accession_number'],
        "tombstone": data['tombstone'],
        "title_in_original_language": alt_title,
        "creation_date": data["creation_date"],
        "creation_date_earliest": data["creation_date_earliest"],
        "creation_date_latest": data["creation_date_latest"],
        "creators": list(map(lambda e: e['description'],data["creators"])),
        "culture": data["culture"],
        "technique": data["technique"],
        "support_materials": data["support_materials"],
        "measurements": measurements,
        "inscriptions": data["inscriptions"],
        "find_spot": data["find_spot"],
        "related_works":data["related_works"],
        "did_you_know": data["did_you_know"],
        "early_education_description": data["early_education_description"],
        "description": data["description"],
        "image": {"url": data["images"]["web"]["url"],
                  "width": data["images"]["web"]["width"], 
                  "height": data["images"]["web"]["height"]},
        "alternate_images": alt_images
    }

filePathRead = 'src/data/artworks-ids.json'
filePathWrite = 'src/data/artworks.json'


if not os.path.exists(filePathWrite) or os.path.getsize(filePathWrite)== 0:   
    with open(filePathWrite, 'w') as f:
        f.write('[\n]')

done = set()
with open(filePathWrite, 'r', encoding='utf-8') as f:
    json_data = json.load(f)
    for element in json_data:
        done.add(element['id'])


with open(filePathWrite, 'r+b') as f_write:
    with open(filePathRead, 'r') as f_read:
        artworks_ids = json.load(f_read)
        primo=True
        try:
            for (i, artwork) in enumerate(artworks_ids):
                id=artwork['id']
                if id not in done:
                    artwork_url = URL+str(id)

                    print('request ready')
                    r = requests.get(artwork_url, headers=headers, timeout=30)
                    r.raise_for_status()
                    print('request done')

                    response = r.json()
                    artwork = extract(response['data'])

                    f_write.seek(-1, os.SEEK_END)
                    if primo:
                        f_write.write(json.dumps(artwork, ensure_ascii=False, separators=(",", ":"), indent=2).encode('utf-8')+b'\n]')
                    else:
                        f_write.write(b',\n'+json.dumps(artwork, ensure_ascii=False, separators=(",", ":"), indent=2).encode('utf-8')+b'\n]')
                    time.sleep(0.5)
                progressBar(i+1,len(artworks_ids),20)
                primo = False
        except Exception as message:
            print(message)
        finally:
            f_write.close()
                




