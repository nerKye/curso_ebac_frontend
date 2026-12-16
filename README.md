# Exercício TypeScript

Duas funções tipadas em `src/main.ts`:

```ts
function multiplicar(a: number, b: number): number {
    return a * b;
}

function saudacao(nome: string): string {
    return 'Olá ' + nome;
}
```

## Como rodar

```bash
npm install
npm start   # compila com o tsc e roda o resultado: 42 e "Olá Breno"
```

A tipagem barra usos errados na compilação, por exemplo `multiplicar('6', 7)` ou `saudacao(10)`.
