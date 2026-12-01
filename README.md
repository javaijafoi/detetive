# Detetive: casos fechados

Jogo de investigação no navegador: você reabre um caso arquivado em um terminal CRT verde, lê documentos, interroga pessoas, pede diligências e acusa o culpado, no menor tempo. Um caso novo por semana (planejado). Site: https://detetive.javaijafoi.dev

**Caso 01: O Relojoeiro de Campden Hill** (Londres, 1889, com Sherlock Holmes). Caso original; Holmes e Watson são de domínio público.

## História
Você é um detetive aposentado que recebe um notebook antigo e um bilhete da "Fundação Reabertura": resolva casos arquivados e receba honorários (fictícios, em R$). O honorário base é R$ 1.500 e cai com tempo, dicas e palpites errados (piso R$ 200). Meta: pagar o aluguel (R$ 3.000).

## Estado do protótipo
- HTML/CSS/JS puros, sem build. Casos são dados em `js/caso01.js`.
- Progresso e tempo ficam no `localStorage`.
- O gabarito está como hash SHA-256 no cliente. **Isso é só protótipo**: para o ranking valer, a conferência, o relógio e a entrega dos documentos de diligência vão para o Supabase (schema `detetive`, funções `public.detetive_*`).

## Rodar local
`python3 -m http.server 8765` e abrir http://localhost:8765/

## Controles
`1-7` trocam de seção, `↑↓` movem, `Enter` escolhe, `Esc` volta.

## Créditos
Fonte VT323 (SIL OFL, Peter Hull). Retratos em pixel gerados por código.
