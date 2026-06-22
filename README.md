# 🌸 Feliz Aniversário, Mamãe

Site de homenagem cinematográfica de aniversário, feito com **HTML, CSS e JavaScript** puros (sem dependências).

## ✨ Funcionalidades

- Loader cinematográfico de abertura
- Intro com efeito de máquina de escrever
- Hero com efeito flutuante e parallax
- Contador de tempo (anos, meses, dias, horas)
- Slideshow de fotos com efeito Ken Burns
- Chuva infinita de pétalas 🌸
- Flores que seguem o cursor
- Corações que explodem ao clicar ❤️
- Carta final com estrelas e fogos de brilho
- Música de fundo com botão flutuante

## 📁 Estrutura

```
siteniv/
├── index.html   → estrutura e conteúdo
├── style.css    → estilos e animações
├── script.js    → efeitos e interações
└── run.py       → servidor local opcional
```

## ▶️ Como rodar

**Opção 1 — Direto no navegador:** dê um duplo clique em `index.html`.

**Opção 2 — Servidor local (recomendado para a música):**

```bash
py run.py
```

O `run.py` escolhe uma porta livre automaticamente, escuta apenas em `127.0.0.1`
(loopback, sem bloqueio de firewall) e abre o navegador sozinho. Para encerrar: `Ctrl + C`.

## 🛠️ Personalização

1. **Data de aniversário** → em `script.js`, ajuste a variável `birthDate`.
2. **Música** → adicione o arquivo em `assets/musica.mp3`.
3. **Fotos** → troque os `src` das imagens (`.featured-photo` e `.slide`) pelas fotos reais.
4. **Textos** → edite as mensagens diretamente no `index.html`.

---

Feito com ❤️
