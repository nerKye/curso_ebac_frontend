// Exercício ES6: filtrar os alunos aprovados (nota maior ou igual a 6)

const alunos = [
    { nome: 'Ana', nota: 8.5 },
    { nome: 'Bruno', nota: 5.5 },
    { nome: 'Carla', nota: 6 },
    { nome: 'Diego', nota: 4 },
    { nome: 'Elisa', nota: 9.5 },
    { nome: 'Fábio', nota: 7 }
];

// Arrow function + filter: devolve um novo array só com quem tirou 6 ou mais
const alunosAprovados = (listaDeAlunos) => listaDeAlunos.filter(({ nota }) => nota >= 6);

const aprovados = alunosAprovados(alunos);

console.log(`Aprovados: ${aprovados.length} de ${alunos.length} alunos`);
aprovados.forEach(({ nome, nota }) => console.log(`- ${nome}: ${nota}`));

export { alunos, alunosAprovados };
