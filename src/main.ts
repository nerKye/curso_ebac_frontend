// Exercício TypeScript: funções com tipagem nos parâmetros e no retorno

function multiplicar(a: number, b: number): number {
    return a * b;
}

function saudacao(nome: string): string {
    return 'Olá ' + nome;
}

console.log(multiplicar(6, 7));    // 42
console.log(saudacao('Breno'));    // Olá Breno

// Com a tipagem, o TypeScript barra usos errados antes mesmo de rodar o código:
// multiplicar('6', 7);   // erro: Argument of type 'string' is not assignable to parameter of type 'number'
// saudacao(10);          // erro: Argument of type 'number' is not assignable to parameter of type 'string'
