#!/usr/bin/env python3
"""
run.py - Servidor local para o site "Feliz Aniversário, Mamãe".

Por que este script existe:
    O comando `py -m http.server 8000` é bloqueado pelo firewall corporativo,
    porque o http.server padrao escuta em 0.0.0.0 (todas as interfaces de rede)
    e usa uma porta fixa. Este script resolve isso:
      - escuta APENAS em 127.0.0.1 (loopback), que o firewall nao filtra;
      - deixa o sistema escolher uma porta livre automaticamente;
      - abre o navegador sozinho no endereco certo.

Como usar:
    py run.py
    (ou duplo clique no arquivo, ou: python run.py)

    Para encerrar o servidor: Ctrl + C
"""

import http.server
import os
import sys
import webbrowser

# Escuta somente no loopback -> nao passa pelo filtro do firewall e nao mostra
# o prompt "Permitir acesso?" do Windows Defender Firewall.
HOST = "127.0.0.1"

# Porta 0 = o sistema operacional escolhe uma porta livre automaticamente,
# evitando a porta 8000 (bloqueada) e o erro de "porta ja em uso".
PORT = 0


def main():
    # Serve sempre a pasta onde este script esta, independente de onde foi chamado.
    project_dir = os.path.dirname(os.path.abspath(__file__))
    os.chdir(project_dir)

    handler = http.server.SimpleHTTPRequestHandler

    with http.server.HTTPServer((HOST, PORT), handler) as httpd:
        port = httpd.server_address[1]
        url = f"http://{HOST}:{port}/index.html"

        print("=" * 50)
        print(" Site 'Feliz Aniversario, Mamae' rodando!")
        print(f" Endereco: {url}")
        print(" Para encerrar: Ctrl + C")
        print("=" * 50)

        # Abre o navegador padrao automaticamente.
        webbrowser.open(url)

        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nServidor encerrado. Ate mais! ❤️")
            httpd.server_close()
            sys.exit(0)


if __name__ == "__main__":
    main()
