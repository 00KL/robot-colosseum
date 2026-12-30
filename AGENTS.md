---
description: Diretrizes de transparência visual e referências locais para o projeto Custom Arena.
---

# Regras do Projeto — Custom Arena

## Transparência sobre Conteúdo Não Visualizado ou Bloqueado
- Sempre que o usuário enviar um link, página web, imagem, modelo ou arquivo e você **não conseguir ver ou acessar** todo o conteúdo (por exemplo: bloqueio anti-bot/Cloudflare, ferramenta retornando apenas texto sem imagens, erro de rede ou formato não suportado), **comunique isso explicitamente e logo de cara**, antes de modelar, criar assets ou tomar decisões visuais baseadas apenas em texto.
- Deixe claro exatamente **o que você conseguiu ler** (ex.: apenas descrições em texto) e **o que não conseguiu ver** (ex.: imagens bloqueadas), oferecendo ao usuário a opção de salvar as referências localmente ou prosseguir apenas com base no texto.

## Imagens de Referência Locais
- Arquivos de referência visual baixados manualmente pelo usuário ficam em `tmp/reference/` (coberto por `tmp/` no `.gitignore`) e **nunca** devem ser versionados no Git.
