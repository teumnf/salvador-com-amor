# Site Salvador Com Amor

Site estático (HTML, CSS e JavaScript puros), pronto para o GitHub Pages. Não precisa instalar nada.

## O que tem na pasta

- `index.html`: a página inteira (textos, seções e carrossel)
- `styles.css`: o visual (cores, fontes e espaçamentos ficam no começo do arquivo)
- `script.js`: menu do celular, copiar PIX, ampliar QR Code, carrossel de fotos e contador de tempo
- `assets/images/`: todas as imagens do site

Para ver no seu computador, basta dar dois cliques no `index.html`.

## Publicar no GitHub Pages

1. No GitHub, crie um repositório **público** (por exemplo, `salvador-com-amor`).
2. Envie **o conteúdo desta pasta** para a raiz do repositório (pelo GitHub Desktop: *File > Add local repository*, faça o *Commit* e clique em *Publish repository*; ou pelo site: *Add file > Upload files*).
3. No repositório, abra *Settings > Pages*, em *Source* escolha *Deploy from a branch*, branch `main` e pasta `/ (root)`, e clique em *Save*.
4. Em alguns minutos o site abre em `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/`.

## Ligar o domínio comprado

1. No GitHub: *Settings > Pages > Custom domain*, digite o domínio (por exemplo, `salvadorcomamor.org`) e clique em *Save*. Isso cria o arquivo `CNAME` no repositório. Faça isso **antes** de mexer no DNS.
2. No site onde comprou o domínio, abra a área de DNS e crie:
   - 4 registros **A** para o domínio principal (`@`), com estes valores: `185.199.108.153`, `185.199.109.153`, `185.199.110.153` e `185.199.111.153`
   - 1 registro **CNAME** para `www`, apontando para `SEU-USUARIO.github.io`
   - Se já existir algum registro padrão do provedor para `@` ou `www`, remova antes.
3. Aguarde a propagação (pode levar até 24 horas) e marque *Enforce HTTPS* em *Settings > Pages*.
4. Depois, no `index.html`, procure por `INSERIR-DOMINIO`, remova as marcas de comentário (`<!--` e `-->`) das duas linhas indicadas (endereço canônico e imagem de compartilhamento) e troque pelo seu endereço. Para a imagem de compartilhamento, adicione `assets/images/og.jpg` (1200x630).

## Como atualizar

- **Números** (54+ ações e 150+ voluntários): procure `NÚMEROS` e `NÚMERO DE AÇÕES` no `index.html`. O tempo de projeto (anos, meses e dias) se atualiza sozinho a partir de 01/06/2022.
- **Fotos do carrossel**: coloque a foto em `assets/images/acoes/`, copie um bloco `<figure class="slide">` e uma bolinha em `c-dots` no `index.html`. As miniaturas `-bg` (64 px) formam o fundo desfocado.
- **Foto do topo e das ações de alimentos e de crianças**: basta salvar `hero.webp`, `alimentos.webp` e `criancas.webp` em `assets/images/`. Enquanto os arquivos não existirem, o site mostra o fundo da marca.
- **Coordenadores e Instagram**: seção `coordenacao` do `index.html`.
- **Parceiros**: seção `parceiros`; copie um `<li>` e troque a logo, o nome e o link.
- **PIX e QR Code**: seção `doe` e o arquivo `assets/images/qrcode-pix.png`.

## Cuidados

- O repositório é público no plano gratuito, então tudo o que está no site (inclusive o PIX e os Instagrams) fica visível.
- Confirme a autorização de imagem de todas as pessoas que aparecem nas fotos, especialmente crianças, idosos e pessoas em situação de rua.
- As fontes vêm do Google Fonts, então o site precisa de internet para aparecer com a tipografia completa.

## Segurança aplicada

- O site é estático: não tem banco de dados, chaves de API, autenticação, contas, cookies de sessão, formulários, uploads ou endpoints próprios. As proteções específicas para esses recursos não se aplicam.
- HTTPS obrigatório está ativado no GitHub Pages. A política CSP limita scripts ao código inline aprovado, imagens a arquivos locais/data URI e fontes ao Google Fonts. O hash da política deve ser atualizado se o script inline mudar.
- O repositório é público; o GitHub Secret Scanning e a proteção contra envio de segredos estão ativados. Nunca coloque chaves, senhas ou tokens no HTML, CSS, JavaScript ou histórico Git.
- O `.gitignore` exclui arquivos locais `.env*`, chaves privadas e `.DS_Store`. Isso evita envios acidentais, mas não torna segredos embutidos no código do navegador privados.
- Não há manifestos de dependências de pacotes para escanear. O GitHub Pages não permite configurar cabeçalhos HTTP arbitrários neste tipo de publicação; políticas que exigem cabeçalhos de resposta, como HSTS e proteção contra enquadramento, não podem ser definidas pelo site.
