# PDEQ: plataforma de Ciências da Natureza (IFMA Monte Castelo)

HTML, CSS e JavaScript puros, sem build. Abra index.html no navegador.

- app.js: `T` = temas por disciplina e ano; `D` = questões (q), flashcards (c), aulas (a), resultados (r) e revisão (box); `V` = uma função por aba.
- Os dados ficam no localStorage (chave pdeq2), só neste navegador.
- Interface em português do Brasil, responsiva, com modo escuro.

## Próximos passos
1. Separar os dados em arquivos JSON.
2. Login de professor e aluno e banco de dados compartilhado.
3. Turmas e relatórios por turma.
4. Conteúdo das aulas e mais questões, revisados pelos professores.
5. Mais simulações.

Dados de estudantes menores de idade exigem cuidado com a LGPD.

## Banco de dados (Supabase)
- config.js: URL e chave publishable do projeto. db.js: login e progresso (tabela `progresso`, criada com supabase.sql).
- app.js: a aba Conta (V.Conta) e a função save() enviam r e box para a nuvem.
- Nunca colocar chave secret ou service_role no código do site.
