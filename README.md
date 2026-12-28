# PriceTracker V2

Plataforma geral para comparar preços de produtos, avaliar ofertas e ajudar pessoas a comprar com mais informação.

## Primeira entrega: protótipo web

Esta primeira versão contém uma interface responsiva em HTML, CSS e JavaScript para validar a experiência de comparação manual.

### O que funciona
- Formulário para informar produto, categoria, condição, preço anunciado e preço de referência.
- Cálculo da diferença em reais e em porcentagem.
- Layout adaptado para celular e desktop.

### Limitações desta versão
- Não consulta lojas ou marketplaces automaticamente.
- Não identifica produtos por imagem.
- Não gera ICC: uma pontuação confiável depende de anúncios comparáveis e dados verificados.
- Os valores de referência são informados pelo próprio usuário.

## Arquitetura planejada
- Backend: Java 25 + Spring Boot + Maven.
- Banco local de desenvolvimento: H2.
- Banco de produção: PostgreSQL.
- Persistência: Spring Data JPA / Hibernate.
- Frontend inicial: HTML, CSS e JavaScript.
- Futuro aplicativo Android consumirá a mesma API.

## Executar
Abra o arquivo index.html no navegador. Não é necessário instalar dependências.

## Próximas etapas
1. Criar a API Spring Boot e o modelo de produtos/anúncios.
2. Persistir produtos e comparações no H2.
3. Conectar o formulário à API.
4. Implementar comparações com dados de anúncios verificáveis.
5. Desenvolver o ICC com critérios separados e sem tratá-lo como probabilidade calibrada.
6. Adicionar histórico de preços, detector de anúncios suspeitos, favoritos e alertas.

## Princípios
- Usar BigDecimal para valores monetários no backend.
- Não inventar modelos, preços ou dados de anúncios.
- Separar confiança de reconhecimento, equivalência do produto, qualidade/atualidade dos anúncios e cobertura de comparáveis.
- Tratar correções de usuários como sinais que precisam de validação.
- Integrar marketplaces por APIs e fontes autorizadas; oferecer entrada manual quando não houver integração.
