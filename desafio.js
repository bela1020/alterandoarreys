// criando a variável alunos
let alunos = ["João", "Juliana", "Ana", "Caio"];

// criando a variável media
let media = [10, 8, 7.5, 9];

// função para procurar o aluno
function procurarAluno(nomeAluno) {

    // verifica a posição do aluno na lista
    let indice = alunos.indexOf(nomeAluno);

    // se encontrou o aluno
    if (indice != -1) {
        return "A média do aluno " + nomeAluno + " é " + media[indice];
    } 
    
    // se não encontrou
    else {
        return "Aluno não encontrado.";
    }
}

// testes
console.log(procurarAluno("Ana"));
console.log(procurarAluno("João"));
console.log(procurarAluno("Pedro"));