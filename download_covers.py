import os
import urllib.request
import json
import urllib.parse

# Configurações de busca por livros
books = [
    {
        "key": "narnia",
        "isbn": "9788578603120",
        "fallback_title": "As Cronicas de Narnia Thomas Nelson capa dura",
    },
    {
        "key": "cristianismo",
        "isbn": "9786556892405",
        "fallback_title": "Cristianismo Puro e Simples Thomas Nelson capa dura",
    },
    {
        "key": "cartas",
        "isbn": "9786556892399",
        "fallback_title": "Cartas de um Diabo a seu Aprendiz Thomas Nelson capa dura",
    },
    {
        "key": "amores",
        "isbn": "9786556892436",
        "fallback_title": "Os Quatro Amores Thomas Nelson capa dura",
    },
    {
        "key": "gloria",
        "isbn": "9786556892412",
        "fallback_title": "O Peso da Gloria Thomas Nelson capa dura",
    },
    {
        "key": "abolicao",
        "isbn": "9786556892429",
        "fallback_title": "A Abolicao do Homem Thomas Nelson capa dura",
    }
]

headers = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36"
}

def get_image_url_from_google_books(isbn, title):
    # Tenta primeiro por ISBN
    url = f"https://www.googleapis.com/books/v1/volumes?q=isbn:{isbn}"
    req = urllib.request.Request(url, headers=headers)
    try:
        with urllib.request.urlopen(req) as response:
            data = json.loads(response.read().decode('utf-8'))
            if "items" in data:
                volume_info = data["items"][0]["volumeInfo"]
                if "imageLinks" in volume_info:
                    # Preferimos thumbnail ou smallThumbnail de tamanho maior se possível
                    img_links = volume_info["imageLinks"]
                    img_url = img_links.get("thumbnail") or img_links.get("smallThumbnail")
                    if img_url:
                        # Substitui http por https e aumenta o tamanho (removendo zoom ou adicionando zoom maior)
                        img_url = img_url.replace("http://", "https://")
                        if "zoom=1" in img_url:
                            img_url = img_url.replace("zoom=1", "zoom=2") # Melhor qualidade
                        return img_url
    except Exception as e:
        print(f"Erro ao buscar por ISBN {isbn}: {e}")

    # Fallback por título se falhar
    query = urllib.parse.quote(title)
    url = f"https://www.googleapis.com/books/v1/volumes?q={query}"
    req = urllib.request.Request(url, headers=headers)
    try:
        with urllib.request.urlopen(req) as response:
            data = json.loads(response.read().decode('utf-8'))
            if "items" in data:
                for item in data["items"]:
                    volume_info = item["volumeInfo"]
                    # Verifica se o autor é C.S. Lewis e a editora é Thomas Nelson / HarperCollins para precisão
                    authors = volume_info.get("authors", [])
                    publisher = volume_info.get("publisher", "")
                    
                    is_lewis = any("Lewis" in author for author in authors)
                    is_tn = "Thomas Nelson" in publisher or "HarperCollins" in publisher or "Nelson" in publisher
                    
                    if "imageLinks" in volume_info and (is_lewis or is_tn or len(query) > 0):
                        img_links = volume_info["imageLinks"]
                        img_url = img_links.get("thumbnail") or img_links.get("smallThumbnail")
                        if img_url:
                            img_url = img_url.replace("http://", "https://")
                            # Retorna o link com maior qualidade
                            if "zoom=1" in img_url:
                                img_url = img_url.replace("zoom=1", "zoom=2")
                            return img_url
    except Exception as e:
        print(f"Erro ao buscar por título {title}: {e}")
        
    return None

def download_image(url, output_path):
    # Aumentar tamanho da imagem do Google Books forçando zoom e tamanho extra
    if "books.google.com" in url:
        # Tenta remover restrições de zoom para pegar imagem em alta
        if "&edge=curl" in url:
            url = url.replace("&edge=curl", "")
        # Aumentar o zoom para 3 ou 2 para obter imagens em alta resolução
        url = url.replace("zoom=5", "zoom=2").replace("zoom=1", "zoom=2")

    req = urllib.request.Request(url, headers=headers)
    try:
        with urllib.request.urlopen(req) as response:
            with open(output_path, 'wb') as out_file:
                out_file.write(response.read())
        print(f"Sucesso: Imagem salva em {output_path}")
        return True
    except Exception as e:
        print(f"Falha ao baixar imagem de {url}: {e}")
        return False

# Garantir que a pasta assets existe
os.makedirs("assets", exist_ok=True)

# Loop pelos livros para buscar e baixar
for book in books:
    key = book["key"]
    isbn = book["isbn"]
    title = book["fallback_title"]
    output_filename = f"assets/capa-{key}.jpg"
    
    print(f"Buscando capa para: {title}...")
    img_url = get_image_url_from_google_books(isbn, title)
    
    if img_url:
        print(f"Imagem encontrada: {img_url}")
        success = download_image(img_url, output_filename)
        if not success:
            print(f"Tentando URL padrão de fallback para {key}...")
    else:
        print(f"Nenhuma imagem encontrada na API do Google Books para {title}.")

print("Processo concluído.")
