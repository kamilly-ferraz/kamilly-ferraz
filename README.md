<picture>
<source media="(max-width: 600px)" srcset="assets/abertura-celular.svg">
<img src="assets/abertura.svg" width="100%" alt="Kamilly Ferraz, engenheira de IA. Mapa dos 207 trechos reais da base de conhecimento de uma agente. 21 agentes de IA, 79 automações e 15 módulos no CRM.">
</picture>

<p align="center">
<a href="https://github.com/kamilly-ferraz/portfolio"><img src="assets/botao-portfolio.svg" height="46" alt="Abrir o portfólio"></a>
&nbsp;
<a href="https://www.linkedin.com/in/kamilly-ferraz"><img src="assets/botao-linkedin.svg" height="46" alt="Falar comigo no LinkedIn"></a>
</p>

Projeto e desenvolvo agentes de IA que operam dentro de sistemas de negócio: o modelo decide o próximo passo, o código garante as regras, e cada falha tem um destino definido.

<p align="center">
<a href="#a-ia-que-mexe-na-tela"><img src="assets/nav-tela.svg" width="270" alt="IA que mexe na tela"></a>
<a href="#a-ia-que-atende-o-telefone"><img src="assets/nav-voz.svg" width="270" alt="IA que atende o telefone"></a>
<a href="#decisões-de-engenharia"><img src="assets/nav-decisoes.svg" width="270" alt="Decisões de engenharia"></a>
<a href="#quando-algo-dá-errado"><img src="assets/nav-falhas.svg" width="270" alt="Quando algo dá errado"></a>
<a href="#um-agente-por-dentro"><img src="assets/nav-agente.svg" width="270" alt="Um agente por dentro"></a>
<a href="#projetos"><img src="assets/nav-projetos.svg" width="270" alt="Projetos com telas"></a>
</p>

<picture>
<source media="(max-width: 600px)" srcset="assets/escala-celular.svg">
<img src="assets/escala.svg" width="100%" alt="CRM Inteligente: 407 migrações de banco, 118 arquivos de teste, 79 funções de servidor e 35 páginas">
</picture>

<sub>CRM Inteligente, contado no código em 28 de dezembro de 2026. [Ver a arquitetura](https://github.com/kamilly-ferraz/portfolio/blob/main/crm-imobiliario/arquitetura.md)</sub>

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
<a href="https://github.com/kamilly-ferraz/portfolio/blob/main/agentes-ia/confiabilidade.md"><img src="assets/decisao-agentes-fora.svg" width="408" alt="Agentes fora do CRM, ligados por funções de servidor. Custo: dois sistemas para vigiar"></a>
<a href="https://github.com/kamilly-ferraz/portfolio/blob/main/economia-do-dia/arquitetura.md"><img src="assets/decisao-webhook.svg" width="408" alt="Todo webhook pode chegar duas vezes, e a repetição é ignorada. Custo: registrar e consultar cada evento"></a>
<a href="https://github.com/kamilly-ferraz/portfolio/blob/main/crm-imobiliario/arquitetura.md"><img src="assets/decisao-uma-base.svg" width="408" alt="Uma base de código para várias empresas. Custo: cada mudança precisa servir a todas"></a>
</p>

## Quando algo dá errado

<picture>
<source media="(max-width: 600px)" srcset="assets/falhas-celular.svg">
<img src="assets/falhas.svg" width="100%" alt="Mensagem repetida é descartada; resposta antiga é descartada quando chega mensagem nova; a pausa é conferida antes e depois de gerar; serviço instável tem nova tentativa e alerta; rotina parada é percebida por uma sentinela">
</picture>

<sub>[Ver os mecanismos de confiabilidade](https://github.com/kamilly-ferraz/portfolio/blob/main/agentes-ia/confiabilidade.md)</sub>

## Um agente por dentro

O modelo escolhe o próximo passo. O código confere o que pode dar errado, e uma pessoa assume quando precisa.

<picture>
<source media="(max-width: 600px)" srcset="assets/arquitetura-celular.svg">
<img src="assets/arquitetura.svg" width="100%" alt="Entrada, contexto, modelo com ferramentas, conferência, ação, vigilância e atendimento humano">
</picture>

<sub>Baseado na agente Fernanda, em produção no WhatsApp. [Ver a arquitetura completa](https://github.com/kamilly-ferraz/portfolio/blob/main/agentes-ia/fernanda-imobiliaria.md)</sub>

## RAG na prática

A Helena não responde de memória. Ela busca no material do empreendimento antes de falar com o cliente.

<picture>
<source media="(max-width: 600px)" srcset="assets/rag-celular.svg">
<img src="assets/rag.svg" width="100%" alt="Três fontes viram 207 trechos em uma base vetorial, consultada a cada pergunta">
</picture>

<sub>Projeto criado para o Kempinski Laje de Pedra. [Ver como foi feito](https://github.com/kamilly-ferraz/portfolio/blob/main/agentes-ia/helena-kempinski.md#rag-a-base-de-conhecimento)</sub>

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

## Experiência

<a href="https://github.com/kamilly-ferraz/portfolio/blob/main/experiencia.md"><picture>
<source media="(max-width: 600px)" srcset="assets/experiencia-celular.svg">
<img src="assets/experiencia.svg" width="100%" alt="Engenheira de IA na Funil Faixa Preta desde abril de 2026. Desenvolvedora full stack e fundadora da KeyAI Solutions desde janeiro de 2024. Administrador de infraestrutura de fevereiro de 2025 a março de 2026, com criação do NOC e do SOC. Analista de infraestrutura de fevereiro a setembro de 2025.">
</picture></a>

<sub>[Ver a prova de cada competência](https://github.com/kamilly-ferraz/portfolio/blob/main/experiencia.md)</sub>

## Certificações

Clique em um cartão para abrir a credencial no site de quem emitiu.

<p align="center">
<a href="https://catalog-education.oracle.com/pls/certview/sharebadge?id=1CD46606AFAEA183E80D12B1AAD720ECD1F7E1582ECDAA14384E07B07D48D4C6"><img src="assets/cert-oracle.svg" width="270" alt="Oracle: OCI Generative AI Professional, válida até outubro de 2027"></a>
<a href="https://www.udemy.com/certificate/UC-3b38ee93-6dc0-4099-8da3-c56d7abf61b4/"><img src="assets/cert-ia-generativa.svg" width="270" alt="Udemy: Machine Learning à IA Generativa"></a>
<a href="https://www.skillfront.com/Badges/62946060370637"><img src="assets/cert-iso-27001.svg" width="270" alt="SkillFront: ISO/IEC 27001 Information Security Associate"></a>
<a href="https://www.skillfront.com/Badges/13958428683316"><img src="assets/cert-iso-20000.svg" width="270" alt="SkillFront: ISO/IEC 20000 IT Service Management Associate"></a>
<a href="https://www.credly.com/badges/db735c51-89d3-462a-81d0-453d34a53e3b/public_url"><img src="assets/cert-fortinet.svg" width="270" alt="Fortinet Certified Associate Cybersecurity, válida até outubro de 2027"></a>
<a href="https://www.credly.com/badges/df7fdfb2-5486-463f-b8f0-9c3419391847/public_url"><img src="assets/cert-cisco.svg" width="270" alt="Cisco: Junior Cybersecurity Analyst"></a>
</p>

## Infraestrutura, NOC e SOC

Planejei e implementei um **NOC e um SOC do zero**, com Zabbix, Grafana e Wazuh: métricas, painéis, alertas, análise de logs e resposta a incidentes. O Zabbix e o Grafana rodavam em contêineres Docker.

<a href="https://github.com/kamilly-ferraz/portfolio/blob/main/infraestrutura/README.md"><img src="assets/infra/noc-rede.png" width="100%" alt="Painel do Grafana com switches e pontos de acesso, um deles fora do ar"></a>

<a href="https://github.com/kamilly-ferraz/portfolio/blob/main/infraestrutura/README.md"><img src="assets/infra/noc-servidor.png" width="100%" alt="Painel do Grafana com memória, processador, rede e disco de um servidor"></a>

<sub>Telas reais de janeiro de 2026, com os nomes dos equipamentos trocados. [Ver a experiência completa](https://github.com/kamilly-ferraz/portfolio/blob/main/infraestrutura/README.md)</sub>

## Tecnologias por camada

<picture>
<source media="(max-width: 600px)" srcset="assets/tecnologias-celular.svg">
<img src="assets/tecnologias.svg" width="100%" alt="Modelos e voz: OpenAI, Claude, Gemini, ElevenLabs. Agentes e RAG: n8n, LangChain, Function calling, Embeddings, pgvector. Dados e memória: Supabase, PostgreSQL, Redis, SQLite, pandas, Streamlit, Plotly. Servidor: Python, FastAPI, Deno, Bun, Java, Spring Boot, RabbitMQ, Swagger. Interface: React, TypeScript, Tailwind CSS, shadcn/ui, Radix UI, TanStack Query, React Hook Form, Zod, Vite, Angular. Canais: WhatsApp API, Twilio, SIP e Asterisk, Brevo, Meta Ads, Google Ads. Integrações: Google Agenda, Meet, Drive, Planilhas, Outlook, ClickUp, GoHighLevel, RD Station, ASAAS, Hotmart. Infraestrutura: Docker, Grafana, Zabbix, Wazuh, Vercel, GitHub, GitHub Actions, Sentry. Testes: Vitest, Testing Library, Playwright, ESLint.">
</picture>

## Código aberto

- **[TaskFlow](https://github.com/kamilly-ferraz/TaskFlow):** gerenciador de tarefas, com API e interface. Java e Angular.
- **[Scanner de vulnerabilidades](https://github.com/kamilly-ferraz/scanner-vulnerabilidades):** análise de sites com relatório em português. Python.
- **[Análise de logs](https://github.com/kamilly-ferraz/analise-de-logs):** logs fictícios em tabelas particionadas. Python e PostgreSQL.
- **[ETL de vendas](https://github.com/kamilly-ferraz/ETL-de-vendas):** tratamento e carga de dados, com API de consulta testada. Python, FastAPI e pandas.
