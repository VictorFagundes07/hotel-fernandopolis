# Hotel Fernandópolis

Site estático do [Hotel Fernandópolis](https://victorfagundes07.github.io/hotel-fernandopolis/) e do [Mediterrâneo Bistrô](https://victorfagundes07.github.io/hotel-fernandopolis/mediterraneo.html).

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

As fotos e as fontes são servidas pelo site. O arquivo `favicon.ico` contém o monograma em 16, 32, 48 e 96 px. As prévias de compartilhamento usam JPEG de 1200 × 630 px. A página inicial usa `og-image.jpg` e o restaurante usa `assets/images/og-bistro.jpg`.

## Novas páginas e mapa do site

O site não requer Node.js para funcionar. Para atualizar o mapa, use Node.js 22 ou superior na pasta do projeto, sem instalar pacotes.

1. Ao criar uma página, use o cabeçalho de `mediterraneo.html` como referência. Ajuste o título, a descrição, os caminhos e os textos alternativos. Use o mesmo endereço público em `canonical` e `og:url`. Para `eventos/index.html`, use o endereço terminado em `/eventos/`.
2. Execute `node _scripts/sitemap.mjs` depois de incluir, mover ou excluir páginas. O gerador percorre as subpastas públicas e ignora `404.html`, páginas com `noindex`, dependências e pastas iniciadas por ponto ou sublinhado.
3. Execute `node _scripts/sitemap.mjs --check` antes de publicar. O comando confere os endereços, a referência ao favicon, a imagem de compartilhamento e se o mapa está atualizado. Inclua o `sitemap.xml` gerado no mesmo commit das páginas.

A página `404.html` usa `<base href="/hotel-fernandopolis/">` para funcionar mesmo em rotas inexistentes com várias subpastas. Para testá-la, sirva o projeto nesse caminho. Ao mudar de domínio ou pasta, atualize a base da página de erro e os endereços absolutos em `canonical`, `og:url`, `og:image` e `twitter:image`. Gere o mapa novamente.

## Verificação

Os verificadores de layout da habilidade `design-taste-frontend` retornaram `GATE: ERROR` antes da inspeção em navegador. A página foi verificada de forma independente no Chromium a 320, 390, 768, 1024 e 1440 px. Os testes conferiram as imagens, as fontes, as âncoras, o menu móvel, a galeria, o foco por teclado, o movimento reduzido e a navegação sem JavaScript.
