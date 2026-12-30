# Como usar a documentação do domínio

Antes de mudar código ou conteúdo:

1. Leia [CONTEXT.md](../../CONTEXT.md) e use os termos dele em código, tela, issue e commit.
2. Leia as ADRs que tocam a área, em [docs/adr/](../adr/).
3. Se a mudança contraria uma ADR aceita, diga isso com o número dela. Não contorne em silêncio.

## ADR nova

Só para decisão difícil de desfazer, que surpreenderia quem lê depois e teve alternativa real. Copie o formato
das existentes: `status` (`proposed`, `accepted` ou `superseded`) e `date` no topo, a decisão como título, e no
corpo o porquê e o que foi descartado. Numere em sequência e acrescente a linha em
[arquitetura.md](../arquitetura.md).

Decisão aceita não se apaga. Uma nova a substitui, e a antiga passa a `superseded` com o link.

## Termo novo

Se o conceito não está no glossário, veja se você não inventou um sinônimo. Se for novo de verdade, acrescente.
