import os
import time
import urllib.request
import json
import urllib.parse

# Lista de livros com múltiplos ISBNs possíveis (Novas edições de luxo e clássicas de luxo)
books = [
    {
        "key": "narnia",
        "isbns": ["9788578603120"],
        "title": "As Cronicas de Narnia Thomas Nelson"
    },
    {
        "key": "cristianismo",
        "isbns": ["9788578601775"],
        "title": "Cristianismo Puro e Simples Thomas Nelson"
    },
    {
        "key": "cartas",
        "isbns": ["9788578601843"],
        "title": "Cartas de um Diabo a seu Aprendiz Thomas Nelson"
    },
    {
        "key": "amores",
        "isbns": ["9788578601607"],
        "title": "Os Quatro Amores Thomas Nelson"
    },
    {
        "key": "gloria",
        "isbns": ["9788578600655"],
        "title": "O Peso da Gloria Thomas Nelson"
    },
    {
        "key": "abolicao",
        "isbns": ["9788578601898"],
        "title": "A Abolicao do Homem Thomas Nelson"
    }
]

headers = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/92.0.4515.159 Safari/537.36"
}

def isbn13_to_isbn10(isbn13):
    isbn13 = isbn13.replace("-", "").replace(" ", "")
    if len(isbn13) != 13:
        return None
    middle = isbn13[3:12]
    val = sum((10 - i) * int(x) for i, x in enumerate(middle))
    rem = val % 11
    chk = 11 - rem
    if chk == 10:
        chk_char = "X"
    elif chk == 11:
        chk_char = "0"
    else:
        chk_char = str(chk)
    return middle + chk_char

def download_image(url, output_path):
    req = urllib.request.Request(url, headers=headers)
    try:
        with urllib.request.urlopen(req, timeout=10) as response:
            data = response.read()
            # Se a imagem for minúscula (como a imagem vazia de 1x1 ou erros silenciosos), rejeita
            if len(data) < 2000:
                return False
            import hashlib
            img_hash = hashlib.md5(data).hexdigest()
            if img_hash == "33d5996f90019794880ea781d16a2faa":
                print("  [Aviso] Imagem rejeitada: Placeholder da Amazon detectado.")
                return False
            with open(output_path, 'wb') as out_file:
                out_file.write(data)
        print(f"  [OK] Imagem salva em {output_path} ({len(data)} bytes)")
        return True
    except Exception as e:
        print(f"  [Erro] Falha ao baixar de {url}: {e}")
        return False

def try_open_library(isbn, output_path):
    print(f"  Tentando Open Library para ISBN {isbn}...")
    url = f"https://covers.openlibrary.org/b/isbn/{isbn}-L.jpg"
    return download_image(url, output_path)

def try_amazon(isbn, output_path):
    isbn10 = isbn13_to_isbn10(isbn)
    if not isbn10:
        return False
    print(f"  Tentando Amazon para ISBN-10 {isbn10} (ISBN-13: {isbn})...")
    url = f"https://images-na.ssl-images-amazon.com/images/P/{isbn10}.01.LZZZZZZZ.jpg"
    return download_image(url, output_path)

def try_google_books(isbn, title, output_path):
    print(f"  Tentando Google Books API...")
    # Tenta por ISBN
    url = f"https://www.googleapis.com/books/v1/volumes?q=isbn:{isbn}"
    req = urllib.request.Request(url, headers=headers)
    try:
        with urllib.request.urlopen(req, timeout=10) as response:
            data = json.loads(response.read().decode('utf-8'))
            if "items" in data:
                volume_info = data["items"][0]["volumeInfo"]
                if "imageLinks" in volume_info:
                    img_url = volume_info["imageLinks"].get("thumbnail") or volume_info["imageLinks"].get("smallThumbnail")
                    if img_url:
                        img_url = img_url.replace("http://", "https://").replace("zoom=1", "zoom=2")
                        return download_image(img_url, output_path)
    except Exception as e:
        print(f"  [Aviso] Google Books ISBN falhou: {e}")

    # Delay antes do fallback por título para evitar rate limit
    time.sleep(2)
    
    # Tenta por Título
    query = urllib.parse.quote(title)
    url = f"https://www.googleapis.com/books/v1/volumes?q={query}"
    req = urllib.request.Request(url, headers=headers)
    try:
        with urllib.request.urlopen(req, timeout=10) as response:
            data = json.loads(response.read().decode('utf-8'))
            if "items" in data:
                for item in data["items"]:
                    volume_info = item["volumeInfo"]
                    authors = volume_info.get("authors", [])
                    is_lewis = any("Lewis" in author for author in authors)
                    if "imageLinks" in volume_info and is_lewis:
                        img_url = volume_info["imageLinks"].get("thumbnail") or volume_info["imageLinks"].get("smallThumbnail")
                        if img_url:
                            img_url = img_url.replace("http://", "https://").replace("zoom=1", "zoom=2")
                            return download_image(img_url, output_path)
    except Exception as e:
        print(f"  [Aviso] Google Books Título falhou: {e}")
        
    return False

# Garantir pasta assets
os.makedirs("assets", exist_ok=True)

for book in books:
    key = book["key"]
    title = book["title"]
    output_path = f"assets/capa-{key}.jpg"
    success = False
    
    print(f"\nObtendo capa para '{title}'...")
    
    # Tenta os ISBNs um por um
    for isbn in book["isbns"]:
        # 1. Tenta Amazon (Costuma ser o mais estável e completo para capas de e-commerce)
        if try_amazon(isbn, output_path):
            success = True
            break
            
        # 2. Tenta Open Library
        if try_open_library(isbn, output_path):
            success = True
            break
            
        # 3. Tenta Google Books API (com pequeno delay)
        time.sleep(2)
        if try_google_books(isbn, title, output_path):
            success = True
            break
            
    if success:
        print(f"-> Sucesso para '{title}'!")
    else:
        print(f"-> [FALHA] Não foi possível obter capa para '{title}'")

print("\nProcessamento finalizado.")
