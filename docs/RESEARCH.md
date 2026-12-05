# Pesquisa técnica

O código público do ToneHub modela o banco conhecido como três slots de 16 bytes (48 bytes no total), com índices 0, 1 e 2 para A/B/C. O mapa de parâmetros ao vivo também valida somente esses índices.

Referências:
- https://github.com/MrGariZack/cubecontrol/blob/master/packages/cube-baby-protocol/src/preset.ts
- https://github.com/MrGariZack/cubecontrol/blob/master/packages/cube-baby-protocol/src/live.ts
- https://github.com/MrGariZack/cubecontrol/blob/master/packages/cube-baby-api/src/client.ts
- https://github.com/MrGariZack/cubecontrol/blob/master/test/fixtures/captures/018-preset-switch-a-b-c.jsonl
- https://github.com/MrGariZack/cubecontrol/blob/master/test/fixtures/captures/019-footswitch-a-b-c.jsonl

Isso descreve a implementação upstream, não prova que nenhuma outra região de memória ou capacidade exista em todas as revisões. As capturas não comprovam pressão longa ou segundo banco. Questões em aberto: eventos MIDI de down/up? banco adicional? firmware customizável e recuperável? diferenças entre revisões? Começar com captura passiva e leitura não destrutiva.
