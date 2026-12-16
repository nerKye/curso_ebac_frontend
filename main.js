// Exercício de Orientação a Objetos em JavaScript
// Tema: os produtos de um mercado, no estilo do app Merccado

// ===== Classe abstrata =====
// "Produto" é uma abstração: todo produto tem nome, preço e mercado,
// mas ninguém compra "um produto genérico". Por isso ela não pode ser instanciada direto.
class Produto {
    constructor(nome, preco, mercado) {
        if (new.target === Produto) {
            throw new Error('Produto é uma classe abstrata: use Hortifruti ou Mercearia.');
        }

        this.nome = nome;
        this.preco = preco;
        this.mercado = mercado;
    }

    // Cada tipo de produto calcula o total do seu jeito (as classes filhas sobrescrevem)
    calculaTotal(quantidade) {
        throw new Error('O método calculaTotal precisa ser criado na classe filha.');
    }

    formataPreco(valor) {
        return 'R$ ' + valor.toFixed(2).replace('.', ',');
    }

    descricao() {
        return this.nome + ' · ' + this.mercado;
    }
}

// ===== Herdeira 1: vendido por quilo =====
class Hortifruti extends Produto {
    constructor(nome, precoPorKg, mercado, organico) {
        super(nome, precoPorKg, mercado);
        this.organico = organico;
    }

    calculaTotal(quilos) {
        return this.preco * quilos;
    }

    descricao() {
        const selo = this.organico ? ' (orgânico)' : '';
        return super.descricao() + selo + ': ' + this.formataPreco(this.preco) + '/kg';
    }
}

// ===== Herdeira 2: vendido por unidade, com validade =====
class Mercearia extends Produto {
    constructor(nome, precoUnitario, mercado, validade) {
        super(nome, precoUnitario, mercado);
        this.validade = validade;
    }

    calculaTotal(unidades) {
        // Promoção do mercado: a partir de 3 unidades, 10% de desconto
        const total = this.preco * unidades;
        return unidades >= 3 ? total * 0.9 : total;
    }

    descricao() {
        return super.descricao() + ': ' + this.formataPreco(this.preco) + '/un, validade ' + this.validade;
    }
}

// ===== Herdeira 3: herda de Hortifruti (herança em mais de um nível) =====
class Fruta extends Hortifruti {
    constructor(nome, precoPorKg, mercado, organico, epocaDeColheita) {
        super(nome, precoPorKg, mercado, organico);
        this.epocaDeColheita = epocaDeColheita;
    }

    estaNaEpoca(mes) {
        return this.epocaDeColheita.includes(mes);
    }
}

// ===== Instâncias =====
const tomate = new Hortifruti('Tomate italiano', 4.99, 'Sacolão do Zé', false);
const alface = new Hortifruti('Alface crespa', 9.90, 'Feira da Rua Augusta', true);
const arroz = new Mercearia('Arroz 5 kg', 27.90, 'Mercado Bom Dia', '03/2027');
const morango = new Fruta('Morango', 15.80, 'Sacolão do Zé', false, ['junho', 'julho', 'agosto', 'setembro']);

const lista = [
    { produto: tomate, quantidade: 1.5 },
    { produto: alface, quantidade: 0.5 },
    { produto: arroz, quantidade: 3 },
    { produto: morango, quantidade: 1 }
];

// ===== Usando os objetos =====
const linhas = [];
let totalGeral = 0;

lista.forEach(function (item) {
    const total = item.produto.calculaTotal(item.quantidade);
    totalGeral += total;
    linhas.push(item.produto.descricao() + ' → ' + item.produto.formataPreco(total));
});

linhas.push('Total da lista: ' + tomate.formataPreco(totalGeral));
linhas.push('Morango está na época em julho? ' + (morango.estaNaEpoca('julho') ? 'Sim' : 'Não'));
linhas.push('Morango é um Hortifruti? ' + (morango instanceof Hortifruti ? 'Sim' : 'Não'));

try {
    new Produto('Produto genérico', 1, 'Qualquer mercado');
} catch (erro) {
    linhas.push('Tentativa de criar um Produto direto: ' + erro.message);
}

linhas.forEach(function (linha) {
    console.log(linha);
});

// Quando aberto pelo index.html, mostra o resultado também na página
if (typeof document !== 'undefined') {
    const saida = document.getElementById('saida');
    linhas.forEach(function (linha) {
        const li = document.createElement('li');
        li.textContent = linha;
        saida.appendChild(li);
    });
}
