# PriceTracker V2

Plataforma geral para comparar preços de produtos, avaliar ofertas e ajudar pessoas a comprar com mais informação.

## Protótipo web atual

Interface responsiva em HTML, CSS e JavaScript. O usuário informa o produto e apenas um valor conhecido, escolhendo o tipo de pesquisa:

- **Tenho o preço de um usado:** preparar uma pesquisa de preço do produto novo.
- **Tenho o preço de referência do novo:** preparar uma pesquisa por anúncios usados mais baratos, com análise de confiabilidade.

A interface registra a intenção e mostra o que será pesquisado. A busca de ofertas reais ainda não está ativa.

## Limitações explícitas

- A pesquisa externa abre o Google Shopping para produtos novos e a Pesquisa Google para anúncios usados.
- Não importa automaticamente os resultados externos nem extrai preços nesta etapa.
- Não inventa preços, anúncios ou reputação de vendedores.
- Não calcula ICC nem declara um anúncio confiável sem evidências.
- A análise de confiabilidade deverá considerar dados reais, como consistência entre título, fotos e especificações, histórico disponível, informações do vendedor e qualidade/atualidade da fonte.

## Arquitetura planejada

- Backend: Java 25 + Spring Boot + Maven.
- Banco local de desenvolvimento: H2.
- Banco de produção: PostgreSQL.
- Persistência: Spring Data JPA / Hibernate.
- Frontend inicial: HTML, CSS e JavaScript.
- Futuro aplicativo Android consumirá a mesma API.

## Executar

Abra `index.html` no navegador. Não é necessário instalar dependências.

## Próximas etapas

1. Criar a API Spring Boot e o modelo de produtos/anúncios.
2. Conectar a interface à API.
3. Integrar uma fonte estruturada de resultados do Google Shopping com plano gratuito, se disponível e adequado aos termos do provedor (ex.: HasData anuncia 100 pesquisas/mês no plano free).
4. Integrar fontes autorizadas de anúncios usados.
5. Normalizar produto, modelo, condição, preço, frete e origem do anúncio.
6. Implementar a análise de confiabilidade e o ICC com critérios separados.
7. Adicionar histórico de preços, detector de anúncios suspeitos, favoritos e alertas.

## Princípios

- Usar `BigDecimal` para valores monetários no backend.
- Não inventar modelos, preços ou dados de anúncios.
- Separar confiança de reconhecimento, equivalência do produto, qualidade/atualidade dos anúncios e cobertura de comparáveis.
- Tratar correções de usuários como sinais que precisam de validação.
- Integrar marketplaces por APIs e fontes autorizadas; oferecer entrada manual quando não houver integração.
