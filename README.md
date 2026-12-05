# Cube Baby Lab

Projeto experimental para estudar e ampliar as possibilidades da M-VAVE/Cuvave Cube Baby tradicional.

**Estado:** base inicial de software e pesquisa. A troca física de cenas por pressão prolongada no footswitch C ainda não foi demonstrada no hardware.

## Objetivo
- Cena 1: A1, B1 e C1
- Cena 2: A2, B2 e C2
- Segurar C por 3–4 segundos: alternar cena (comportamento desejado, ainda não comprovado)
- B+C: iniciar edição
- A: confirmar/salvar

## Nesta versão
- Modelo TypeScript para duas cenas e seis presets independentes.
- Validação e importação/exportação JSON.
- Interpretador abstrato de gestos dos footswitches.
- Testes automatizados da lógica local.
- Documentação de arquitetura, pesquisa, segurança e roadmap.

## Limites atuais
Ainda não há firmware personalizado, comunicação MIDI real para os gestos, escrita de uma segunda cena na memória física ou integração da interface CubeControl. O interpretador de gestos é uma simulação testável, não uma função comprovada no pedal.

## Desenvolvimento
Requisitos: Node.js 20+ e pnpm.
```bash
pnpm install
pnpm test
pnpm typecheck
```

## Referências
- CubeControl: https://github.com/MrGariZack/cubecontrol-app
- ToneHub: https://github.com/MrGariZack/cubecontrol

Os projetos de referência não foram copiados para esta base. Preserve suas licenças e avisos caso código seja incorporado futuramente. Consulte `docs/SAFETY.md` antes de testes físicos.
