import json 

with open('src/data/artworks.json', 'r', encoding='utf-8') as f:
  original_json = json.load(f)

filtered_json = {}

for artwork in original_json:
  filterd_artwork = {
    'title': artwork['title'],
    'culture': artwork['culture'],
    'technique': artwork['technique'],
    'find_spot': artwork['find_spot'],
    'did_you_know': artwork['did_you_know'],
    'description': artwork['description'],
    'early_education_description': artwork['early_education_description'],
  }

  if artwork['creator']:
    creator={'name':artwork['creator']['name']}
    filterd_artwork['creator'] = creator
  else:
    filterd_artwork['creator'] = None


  inscriptions = []
  for inscription in artwork['inscriptions']:
    inscriptions.append({
      'inscription': inscription['inscription'],
      'inscription_translation': inscription['inscription_translation']
    })

  filterd_artwork['inscriptions'] = inscriptions

  filtered_json[artwork['id']] = filterd_artwork

with open('src/data/localizableArtworks.json', 'r+b') as f:
  f.write(json.dumps(filtered_json,ensure_ascii=False,separators=(',',':'),indent=2).encode('utf-8'))
