# Regras do repositório: branches, PRs e merges

Neste repositório, `dev` é a branch de integração e `main` é produção. A `main` só recebe código já validado na `dev`.

## Regras

1. **Feature e fix saem da `dev`.** Crie sua branch a partir da `dev` com o nome `feature/nome-da-tarefa` ou `fix/nome-do-bug`.
2. **PRs sempre apontam para a `dev`.** Todo merge de feature, fix ou hotfix entra primeiro na `dev`.
3. **A `main` recebe merges apenas a partir da `dev`.** Ninguém faz merge, push ou commit direto na `main`. Quando a `dev` estiver estável e pronta para produção, abrimos um PR de `dev` para `main`.
4. **Agrupamento de entregas.** Quando houver várias branches prontas para produção no mesmo dia, mergeie todas na `dev` primeiro e só depois abra um único PR de `dev` para `main`. Assim o pipeline de produção roda uma vez, em vez de uma vez por branch.
5. **Hotfixes.** Em caso de urgência, a branch `hotfix/descricao` sai da `main`, é mergeada na `main` e depois trazida de volta para a `dev`, para não perder a correção nas próximas entregas.

## Benefícios esperados

- Redução significativa dos minutos de pipeline consumidos.
- Menos deploys desnecessários em produção.
- A `main` fica sempre no estado validado e estável.

## Comandos

Começar uma tarefa:

```bash
git fetch origin
git switch dev
git pull --ff-only origin dev
git switch -c feature/nome-da-tarefa   # ou fix/nome-do-bug
```

Abrir o PR (sempre com a `dev` como base):

```bash
git push -u origin feature/nome-da-tarefa
gh pr create --base dev
```

Levar a `dev` para produção (um PR só, com as entregas do dia):

```bash
gh pr create --base main --head dev --title "Release AAAA-MM-DD"
```

Hotfix:

```bash
git fetch origin
git switch -c hotfix/descricao origin/main
# corrigir, commitar, enviar
gh pr create --base main
# depois do merge na main, trazer a correção de volta:
git switch -c chore/backmerge-hotfix origin/dev
git merge origin/main
git push -u origin chore/backmerge-hotfix
gh pr create --base dev
```

O hotfix só está concluído quando a correção estiver na `main` **e** na `dev`.
