# Arquitetura

- `scenes/`: modelo local de duas cenas e seis presets.
- `footswitch/`: interpretador puro de gestos abstratos.
- Futura camada `hardware/`: transporte MIDI e adaptador do protocolo Cube Baby.
- Futura interface desktop: integração/adaptação do CubeControl.

**Limite:** o interpretador não está conectado à pedaleira. Precisamos descobrir se o hardware expõe eventos distinguíveis de pressionar e soltar e se a pressão longa pode ser observada pelo host.
