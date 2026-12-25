# Clone TabNews IA

Repositório de estudos e experimentações em desenvolvimento de software com inteligência artificial, criado durante o curso **IA para Quem Programa de Verdade**, de [Filipe Deschamps](https://curso.dev/).

A proposta é acompanhar a formação na prática, registrar aprendizados e explorar como ferramentas e conceitos de IA podem apoiar o desenvolvimento de software — mantendo o foco em compreender, avaliar e validar o código produzido.

## Objetivos

- Aplicar os conceitos apresentados ao longo do curso.
- Experimentar ferramentas de desenvolvimento assistido por IA e agentes de codificação.
- Entender fundamentos e limitações dos modelos de linguagem (LLMs).
- Aprimorar o uso de contexto, instruções e documentação em projetos.
- Explorar práticas de segurança, testes, revisão e validação de código.
- Registrar descobertas, dificuldades e evolução técnica durante os estudos.

## Conteúdo e aprendizados

Este repositório será atualizado conforme o avanço no curso. Entre os temas estudados e experimentados estão:

- **Agentes de codificação:** interação com ferramentas como Claude Code e Codex.
- **Fundamentos de LLMs:** contexto, janela de contexto, estado e não determinismo.
- **Instruções e extensibilidade:** arquivos `AGENTS.md`, Skills e MCP.
- **Qualidade e segurança:** guardrails, linting, hooks, testes e permissões.
- **Engenharia de contexto:** especificações, organização de contexto, subagentes e orquestração.
- **Execução e autonomia:** sandboxing, mutation testing, delegação e observabilidade.

> Os tópicos acima representam o escopo de aprendizado. Os exemplos, códigos e anotações serão adicionados à medida que forem desenvolvidos.

## Tecnologias e conceitos

- Inteligência Artificial e LLMs
- Agentes de codificação
- Engenharia de contexto
- Desenvolvimento de software
- Testes e qualidade de código
- MCP (Model Context Protocol)

As ferramentas e tecnologias efetivamente utilizadas serão documentadas junto aos exercícios e experimentos correspondentes.

## Testes

Inicie o PostgreSQL com `docker compose up -d` e execute `npm test` para gerar o build de produção e rodar os testes E2E contra o servidor e o banco reais. Os testes verificam a home, um endereço inexistente e a rota de status. O comando encerra o servidor ao finalizar os testes.

## Banco de dados local

O PostgreSQL 19.0 pode ser executado localmente em um container Docker. Copie `.env.development.example` para `.env.development`, defina uma senha local em `POSTGRES_PASSWORD` e inicie o serviço:

```bash
cp .env.development.example .env.development
docker compose up -d
```

O serviço fica disponível em `localhost:5432`. Os dados são preservados no volume `postgres_data` mesmo ao parar o container com `docker compose down`. Para apagar o banco local e o volume, use `docker compose down -v`.

Quando `DATABASE_URL` estiver definida, ela tem prioridade sobre as variáveis `POSTGRES_*`. Para bancos remotos, conexões TLS com validação de certificado são habilitadas automaticamente; também é possível configurar `sslmode` na URL ou definir `DATABASE_SSL=true`. As conexões locais não usam SSL por padrão.

## Sobre o projeto

Este é um repositório educacional e experimental. O objetivo não é apenas registrar código gerado com IA, mas desenvolver senso crítico para entender as decisões, revisar resultados e utilizar essas ferramentas de forma consciente no processo de engenharia de software.

## Formação

**IA para Quem Programa de Verdade** — [curso.dev](https://curso.dev/), por Filipe Deschamps.

## Autoria

**Carolina Maini**

- GitHub: [@CarolMaini](https://github.com/CarolMaini)
- LinkedIn: [carol-maini](https://www.linkedin.com/in/carol-maini/)

---

_Repositório em evolução, acompanhando o progresso dos estudos._
