~version: "2.1"

# Defino para qué páginas se generará la previsualización y para cuales no. En este caso filtro solo los Articulos que detecto por contener esta metaetiqueta
?exists: /html/head/meta[@property="article:published_time"]

# Defino los elementos esenciales/obligatorios del articulo
body: //main
title: //h1[1]
author: //div[has-class("author-content")]

# Combino los subtitulos si tiene mas de uno
@replace_tag(<i>): //div[has-class("subtitles")]

# Recupero la foto de portada a traves de su metaetiqueta
$cover_meta: //meta[@itemprop="thumbnailUrl"]
# Convierto la etiqueta <meta> en <img> y copio su contenido a @src
@set_attr(src, $cover_meta/@content): $cover_meta
# Asigno la nueva etiqueta creada <img> como foto de portada
@replace_tag(<img>): $cover_meta
cover: $cover_meta


# Elimino la etiqueta temática de la cabecera
@remove: $body//div[has-class("info")]

# Elimino el pie de video/foto
@remove: $body//figcaption

# Elimino el autor/fecha//hora que aparece duplicado
@remove: $body//footer

# Elimino la nube de etiquetas de temas relacionados
@remove: $body//aside[has-class("tags-molecule")]

# Elimino los minibloques de noticias relacionadas
@remove: $body//aside[has-class("related-atom")]
@remove: $body//div[has-class("bbnx-related-news")]
@remove: $body//div[has-class("recirculation")]

