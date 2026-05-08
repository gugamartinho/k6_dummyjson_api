# K6 Load Tests

Testes de carga profissionais para a API DummyJSON Products.

## Estrutura

```
tests/
├── smoke/       # Testes básicos (validação rápida)
├── load/        # Teste de carga normal
├── stress/      # Teste de stress (limite do sistema)
└── spike/       # Teste de spike (picos súbitos)

config/
├── endpoints.js   # URLs e endpoints
├── stages.js      # Perfis de carga

utils/
├── checks.js    # Validações reutilizáveis
└── helpers.js   # Funções auxiliares
```

## Instalação

```bash
brew install k6  # macOS
choco install k6  # Windows
```

## Executar Testes

```bash
k6 run tests/smoke/products.js      # Smoke test
k6 run tests/load/products.js       # Teste de carga
k6 run tests/stress/products.js     # Teste de stress
k6 run tests/spike/products.js      # Teste de spike
```

## CI/CD

Executa automaticamente no GitHub Actions em push/PR para `main` ou `develop`.
