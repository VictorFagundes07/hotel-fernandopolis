# Hotel Fernandópolis

Landing page estática em português. [Abra o site publicado no GitHub Pages](https://victorfagundes07.github.io/hotel-fernandopolis/).

Para testar localmente, abra `index.html` no navegador ou sirva a pasta com `python -m http.server 8000` e acesse `http://localhost:8000`.

O conteúdo, as âncoras e os destinos externos estão em `index.html`. O cabeçalho e o mapa do site no rodapé dão acesso às seções. Os carrosséis de gastronomia e de academia e eventos aceitam gestos, setas visíveis e teclas de direção. As imagens continuam disponíveis para ampliação e a página respeita a preferência por movimento reduzido. O mapa interativo de localização é incorporado do Google Maps e depende de conexão.

A revisão se inspira na abertura em tela larga, na posição da reserva e no ritmo das seções do [Cancún Hotel Brasília](https://cancunhotelbrasilia.com.br/).

## Destinos

| Ação | Destino |
| --- | --- |
| Consultar datas e reservar | [Motor de reservas do hotel](https://fernandopolis.reservastrul.com.br/) |
| Falar com o hotel | [WhatsApp do hotel](https://wa.me/5517997378348?text=Ol%C3%A1) |
| Abrir localização | [Hotel Fernandópolis no Google Maps](https://maps.app.goo.gl/uKaxDVKJzKPFpViq8) |
| Ver o perfil | [Instagram do Hotel Fernandópolis](https://www.instagram.com/hotelfernandopolis/) |
| Ligar para a recepção | [(17) 3348-1940](tel:+551733481940) |
| Escrever para reservas | [E-mail da central](mailto:reservas@hotelfernandopolis.com) |

O WhatsApp principal vem da bio do hotel. O motor de reservas publica o mapa e o e-mail, e a Prefeitura confirma o telefone da recepção, o endereço e as comodidades. [Perfil oficial do hotel](https://www.instagram.com/hotelfernandopolis/) · [Motor de reservas](https://fernandopolis.reservastrul.com.br/) · [Turismo de Fernandópolis](https://turismofernandopolis.com.br/estadias/hotel/hotel-fernandopolis)

A seção Contato reúne esses canais. Os ícones de WhatsApp e Instagram foram reaproveitados de `Maresias Barbearia/assets/icons`.

## Imagens

- As 11 imagens de ambientes foram fornecidas para o projeto e estão em `assets/images` no formato WebP. A recepção tem uma variante de 640 px para telas menores.
- O logotipo vem do motor de reservas e o monograma do ícone vem da imagem pública do perfil. [Motor de reservas do hotel](https://fernandopolis.reservastrul.com.br/) · [Instagram](https://www.instagram.com/hotelfernandopolis/)

As fotos e as fontes são servidas pelo site. Ao trocar o domínio de publicação, atualize os endereços em `canonical`, `og:url` e `og:image` no HTML.

## Verificação

Os verificadores de layout da habilidade `design-taste-frontend` retornaram `GATE: ERROR` antes da inspeção em navegador. A página foi verificada de forma independente no Chromium a 320, 390, 768, 1024 e 1440 px. Os testes conferiram as imagens, as fontes, as âncoras, o menu móvel, a galeria, o foco por teclado, o movimento reduzido e a navegação sem JavaScript.
