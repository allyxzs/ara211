#!/usr/bin/env python3
"""Gera logo.svg, print.png e demo.gif do ARA 211 (PIL, offline).

Reflete a UI real: grafite com ciano, cartão de perfil herói com capa,
avatar de iniciais e medidor de completude.
"""
import os

from PIL import Image, ImageDraw, ImageFont

RAIZ = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
ASSETS = os.path.join(RAIZ, "assets")
FONTE = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
FONTE_B = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"

FUNDO = (17, 21, 28)
VIDRO = (24, 34, 44)
BORDA = (34, 110, 130)
CIANO = (34, 211, 238)
TEXTO = (232, 246, 249)
SUAVE = (147, 167, 184)

SECOES = [("nome", 5, 5), ("título", 15, 15), ("resumo", 20, 20), ("foto", 10, 10),
          ("localização", 5, 5), ("habilidades", 15, 15), ("experiências", 20, 20),
          ("links", 5, 5), ("formação", 5, 5)]


def f(caminho, tamanho):
    return ImageFont.truetype(caminho, tamanho)


def cartao(d, caixa, raio=24):
    d.rounded_rectangle(caixa, radius=raio, fill=VIDRO, outline=BORDA, width=2)


def quadro(progresso=1.0, destaque=0):
    img = Image.new("RGB", (1200, 750), FUNDO)
    d = ImageDraw.Draw(img)
    d.ellipse([860, -280, 1440, 240], fill=(8, 51, 68))
    d.text((56, 34), "ARA 211 · LOCAL E PRIVADO · 127.0.0.1:2110", font=f(FONTE_B, 17), fill=SUAVE)
    d.text((56, 60), "Perfil Profissional", font=f(FONTE_B, 44), fill=TEXTO)
    # cartão herói
    cartao(d, [56, 136, 1144, 430], raio=28)
    for i in range(1088):
        t = i / 1088
        cor = (int(14 + (34 - 14) * t), int(42 + (211 - 42) * t), int(51 + (238 - 51) * t))
        d.line([56 + i, 136, 56 + i, 236], fill=cor)
    d.rounded_rectangle([56, 136, 1144, 430], radius=28, outline=BORDA, width=2)
    d.ellipse([96, 176, 214, 294], fill=(14, 42, 51), outline=CIANO, width=5)
    d.text((128, 208), "MD", font=f(FONTE_B, 44), fill=CIANO)
    d.text((96, 312), "Marina Duarte (fictícia)", font=f(FONTE_B, 34), fill=TEXTO)
    d.text((96, 356), "Analista de dados | automação e dashboards para varejo", font=f(FONTE, 21), fill=(200, 230, 238))
    d.text((96, 390), "Campinas, SP · híbrido", font=f(FONTE, 19), fill=SUAVE)
    # medidor
    d.text((880, 262), "COMPLETUDE", font=f(FONTE_B, 16), fill=SUAVE)
    nota = str(int(100 * progresso))
    d.text((1080 - d.textlength(nota, font=f(FONTE_B, 84)), 286), nota, font=f(FONTE_B, 84), fill=CIANO)
    d.rounded_rectangle([820, 388, 1088, 406], radius=9, fill=(30, 41, 59))
    d.rounded_rectangle([820, 388, 820 + int(268 * progresso), 406], radius=9, fill=CIANO)
    # pílulas de habilidades + seções
    x = 56
    for i, hab in enumerate(["Python", "SQL", "dashboards", "automação", "Excel avançado"]):
        largura = int(d.textlength(hab, font=f(FONTE, 18))) + 36
        d.rounded_rectangle([x, 458, x + largura, 500], radius=21,
                            fill=CIANO if i == destaque else VIDRO, outline=BORDA, width=2)
        d.text((x + 18, 468), hab, font=f(FONTE_B, 18), fill=(6, 34, 43) if i == destaque else TEXTO)
        x += largura + 12
    cartao(d, [56, 524, 1144, 706])
    for i, (nome, pontos, maximo) in enumerate(SECOES):
        col, lin = i % 3, i // 3
        x0, y0 = 92 + col * 360, 552 + lin * 52
        d.text((x0, y0), nome, font=f(FONTE, 18), fill=TEXTO)
        d.rounded_rectangle([x0 + 130, y0 + 4, x0 + 280, y0 + 18], radius=7, fill=(30, 41, 59))
        d.rounded_rectangle([x0 + 130, y0 + 4, x0 + int(130 + 150 * pontos / maximo * progresso), y0 + 18],
                            radius=7, fill=CIANO)
        d.text((x0 + 290, y0), f"{pontos}/{maximo}", font=f(FONTE, 16), fill=SUAVE)
    return img


def main():
    os.makedirs(ASSETS, exist_ok=True)
    with open(os.path.join(ASSETS, "logo.svg"), "w", encoding="utf-8") as fh:
        fh.write(
            '<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" viewBox="0 0 240 240">'
            '<rect width="240" height="240" rx="52" fill="#11151c"/>'
            '<circle cx="120" cy="96" r="42" fill="#0e2a33" stroke="#22d3ee" stroke-width="7"/>'
            '<path d="M48 202c14-40 40-56 72-56s58 16 72 56" fill="none" stroke="#22d3ee" '
            'stroke-width="14" stroke-linecap="round"/></svg>\n'
        )
    quadro(1.0, 0).save(os.path.join(ASSETS, "print.png"))
    quadros = [quadro(p / 10, min(4, p // 2)) for p in range(3, 11)]
    quadros += [quadro(1.0, 4)] * 4
    quadros[0].save(os.path.join(ASSETS, "demo.gif"), save_all=True,
                    append_images=quadros[1:], duration=220, loop=0)
    print("assets gerados: logo.svg, print.png, demo.gif")


if __name__ == "__main__":
    main()
