# Bilheteria concorrente

Link do Vídeo: https://drive.google.com/file/d/1J72SvHjaGOcku55go4Xdm9TRXYsi_QzB/view?usp=sharing

Projeto final de Paradigmas de Linguagens de Programação. Enunciado completo no Blackboard.

Os arquivos de `src/` que vocês escrevem já existem, vazios; o `tipos.ts` e o `servidor.ts` vêm prontos. O que vai em cada um está no passo
indicado do enunciado:

| Arquivo | Passo do enunciado |
| :--- | :--- |
| `src/tipos.ts` (pronto) | 1: os tipos |
| `src/regras.ts` | 2: meia-entrada |
| `src/preco.ts` | 3: preço (funcional) |
| `src/dominio.ts` | 4: evento e erros (orientado a objetos) |
| `src/bilheteria.ts` | 5: a venda, onde a concorrência aparece |
| `src/servidor.ts` (pronto) e `src/main.ts` | 6: ligar o servidor |

Não alterem `src/pagamento.ts`, `src/servidor.ts`, `src/bench.ts` nem `testes/`: a correção usa os originais.

Para começar, sigam o `GUIA.md`. Depois dele, os comandos são:

```bash
npm install
npm test          # correção automática: mostra os pontos
npm start         # serviço em http://localhost:3000
npm run bench     # com o serviço no ar: 200 pedidos simultâneos no evento 1, dois por poltrona
```

Exemplo de pedido:

```bash
curl -X POST localhost:3000/reservas -H 'Content-Type: application/json' \
  -d '{"eventoId":1,"ingressos":[{"nome":"Ana","idade":20,"estudante":true,"pcd":false,"poltrona":7}]}'
```

---

## Preencham (avaliado no vídeo)

**Link do vídeo:** 

### Integrantes

| Nome | Usuário do GitHub | Parte principal |
| :--- | :--- | :--- |
| Kayky Miguel Vicente Dias | Kayky-Miguel | Domínio, Regras, Preço, Bilheteria, Main|

### Decisões

1. **Concorrência.** Como vocês garantem que duas pessoas não ficam com a mesma poltrona? Onde estava o
   `await` perigoso? - Eu coloco a reserva antes do pagamento. Acredito que seja da cobrança. Se eu colocasse a escolha das poltronas depois do pagamento, seria cobrado a mesma cadeira mais de uma vez.
2. **OO.** O que o `Evento` esconde e por quê? Por que o `reservar` é tudo ou nada? Por que os erros são uma hierarquia de classes? Esconde a lista de poltronas. Pois garante que possa ser apenas lido com um get. 
3. **Funcional.** O que ganhamos com `preco.ts` puro? Como vocês testariam ele sem subir o servidor? Permite que as funções sejam mais fáceis de testar e verificar erros.
4. **Se fosse em outro paradigma.** Escolham uma das partes e expliquem como ficaria em outro
   paradigma, e se ficaria melhor ou pior. Provavelmente, seria a funcional. Pois de certa forma é mais segura que as outras. Além disso, torna-se mais fácil de testar e verificar erros.
5. **Concorrente × paralelo.** O Node roda o JavaScript numa linha só: os pedidos de vocês são
   concorrentes, não paralelos. O que mudaria se a venda rodasse em vários núcleos ao mesmo tempo? Posso estar errado, mas aumentaria a velocidade, no entanto, precisaria ter uma organização e cuidado maior na hora das vendas, para não vender mais do que tem.

### Resultados do bench

| Cenário | Pedidos | Tempo (ms) | Vendidos | Poltrona ocupada | Falha de pagamento |
| :--- | ---: | ---: | ---: | ---: | ---: |
| Padrão (`main.ts`) | 200 | 246(ms) | 91 | 100 | 9 |

OBS: No vídeo, esqueci de reiniciar o servidor. Logo, os valores do bench ficaram diferentes.

O bench ocupa as poltronas do evento 1: para rodar de novo, parem o `npm start` (Ctrl+C) e subam outra
vez.

O que os números mostram:

Os números mostram que houve 91 poltronas vendidas, 100 poltronas que estão ocupadas, 9 que falharam na hora de pagar.
