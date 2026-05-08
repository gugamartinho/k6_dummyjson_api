# K6 Load Tests

Testes de carga para a API DummyJSON Products.

## Instalação

```bash
brew install k6  # macOS
# ou
choco install k6  # Windows
```

## Testes

```bash
k6 run get_products_test.js        # Teste com ramp-up progressivo
k6 run get_products_extended.js    # Teste estendido (múltiplos endpoints)
```

## CI/CD

Os testes executam automaticamente no GitHub Actions quando há push/PR para `main`.
Também executam On Demand na aba Actions.
