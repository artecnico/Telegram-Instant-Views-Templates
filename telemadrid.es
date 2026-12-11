~version: "2.1"

# Define para qué páginas se generará la previsualización y para cuales no. En este caso filtra solo los Articulos -que detecta por contener esta metaetiqueta-
?exists: /html/head/meta[@property="article:published_time"]

# Define los elementos esenciales/obligatorios del articulo
body: //main
title: //h1[1]
author: //div[has-class("author-content")]

# SUBTITULOS:
# Envuelve el texto interno de cada H2 en cursiva
@wrap_inner(<i>): //h2[has-class("subtitle-atom")]
# Convierte cada H2 en un elemento de lista <li>
@replace_tag(<li>): $@
# 3. Agrupa los <li> en una lista
@wrap(<ul>): $@

# FOTO DE PORTADA
# Recupera la foto de portada a traves de su metaetiqueta
$cover_meta: //meta[@itemprop="thumbnailUrl"]
# Convierte la etiqueta <meta> en <img> y copia su contenido a @src
@set_attr(src, $cover_meta/@content): $cover_meta
# Asigna la nueva etiqueta creada <img> como foto de portada
@replace_tag(<img>): $cover_meta
cover: $cover_meta

# LIMPIEZA
# Elimina la etiqueta temática de la cabecera
@remove: $body//div[has-class("info")]
# Elimina el pie de video/foto
@remove: $body//figcaption
# Elimina el autor/fecha//hora que aparece duplicado
@remove: $body//footer
# Elimina la nube de etiquetas de temas relacionados
@remove: $body//aside[has-class("tags-molecule")]
# Elimina los minibloques de noticias relacionadas
@remove: $body//aside[has-class("related-atom")]
@remove: $body//div[has-class("bbnx-related-news")]
@remove: $body//div[has-class("recirculation")]

