#!/usr/bin/env python3
"""Escreve no HTML (sem depender de JavaScript) o cardápio, os depoimentos e os dados da loja.

Por quê: buscadores e leitores de página que não rodam JavaScript precisam ver os produtos,
o endereço, os horários e o contato. O loja.js continua funcionando por cima (sacola, filtros).

Uso: python3 ferramentas/gerar_estatico.py   (rode sempre que mudar site/menu.json ou site/conteudo.json)
"""
import html, json, re
from pathlib import Path

SITE = Path(__file__).resolve().parent.parent / "site"
menu = json.loads((SITE / "menu.json").read_text(encoding="utf-8"))
conteudo = json.loads((SITE / "conteudo.json").read_text(encoding="utf-8"))
store = menu["store"]
e = lambda s: html.escape(str(s), quote=True)


def dinheiro(v):
    if not v:
        return "Sob consulta"
    s = f"{v:,.2f}".replace(",", "X").replace(".", ",").replace("X", ".")
    return "R$\u00a0" + s


def svg(n):
    return f'<svg class="ic" aria-hidden="true"><use href="#i-{n}"/></svg>'


def icone(t):
    if re.search(r"congelad", t, re.I):
        return "gelo"
    if re.search(r"assar|assad|forno|frit", t, re.I):
        return "forno"
    if re.search(r"\d", t):
        return "caixa"
    return "estrela"


def cartao(p, pagina_so_cardapio):
    partes = [x for parte in p["unitInfo"].split(" · ") for x in parte.split(", ")]
    chips = "".join(f"<li>{svg(icone(x))}{e(x[:1].upper() + x[1:])}</li>" for x in partes)
    chips += f'<li class="sg">{svg("semgluten")}Sem glúten</li>'
    textos = [p.get("description"), p.get("ingredients"),
              p.get("prepAirFryer") and "Air fryer • " + p["prepAirFryer"], p.get("prepForno")]
    detalhes = "".join(f"<p>{e(t)}</p>" for t in textos if t)
    titulo = ' role="heading" aria-level="2"' if pagina_so_cardapio else ""
    return (f'<article data-id="{e(p["id"])}"><img loading="lazy" decoding="async" width="480" height="480" '
            f'src="{e(p["image"])}.webp" alt="{e(p.get("imageAlt") or p["name"])}">'
            f'<h3{titulo}>{e(p["name"])}</h3><ul class="info">{chips}</ul>'
            f'<details><summary>Ingredientes e preparo</summary>{detalhes}</details>'
            f'<div class="row"><strong>{dinheiro(p["price"])}</strong>'
            f'<a class="add-sem-js" href="{e(store["whatsappMessageHref"])}">Pedir no WhatsApp</a></div></article>')


def falas():
    out = []
    for d in conteudo["depoimentos"]:
        out.append(f'<blockquote><p>“{e(d["texto"])}”</p><cite data-i="{e(d["nome"][0])}">{e(d["nome"])}'
                   + (f'<span>{e(d["onde"])}</span>' if d.get("onde") else "") + "</cite></blockquote>")
    return "\n".join(out)


def horarios():
    return "<br>".join(f'{e(h["days"])}: {e(h["time"])}' for h in store["hours"]) + "<br>Domingo: fechado"


def trocar(texto, nome, novo):
    a, b = f"<!--gerado:{nome}-->", f"<!--/gerado:{nome}-->"
    if a not in texto:
        return texto
    return re.sub(re.escape(a) + ".*?" + re.escape(b), lambda _: a + novo + b, texto, flags=re.S)


for nome in ["index.html", "cardapio.html"]:
    arq = SITE / nome
    t = arq.read_text(encoding="utf-8")
    so_cardapio = nome == "cardapio.html"
    itens = [p for p in menu["items"] if p.get("active") and p["category"] != "combo"]
    t = trocar(t, "cards", "".join(cartao(p, so_cardapio) for p in itens))
    t = trocar(t, "depoimentos", falas())
    t = trocar(t, "endereco", e(store["address"]))
    t = trocar(t, "horarios", horarios())
    arq.write_text(t, encoding="utf-8")
    print("ok", nome, len(itens), "produtos,", len(conteudo["depoimentos"]), "depoimentos")
