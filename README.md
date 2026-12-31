# PriceTracker V2

Plataforma para comparar preços de produtos, avaliar ofertas e ajudar pessoas a comprar com mais informação.

## Tecnologias

- Java 25
- Spring Boot 4.2.0
- Maven
- Spring Web MVC
- Spring Data JPA / Hibernate
- H2 Database
- HTML, CSS e JavaScript

## Estrutura atual

O backend recebe as pesquisas do site, valida os dados e salva cada pesquisa no banco H2. A API devolve um link para abrir o Google Shopping (produto novo) ou a Pesquisa Google (produto usado).

A pesquisa externa ainda não importa automaticamente preços ou anúncios. Nenhum resultado é inventado.

## Executar no GitHub Codespaces

1. Abra o repositório no GitHub Codespaces.
2. Aguarde a configuração do ambiente Java 25.
3. No terminal, execute (o primeiro uso baixa o Maven automaticamente):

```bash
./mvnw spring-boot:run
```

4. Aguarde o Spring Boot iniciar.
5. Abra a porta 8080 na aba **Ports** do Codespaces.

Em um terminal Windows, use `mvnw.cmd spring-boot:run`.
6. Acesse a aplicação pelo endereço encaminhado pelo Codespaces.

A página web é servida pelo próprio Spring Boot. Não abra o `index.html` diretamente como arquivo, pois nesse caso a API não estará disponível.

## Endpoints

### Verificar se a API está funcionando

`GET /api/v1/health`

Exemplo de resposta:

```json
{
  "application": "PriceTracker",
  "status": "UP"
}
```

### Registrar uma pesquisa

`POST /api/v1/comparisons`

Exemplo de corpo para pesquisar o preço novo:

```json
{
  "productName": "PlayStation 5 Slim",
  "category": "Games e consoles",
  "mode": "FIND_NEW",
  "knownPrice": 1800.00,
  "conditionType": "used",
  "listingUrl": null
}
```

Para procurar usados abaixo de uma referência, use `"mode": "FIND_USED"`.

### Banco H2

- URL JDBC: `jdbc:h2:file:./data/pricetracker`
- Usuário: `sa`
- Senha: vazia
- Console: `/h2-console`

O banco é persistido na pasta `data`, que não é enviada ao Git.

## Próximas etapas

1. Testar a API e confirmar persistência no H2.
2. Criar listagem e consulta do histórico de pesquisas.
3. Integrar uma fonte estruturada e gratuita de resultados do Google Shopping, respeitando os limites e termos do provedor.
4. Integrar fontes autorizadas de anúncios usados.
5. Normalizar produtos, modelos, condições, preços, frete e origem.
6. Implementar análise de confiabilidade e ICC.

## Princípios

- Usar `BigDecimal` para dinheiro.
- Não inventar modelos, preços ou anúncios.
- Separar confiança de reconhecimento, equivalência do produto, qualidade/atualidade dos anúncios e cobertura de comparáveis.
- Tratar correções dos usuários como sinais que precisam de validação.
- Manter chaves de API fora do código e do Git.
