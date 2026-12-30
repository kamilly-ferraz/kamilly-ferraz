<picture>
<source media="(max-width: 600px)" srcset="assets/abertura-celular.svg">
<img src="assets/abertura.svg" width="100%" alt="Kamilly Ferraz, engenheira de IA. Minhas IAs atendem o telefone, marcam reunião e mexem no sistema. Na cena ilustrativa, a Flávia atende a Ana, a reunião aparece na agenda e o Copiloto move o cartão no CRM.">
</picture>

<p align="center">
<a href="https://github.com/kamilly-ferraz/portfolio"><img src="assets/botao-portfolio.svg" height="46" alt="Abrir o portfólio"></a>
&nbsp;
<a href="https://www.linkedin.com/in/kamilly-ferraz"><img src="assets/botao-linkedin.svg" height="46" alt="Falar comigo no LinkedIn"></a>
</p>

Projeto e desenvolvo agentes de IA que trabalham dentro dos sistemas da empresa. O modelo decide o próximo passo, e o código garante as regras.

<sub>Cena ilustrativa, com dados fictícios.</sub>

## Impacto real

<picture>
<source media="(max-width: 600px)" srcset="assets/impacto-celular.svg">
<img src="assets/impacto.svg" width="100%" alt="R$ 20 mil por ano é o que custaria pagar uma pessoa só para digitar o que a IA escreve. Em 52 dias foram 131 horas, ou 16 dias de trabalho, ou R$ 2.895 em salário. Estimativa pelo salário médio de pré-vendas; o uso da IA é pago à parte. A IA responde em 35 segundos, na mediana. 8.158 mensagens escritas pela IA. 35% das mensagens chegaram fora do horário comercial. 308 de 782 contatos voltaram a escrever após um follow-up.">
</picture>

O cliente é atendido na hora, mesmo quando a equipe não está. E a conversa que esfriou ganha uma nova chance.

Na gestão da agência, **o Notion foi cancelado**: 3.558 tarefas, 7.987 páginas e 4.470 arquivos passaram para o CRM.

<sub>Valor estimado e medidas do CRM, em 52 dias: de 9 de novembro a 30 de dezembro de 2026. [Ver a conta completa](https://github.com/kamilly-ferraz/portfolio#impacto-real)</sub>

## Quem constrói

<picture>
<source media="(max-width: 600px)" srcset="assets/escaneamento-celular.svg">
<img src="assets/escaneamento.svg" width="100%" alt="Foto de Kamilly Ferraz sendo escaneada, ao lado da leitura: engenheira de IA, constrói agentes de voz e de texto, com base em infraestrutura e segurança. Tecnologias: Python, n8n e LangChain. Abaixo, um gráfico com 581 commits em 88 dias, de maio a dezembro de 2026.">
</picture>

<sub>Commits assinados com o meu nome em 5 repositórios privados da agência, sem contar merges. Por serem privados, eles não entram no gráfico público do GitHub. Contagem de 30 de dezembro de 2026.</sub>

## A IA que mexe na tela

A pessoa pede em português e aprova. O **IA Copiloto** abre a tela certa, move a setinha até cada campo, clica e mostra o que está mudando.

<a href="https://github.com/kamilly-ferraz/portfolio/blob/main/agentes-ia/ia-copiloto.md#a-setinha-na-tela"><picture>
<source media="(max-width: 600px)" srcset="assets/copiloto-setinha-celular.gif">
<img src="assets/copiloto-setinha.gif" width="100%" alt="Gravação do CRM: a pessoa pede uma mudança, aprova, e a setinha do IA Copiloto vai até Status, Prioridade e Prazo de uma tarefa, que aparecem alterados no final">
</picture></a>

A setinha mostra o caminho, e a gravação passa pelas funções do sistema, com a permissão de quem pediu. Se um botão mudar de lugar, a ação continua funcionando.

<sub>Gravação da tela real, com dados fictícios. [Ver como funciona](https://github.com/kamilly-ferraz/portfolio/blob/main/agentes-ia/ia-copiloto.md#a-setinha-na-tela)</sub>

## A IA que atende o telefone

A Flávia atende e faz ligações pelo WhatsApp. Ela fala em frases curtas, com voz própria e sotaque carioca, e escuta quando a pessoa interrompe.

<a href="https://github.com/kamilly-ferraz/portfolio/blob/main/agentes-ia/agente-de-voz.md#por-que-não-soa-como-um-robô"><picture>
<source media="(max-width: 600px)" srcset="assets/ligacao-celular.svg">
<img src="assets/ligacao.svg" width="100%" alt="Exemplo de ligação da Flávia: ela cumprimenta pelo nome, consulta a agenda, para quando é interrompida, marca a reunião e espera a despedida">
</picture></a>

A naturalidade é um problema de engenharia. Quando ela não parava ao ser interrompida, a causa não era o modelo: a voz de quem ligava chegava baixa demais. O ajuste foi no servidor de telefonia.

<sub>Conversa ilustrativa, com dados fictícios. [Ver como ela foi humanizada](https://github.com/kamilly-ferraz/portfolio/blob/main/agentes-ia/agente-de-voz.md#por-que-não-soa-como-um-robô)</sub>

## Decisões de engenharia

Toda escolha tem um custo. Clique em um cartão para ver a decisão no projeto.

<p align="center">
<a href="https://github.com/kamilly-ferraz/portfolio/blob/main/agentes-ia/ia-copiloto.md"><img src="assets/decisao-aprovacao.svg" width="408" alt="A IA propõe, a tela grava. Custo: um passo a mais para a pessoa"></a>
<a href="https://github.com/kamilly-ferraz/portfolio/blob/main/crm-imobiliario/arquitetura.md#decisões-de-projeto"><img src="assets/decisao-permissao.svg" width="408" alt="Permissão no banco, não na interface. Custo: regra bem escrita para não pesar nas consultas"></a>
<a href="https://github.com/kamilly-ferraz/portfolio/blob/main/agentes-ia/fernanda-imobiliaria.md#etapas-de-processamento"><img src="assets/decisao-modelo-nao-decide.svg" width="408" alt="O modelo não tem a palavra final: o link vem do cadastro. Custo: uma etapa a mais antes do envio"></a>
<a href="https://github.com/kamilly-ferraz/portfolio/blob/main/economia-do-dia/arquitetura.md"><img src="assets/decisao-webhook.svg" width="408" alt="Todo webhook pode chegar duas vezes, e a repetição é ignorada. Custo: registrar e consultar cada evento"></a>
</p>

**Por dentro:** [como um agente funciona](https://github.com/kamilly-ferraz/portfolio/blob/main/agentes-ia/fernanda-imobiliaria.md#arquitetura), [como o RAG foi feito](https://github.com/kamilly-ferraz/portfolio/blob/main/agentes-ia/helena-kempinski.md#rag-a-base-de-conhecimento) e [o que acontece quando algo falha](https://github.com/kamilly-ferraz/portfolio/blob/main/agentes-ia/confiabilidade.md#capacidades).

## Projetos

<a href="https://github.com/kamilly-ferraz/portfolio/tree/main/crm-imobiliario"><img src="assets/capas/crm.png" width="100%" alt="CRM Inteligente"></a>

**[CRM Inteligente](https://github.com/kamilly-ferraz/portfolio/tree/main/crm-imobiliario)**<br>Uma base de código para várias empresas, com dados separados por organização e módulos ligados conforme a operação.

<br>

<a href="https://github.com/kamilly-ferraz/portfolio/blob/main/agentes-ia/README.md"><img src="assets/capas/agentes.png" width="100%" alt="Agentes de IA"></a>

**[Agentes de IA](https://github.com/kamilly-ferraz/portfolio/blob/main/agentes-ia/README.md)**<br>21 agentes por WhatsApp, por voz e dentro do CRM, com ferramentas, memória e passagem para uma pessoa.

<br>

<table>
<tr>
<td width="50%" valign="top"><a href="https://github.com/kamilly-ferraz/portfolio/blob/main/agentes-ia/automacoes.md"><img src="assets/capas/automacoes.png" alt="Automações"></a><br><b><a href="https://github.com/kamilly-ferraz/portfolio/blob/main/agentes-ia/automacoes.md">Automações</a></b><br>79 rotinas que não repetem envio e não apagam trabalho manual.</td>
<td width="50%" valign="top"><a href="https://github.com/kamilly-ferraz/portfolio/tree/main/operacao-da-agencia"><img src="assets/capas/operacao.png" alt="Do Notion para o CRM"></a><br><b><a href="https://github.com/kamilly-ferraz/portfolio/tree/main/operacao-da-agencia">Do Notion para o CRM</a></b><br>Migração da gestão da agência, com tarefas, páginas, comentários e arquivos.</td>
</tr>
<tr>
<td width="50%" valign="top"><a href="https://github.com/kamilly-ferraz/portfolio/tree/main/economia-do-dia"><img src="assets/capas/ed.png" alt="Economia do Dia"></a><br><b><a href="https://github.com/kamilly-ferraz/portfolio/tree/main/economia-do-dia">Economia do Dia</a></b><br>Cursos e simulados, com pagamento e correção validados no servidor.</td>
<td width="50%" valign="top"><a href="https://github.com/kamilly-ferraz/portfolio/tree/main/sorria"><img src="assets/capas/sorria.png" alt="SorrIA"></a><br><b><a href="https://github.com/kamilly-ferraz/portfolio/tree/main/sorria">SorrIA</a></b><br>Gestão de clínicas odontológicas, com perfis de acesso, auditoria e LGPD.</td>
</tr>
<tr>
<td width="50%" valign="top"><a href="https://github.com/kamilly-ferraz/portfolio/blob/main/agentes-ia/ia-copiloto.md"><img src="assets/capas/agente-copiloto.png" alt="IA Copiloto"></a><br><b><a href="https://github.com/kamilly-ferraz/portfolio/blob/main/agentes-ia/ia-copiloto.md">IA Copiloto</a></b><br>Consulta o CRM, propõe a mudança e mexe na tela depois da aprovação.</td>
<td width="50%" valign="top"><a href="https://github.com/kamilly-ferraz/portfolio/tree/main/sites"><img src="assets/capas/sites.png" alt="Sites na web"></a><br><b><a href="https://github.com/kamilly-ferraz/portfolio/tree/main/sites">Sites na web</a></b><br>Portal imobiliário ligado ao CRM, site institucional e venda de cursos.</td>
</tr>
</table>

<sub>Imagens com dados fictícios. O código desses sistemas fica em repositórios privados.</sub>

**Código aberto:** [ETL de vendas com API em FastAPI](https://github.com/kamilly-ferraz/ETL-de-vendas), [TaskFlow](https://github.com/kamilly-ferraz/TaskFlow), [scanner de vulnerabilidades](https://github.com/kamilly-ferraz/scanner-vulnerabilidades) e [análise de logs](https://github.com/kamilly-ferraz/analise-de-logs).

## Experiência e certificações

<a href="https://github.com/kamilly-ferraz/portfolio/blob/main/experiencia.md"><picture>
<source media="(max-width: 600px)" srcset="assets/experiencia-celular.svg">
<img src="assets/experiencia.svg" width="100%" alt="Engenheira de IA na Funil Faixa Preta desde abril de 2026. Desenvolvedora full stack e fundadora da KeyAI Solutions desde janeiro de 2024. Administrador de infraestrutura de fevereiro de 2025 a março de 2026, com criação do NOC e do SOC. Analista de infraestrutura de fevereiro a setembro de 2025.">
</picture></a>

Também criei um **NOC e um SOC do zero**, com Zabbix, Grafana e Wazuh. [Ver os painéis](https://github.com/kamilly-ferraz/portfolio/blob/main/infraestrutura/README.md)

<sub>[Ver a prova de cada competência](https://github.com/kamilly-ferraz/portfolio/blob/main/experiencia.md)</sub>

Clique em um cartão para abrir a credencial no site de quem emitiu.

<p align="center">
<a href="https://catalog-education.oracle.com/pls/certview/sharebadge?id=1CD46606AFAEA183E80D12B1AAD720ECD1F7E1582ECDAA14384E07B07D48D4C6"><img src="assets/cert-oracle.svg" width="270" alt="Oracle: OCI Generative AI Professional, válida até outubro de 2027"></a>
<a href="https://www.udemy.com/certificate/UC-3b38ee93-6dc0-4099-8da3-c56d7abf61b4/"><img src="assets/cert-ia-generativa.svg" width="270" alt="Udemy: Machine Learning à IA Generativa"></a>
<a href="https://www.skillfront.com/Badges/62946060370637"><img src="assets/cert-iso-27001.svg" width="270" alt="SkillFront: ISO/IEC 27001 Information Security Associate"></a>
<a href="https://www.skillfront.com/Badges/13958428683316"><img src="assets/cert-iso-20000.svg" width="270" alt="SkillFront: ISO/IEC 20000 IT Service Management Associate"></a>
<a href="https://www.credly.com/badges/db735c51-89d3-462a-81d0-453d34a53e3b/public_url"><img src="assets/cert-fortinet.svg" width="270" alt="Fortinet Certified Associate Cybersecurity, válida até outubro de 2027"></a>
<a href="https://www.credly.com/badges/df7fdfb2-5486-463f-b8f0-9c3419391847/public_url"><img src="assets/cert-cisco.svg" width="270" alt="Cisco: Junior Cybersecurity Analyst"></a>
</p>

## Tecnologias

<picture>
<source media="(max-width: 600px)" srcset="assets/tecnologias-celular.svg">
<img src="assets/tecnologias.svg" width="100%" alt="Modelos e voz: OpenAI, Claude, Gemini, ElevenLabs. Agentes e RAG: n8n, LangChain, Function calling, Embeddings, pgvector. Dados e memória: Supabase, PostgreSQL, Redis, SQLite, pandas, Streamlit, Plotly. Servidor: Python, FastAPI, Deno, Bun, Java, Spring Boot, RabbitMQ, Swagger. Interface: React, TypeScript, Tailwind CSS, shadcn/ui, Radix UI, TanStack Query, React Hook Form, Zod, Vite, Angular. Canais: WhatsApp API, Twilio, SIP e Asterisk, Brevo, Meta Ads, Google Ads. Integrações: Google Agenda, Meet, Drive, Planilhas, Outlook, ClickUp, GoHighLevel, RD Station, ASAAS, Hotmart. Infraestrutura: Docker, Grafana, Zabbix, Wazuh, Vercel, GitHub, GitHub Actions, Sentry. Testes: Vitest, Testing Library, Playwright, ESLint.">
</picture>
