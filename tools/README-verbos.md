# Como a lista de verbos (public/verbos.txt) foi feita

Fonte: léxico MorphoBr (https://github.com/LR-POR/MorphoBr), licença Apache 2.0.

Entra na lista (palavras do public/palavras.txt, sem acento):
- formas que no léxico só aparecem como verbo (não como substantivo, adjetivo ou advérbio);
- infinitivos cujo gerúndio é comum no dicionário (falar, poder, olhar...);
- gerúndios (correndo, fazendo...);
- uma lista curta de formas muito comuns cujo substantivo igual é raro (tinha, fez, deu, foi...).

Fica de fora (continua valendo): palavras que também são substantivo/adjetivo comuns
(casa, jogo, canto, feito, cansado), preposições/pronomes que coincidem com verbos
(entre, desde, dele, pois, esta) e alguns nomes próprios.

`verbos_base.py` é o primeiro passo (verbo-only); as regras extras e as listas manuais
estão descritas acima. Ajustes finos: edite public/verbos.txt direto (uma palavra por linha).

## Verbos que faltavam no MorphoBr (dez/2026)

Verbos mais novos (renderizar, formatar, recadastrar, zerar, reconectar, equalizar...) não estão no
léxico, então as conjugações passavam. Regra extra: para cada infinitivo (-ar/-er/-ir) do palavras.txt,
gera as conjugações regulares (menos os particípios, que continuam valendo como adjetivo) e entram as
que existem no palavras.txt e não são substantivo/adjetivo no MorphoBr. Tirados à mão os falsos
positivos (infarte, disso, entre, servais, sample...) e as formas em -ares/-eres/-ires que parecem
plural de substantivo (só entram se o verbo tem várias outras conjugações no dicionário). +620 formas.
