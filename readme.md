# Readly Shop

Site estático de www.readlyshop.com, publicado na Vercel.

- `index.html`: home com busca e vitrine
- `codigo-divino/`: página de venda do Código Divino
- `privacidad/`: política de privacidade. Atualize quando entrar ferramenta que colete dados.

## Adicionar um e-book

1. Crie a pasta do produto na raiz, com um `index.html`. O nome da pasta vira o endereço.
2. Coloque a capa em `img/<produto>/`.
3. Copie um `<li>` da lista em `index.html` e troque link, capa, título, descrição, preço, `data-tema` e `data-busca`.
4. Inclua o endereço em `sitemap.xml`.

O preço aparece na home e na página do produto. Ao mudar, altere nos dois lugares.

A home se ajusta sozinha: com um título, ele aparece em destaque; com dois temas ou mais, surge o filtro; com quatro títulos ou mais, as capas aparecem abaixo da busca.
