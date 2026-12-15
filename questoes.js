// Banco de questões parametrizadas
// Cada questão pode ter valores dinâmicos gerados na hora

const QUESTOES = {

  sequencial: [

    {
      id: "seq01",
      tipo: "completar",
      parametros: () => {
        const preco = [2.5, 3.0, 3.5][Math.floor(Math.random()*3)];
        return { preco };
      },
      gerar: (p) => ({
        enunciado: `Uma padaria vende pão a R$ ${p.preco.toFixed(2)} a unidade. O cliente digita quantos pães quer comprar, e o programa usa esse número para calcular o total.`,
        pergunta: "O que deve substituir ___ para o programa funcionar?",
        codigo: `preco = ${p.preco.toFixed(2)}\nquantidade = ___(input("Quantidade de pães: "))\n\ntotal = preco * quantidade\nprint("Total: R$", total)`,
        lacuna: "___",
        alternativas: [
          "str",
          "int",
          "print",
          "len"
        ],
        correta: 1,
        gabarito: `O <code>input()</code> sempre devolve texto. Para fazer conta com o que o cliente digitou, é preciso converter para número com <code>int()</code>, já que a quantidade de pães é um número inteiro. Com <code>str()</code> o valor continuaria sendo texto.`
      })
    },

    {
      id: "seq02",
      tipo: "erro",
      parametros: () => {
        const p1 = [6.0, 7.0, 8.5, 5.5][Math.floor(Math.random()*4)];
        const p2 = [7.0, 8.0, 6.5, 9.0][Math.floor(Math.random()*4)];
        return { p1, p2, media: ((p1+p2)/2).toFixed(1) };
      },
      gerar: (p) => ({
        enunciado: `Um programa deve ler duas notas de um aluno digitadas pelo teclado e calcular a média entre elas.`,
        pergunta: "O código abaixo tem um erro. Qual é o problema?",
        codigo: `n1 = input("Nota 1: ")\nn2 = input("Nota 2: ")\n\nmedia = (n1 + n2) / 2\nprint("Média:", media)`,
        alternativas: [
          "A fórmula da média está errada",
          "Falta o print das notas antes da média",
          "n1 e n2 não foram convertidas para número com float()",
          "Não é possível dividir por 2 em Python"
        ],
        correta: 2,
        gabarito: `<code>input()</code> sempre retorna texto. Sem <code>float()</code>, Python não consegue fazer a divisão — causaria um erro de tipo.`
      })
    },

    {
      id: "seq03",
      tipo: "identificar",
      parametros: () => {
        const vel   = [60, 80, 90, 100][Math.floor(Math.random()*4)];
        const tempo = [2, 3, 4, 5][Math.floor(Math.random()*4)];
        return { vel, tempo, dist: vel * tempo };
      },
      gerar: (p) => ({
        enunciado: `Um motorista viajou a ${p.vel} km/h durante ${p.tempo} horas. O programa calcula a distância percorrida e mostra o resultado numa frase.`,
        pergunta: "O que aparece na tela?",
        codigo: `velocidade = ${p.vel}\ntempo = ${p.tempo}\n\ndistancia = velocidade * tempo\n\nprint("Distância percorrida: {distancia} km")`,
        alternativas: [
          `Distância percorrida: ${p.dist} km`,
          "Distância percorrida: {distancia} km",
          "Distância percorrida: distancia km",
          "O programa acusa erro"
        ],
        correta: 1,
        gabarito: `Falta o <code>f</code> antes das aspas. Sem ele, o texto é comum, e o Python mostra as chaves e o nome da variável do jeito que estão escritos. Para que <code>{distancia}</code> seja trocado pelo valor, o certo é <code>print(f"Distância percorrida: {distancia} km")</code>.`
      })
    },

    {
      id: "seq04",
      tipo: "identificar",
      parametros: () => {
        const salario = [1500, 2000, 2500, 3000][Math.floor(Math.random()*4)];
        const bonus = [0.10, 0.15, 0.20][Math.floor(Math.random()*3)];
        return { salario, bonus, pct: (bonus*100).toFixed(0), resultado: (salario*bonus).toFixed(2) };
      },
      gerar: (p) => ({
        enunciado: `Uma empresa quer calcular o bônus de ${p.pct}% sobre o salário de um funcionário, que é digitado pelo usuário.`,
        pergunta: "Qual é a saída esperada desse programa?",
        codigo: `salario = float(input("Salário: "))\nbonus = salario * ${p.bonus}\nprint("Bônus:", bonus)`,
        alternativas: [
          `O valor do salário digitado`,
          `${p.pct}% do salário digitado`,
          `O salário somado ao bônus`,
          `O nome do funcionário`
        ],
        correta: 1,
        gabarito: `O enunciado pede apenas o bônus — que é ${p.pct}% do salário. O <code>print</code> mostra somente o valor de <code>bonus</code>, não o salário inteiro.`
      })
    },

    {
      id: "seq05",
      tipo: "erro",
      parametros: () => ({}),
      gerar: (p) => ({
        enunciado: `Um programa deve calcular a área de um triângulo. O usuário digita a base e a altura, e o programa mostra a área.`,
        pergunta: "O código abaixo tem um erro. Qual é o problema?",
        codigo: `base = float(input("Base: "))\naltura = float(input("Altura: "))\n\narea = base * altura / 2\nprint("Área:", Area)`,
        alternativas: [
          "Falta dividir por 2 na fórmula da área",
          "O print usa Area, mas a variável criada se chama area",
          "float() não funciona com input()",
          "O print não pode mostrar texto e variável juntos"
        ],
        correta: 1,
        gabarito: `O Python diferencia letras maiúsculas de minúsculas. A variável criada foi <code>area</code>, mas o <code>print</code> usa <code>Area</code>, que não existe, e o programa para com erro. O nome precisa ser escrito sempre do mesmo jeito.`
      })
    },

    {
      id: "seq06",
      tipo: "identificar",
      parametros: () => {
        const litros = [30, 40, 50, 60][Math.floor(Math.random()*4)];
        const preco  = [5.50, 5.89, 6.10, 5.79][Math.floor(Math.random()*4)];
        return { litros, preco, total: (litros*preco).toFixed(2) };
      },
      gerar: (p) => ({
        enunciado: `Um posto de combustível quer um programa que leia a quantidade de litros abastecidos e o preço por litro, e calcule o valor total a pagar.`,
        pergunta: "Quais são as entradas de dados desse problema?",
        codigo: `litros = float(input("Litros abastecidos: "))\npreco = float(input("Preço por litro: "))\n\ntotal = litros * preco\nprint("Total: R$", total)`,
        alternativas: [
          "Apenas o total a pagar",
          "Litros abastecidos e preço por litro",
          "Apenas os litros abastecidos",
          "O total e o preço por litro"
        ],
        correta: 1,
        gabarito: `O enunciado diz que o programa deve <em>ler</em> a quantidade de litros e o preço. Esses são os dados de entrada — o total é calculado pelo programa (saída).`
      })
    },

    {
      id: "seq07",
      tipo: "erro",
      parametros: () => {
        const f = [50, 68, 77, 86, 104][Math.floor(Math.random()*5)];
        return { f, certo: (f - 32) * 5 / 9 };
      },
      gerar: (p) => ({
        enunciado: `Um programa deve converter uma temperatura de Fahrenheit para Celsius. A fórmula é: Celsius = (Fahrenheit - 32) × 5 / 9. Ao testar com ${p.f} °F, o resultado deveria ser ${p.certo} °C, mas o programa mostra outro valor.`,
        pergunta: "Por que o resultado sai errado?",
        codigo: `fahrenheit = float(input("Temperatura em Fahrenheit: "))\n\ncelsius = fahrenheit - 32 * 5 / 9\n\nprint("Temperatura em Celsius:", celsius)`,
        alternativas: [
          "float() não deveria ser usado para temperaturas",
          "Sem parênteses, o Python faz 32 * 5 / 9 antes da subtração",
          "O Python faz as contas sempre da direita para a esquerda",
          "A divisão / só funciona com números inteiros"
        ],
        correta: 1,
        gabarito: `Assim como na matemática, o Python faz multiplicação e divisão antes de soma e subtração. Sem parênteses, ele calcula <code>32 * 5 / 9</code> primeiro e só depois subtrai de <code>fahrenheit</code>. Para subtrair primeiro, é preciso escrever <code>(fahrenheit - 32) * 5 / 9</code>.`
      })
    },

  ],

  condicional: [

    {
      id: "cond01",
      tipo: "completar",
      parametros: () => {
        const min = [5.0, 6.0, 7.0][Math.floor(Math.random()*3)];
        return { min };
      },
      gerar: (p) => ({
        enunciado: `Uma escola considera aprovado o aluno que tirar média maior ou igual a ${p.min}. O programa lê a média e exibe "Aprovado" ou "Reprovado".`,
        pergunta: "Complete a condição corretamente:",
        codigo: `media = float(input("Média: "))\n\nif media ___ ${p.min}:\n    print("Aprovado")\nelse:\n    print("Reprovado")`,
        lacuna: "___",
        alternativas: ["==", ">", ">=", "<="],
        correta: 2,
        gabarito: `O enunciado diz "maior ou igual a ${p.min}", então o operador correto é <code>>=</code>. Usar apenas <code>></code> excluiria quem tirou exatamente ${p.min}.`
      })
    },

    {
      id: "cond02",
      tipo: "erro",
      parametros: () => {
        const limite = [18, 16, 21][Math.floor(Math.random()*3)];
        return { limite };
      },
      gerar: (p) => ({
        enunciado: `Um sistema deve verificar se uma pessoa tem ${p.limite} anos ou mais para liberar o acesso. A idade é digitada pelo usuário.`,
        pergunta: "O código abaixo tem um erro. Qual é o problema?",
        codigo: `idade = input("Digite sua idade: ")\n\nif idade >= ${p.limite}:\n    print("Acesso liberado")\nelse:\n    print("Acesso negado")`,
        alternativas: [
          `O número ${p.limite} deveria estar entre aspas`,
          `idade não foi convertida para número com int()`,
          `O operador >= está errado, deveria ser ==`,
          `Falta um elif entre o if e o else`
        ],
        correta: 1,
        gabarito: `<code>input()</code> retorna texto. Comparar texto com número causa erro em Python. É preciso converter com <code>int(idade)</code> ou usar <code>int(input(...))</code>.`
      })
    },

    {
      id: "cond03",
      tipo: "identificar",
      parametros: () => {
        const desc = [10, 15, 20][Math.floor(Math.random()*3)];
        const min  = [100, 150, 200][Math.floor(Math.random()*3)];
        return { desc, min };
      },
      gerar: (p) => ({
        enunciado: `Uma loja dá ${p.desc}% de desconto para compras acima de R$ ${p.min}. O programa lê o valor da compra e mostra o desconto, se houver.`,
        pergunta: "Qual é o processamento desse problema?",
        codigo: `valor = float(input("Valor da compra: "))\n\nif valor > ${p.min}:\n    desconto = valor * ${p.desc/100}\n    print("Desconto: R$", desconto)\nelse:\n    print("Sem desconto")`,
        alternativas: [
          "Ler o valor da compra",
          `Calcular ${p.desc}% do valor, apenas se o valor for maior que R$ ${p.min}`,
          "Mostrar o desconto na tela",
          `Verificar se o valor é igual a R$ ${p.min}`
        ],
        correta: 1,
        gabarito: `O processamento é o cálculo do desconto — mas só acontece quando a condição é verdadeira. A leitura é entrada e o print é saída.`
      })
    },

    {
      id: "cond04",
      tipo: "completar",
      parametros: () => {
        const ref  = [0, 10, 20][Math.floor(Math.random()*3)];
        return { ref };
      },
      gerar: (p) => ({
        enunciado: `Um termômetro digital lê a temperatura, compara com ${p.ref}°C e mostra "Frio" se ela estiver abaixo, "Neutro" se for igual ou "Quente" se estiver acima.`,
        pergunta: "Complete o trecho que falta no código:",
        codigo: `temp = float(input("Temperatura: "))\n\nif temp < ${p.ref}:\n    print("Frio")\n___ temp == ${p.ref}:\n    print("Neutro")\nelse:\n    print("Quente")`,
        lacuna: "___",
        alternativas: ["if", "else", "elif", "and"],
        correta: 2,
        gabarito: `Quando há mais de duas situações possíveis, usamos <code>elif</code> para testar a segunda condição antes de ir ao <code>else</code>.`
      })
    },

    {
      id: "cond05",
      tipo: "identificar",
      parametros: () => {
        const taxa = [0.05, 0.08, 0.10][Math.floor(Math.random()*3)];
        const lim  = [500, 1000, 1500][Math.floor(Math.random()*3)];
        return { taxa, pct: (taxa*100).toFixed(0), lim };
      },
      gerar: (p) => ({
        enunciado: `Um banco cobra taxa de ${p.pct}% sobre saques acima de R$ ${p.lim}. O programa lê o valor do saque, decide se há taxa e calcula o valor dela, e por fim mostra a taxa na tela.`,
        pergunta: "Onde a condicional atua nesse problema?",
        codigo: `saque = float(input("Valor do saque: "))\n\nif saque > ${p.lim}:\n    taxa = saque * ${p.taxa}\nelse:\n    taxa = 0\n\nprint(f"Taxa cobrada: R$ {taxa}")`,
        alternativas: [
          "Na entrada — decide o que o usuário digita",
          "Na saída — decide o que será impresso na tela",
          "No processamento — decide se o cálculo da taxa acontece ou não",
          "Em todos os lugares ao mesmo tempo"
        ],
        correta: 2,
        gabarito: `A condicional fica no processamento: é ela que decide se a taxa é calculada ou fica em zero. A entrada (o <code>input</code>) e a saída (o <code>print</code>) acontecem sempre, fora do <code>if</code>.`
      })
    },

    {
      id: "cond06",
      tipo: "erro",
      parametros: () => {
        const n1 = [5, 8, 10, 15][Math.floor(Math.random()*4)];
        const n2 = [3, 6, 12, 20][Math.floor(Math.random()*4)];
        return { n1, n2 };
      },
      gerar: (p) => ({
        enunciado: `Um programa deve ler dois números e informar qual é o maior entre eles.`,
        pergunta: "O código abaixo tem um erro lógico. Qual é o problema?",
        codigo: `a = float(input("Primeiro número: "))\nb = float(input("Segundo número: "))\n\nif a > b:\n    print("O maior é:", b)\nelse:\n    print("O maior é:", a)`,
        alternativas: [
          "float() não deveria ser usado aqui",
          "O operador > está invertido, deveria ser <",
          "As mensagens estão trocadas: quando a > b, deveria imprimir a, não b",
          "Falta um elif para quando os números são iguais"
        ],
        correta: 2,
        gabarito: `Quando <code>a > b</code> é verdadeiro, o maior é <code>a</code> — mas o código imprime <code>b</code>. As variáveis nos prints estão trocadas.`
      })
    },

  ],

  laco: [

    {
      id: "laco01",
      tipo: "completar",
      parametros: () => {
        const n = [3, 4, 5][Math.floor(Math.random()*3)];
        return { n };
      },
      gerar: (p) => ({
        enunciado: `Um professor quer um programa que leia as notas de ${p.n} alunos uma a uma e mostre cada nota na tela.`,
        pergunta: `Complete o código para que o laço repita ${p.n} vezes:`,
        codigo: `for i in range(___):\n    nota = float(input(f"Nota do aluno {i+1}: "))\n    print("Nota:", nota)`,
        lacuna: "___",
        alternativas: [`${p.n - 1}`, `${p.n}`, `${p.n + 1}`, "i"],
        correta: 1,
        gabarito: `<code>range(${p.n})</code> gera ${p.n} repetições (de 0 a ${p.n-1}). O enunciado pede exatamente ${p.n} alunos.`
      })
    },

    {
      id: "laco02",
      tipo: "identificar",
      parametros: () => {
        const n = [3, 5, 10][Math.floor(Math.random()*3)];
        return { n };
      },
      gerar: (p) => ({
        enunciado: `Um programa deve calcular a soma de ${p.n} números digitados pelo usuário e mostrar o resultado ao final.`,
        pergunta: "Qual é a saída desse programa?",
        codigo: `soma = 0\n\nfor i in range(${p.n}):\n    numero = float(input("Digite um número: "))\n    soma = soma + numero\n\nprint("Soma total:", soma)`,
        alternativas: [
          `Os ${p.n} números digitados`,
          "Cada número logo após ser digitado",
          "A soma de todos os números, mostrada uma única vez ao final",
          `O número ${p.n}`
        ],
        correta: 2,
        gabarito: `O <code>print</code> está fora do laço — executa apenas uma vez, depois de todos os números terem sido somados. A saída é a soma total.`
      })
    },

    {
      id: "laco03",
      tipo: "erro",
      parametros: () => {
        const n = [3, 4, 5][Math.floor(Math.random()*3)];
        return { n };
      },
      gerar: (p) => ({
        enunciado: `Um programa deve ler ${p.n} produtos e mostrar o preço de cada um dentro do laço.`,
        pergunta: "O código abaixo tem um erro. Qual é o problema?",
        codigo: `for i in range(${p.n}):\n    preco = float(input(f"Preço do produto {i+1}: "))\n\nprint("Preço:", preco)`,
        alternativas: [
          `range(${p.n}) não funciona com float`,
          "O print está fora do laço — só mostra o último preço",
          "A variável preco deveria se chamar valor",
          "Falta um else após o for"
        ],
        correta: 1,
        gabarito: `O <code>print</code> está fora do laço (sem indentação). Por isso executa apenas uma vez, depois que o laço termina, mostrando só o último preço digitado.`
      })
    },

    {
      id: "laco04",
      tipo: "completar",
      parametros: () => {
        const n = [3, 5, 4][Math.floor(Math.random()*3)];
        return { n };
      },
      gerar: (p) => ({
        enunciado: `Uma escola quer calcular a média das notas de ${p.n} alunos. O programa lê cada nota dentro de um laço e calcula a média ao final.`,
        pergunta: "Complete o trecho que acumula as notas:",
        codigo: `soma = 0\nfor i in range(${p.n}):\n    nota = float(input("Nota: "))\n    soma = ___\n\nmedia = soma / ${p.n}\nprint("Média:", media)`,
        lacuna: "___",
        alternativas: [
          "nota",
          "soma + nota",
          "soma * nota",
          "media + nota"
        ],
        correta: 1,
        gabarito: `Para acumular valores, somamos o total anterior com o novo valor: <code>soma = soma + nota</code>. Só atribuir <code>nota</code> perderia os valores anteriores.`
      })
    },

    {
      id: "laco05",
      tipo: "identificar",
      parametros: () => {
        const n = [3, 4, 5][Math.floor(Math.random()*3)];
        return { n };
      },
      gerar: (p) => ({
        enunciado: `Um programa deve mostrar a tabuada de um número digitado pelo usuário, de 1 até ${p.n}.`,
        pergunta: "Quais são as entradas e a saída desse programa?",
        codigo: `numero = int(input("Digite um número: "))\n\nfor i in range(1, ${p.n+1}):\n    print(numero, "x", i, "=", numero * i)`,
        alternativas: [
          `Entrada: número e i. Saída: os ${p.n} resultados da tabuada`,
          "Entrada: apenas o número digitado. Saída: os resultados da tabuada",
          `Entrada: número e ${p.n}. Saída: apenas o último resultado`,
          "Entrada: nenhuma. Saída: a tabuada completa"
        ],
        correta: 1,
        gabarito: `Só o <code>numero</code> vem do usuário via <code>input()</code>. O <code>i</code> é gerado automaticamente pelo <code>range</code> — não é uma entrada. A saída são todos os resultados impressos dentro do laço.`
      })
    },

  ],

  // =====================================================
  // NOVAS QUESTÕES SEQUENCIAL (seq08 a seq11)
  // =====================================================

};

QUESTOES.sequencial.push(

    {
      id: "seq08",
      tipo: "identificar",
      parametros: () => {
        const pares = [[2, 3], [4, 5], [1, 2], [3, 6], [5, 2]];
        const [a, b] = pares[Math.floor(Math.random()*pares.length)];
        return { a, b };
      },
      gerar: (p) => ({
        enunciado: `Uma loja quer somar a quantidade de itens de dois pedidos. O programa lê as duas quantidades e mostra o total.`,
        pergunta: `Se o usuário digitar ${p.a} e depois ${p.b}, o que aparece na tela?`,
        codigo: `pedido1 = input("Itens do pedido 1: ")\npedido2 = input("Itens do pedido 2: ")\n\ntotal = pedido1 + pedido2\nprint("Total de itens:", total)`,
        alternativas: [
          `Total de itens: ${p.a + p.b}`,
          `Total de itens: ${p.a}${p.b}`,
          `Total de itens: ${p.a} + ${p.b}`,
          "O programa acusa erro"
        ],
        correta: 1,
        gabarito: `O <code>input()</code> devolve texto. Com texto, o <code>+</code> não soma: ele junta um texto ao outro. Por isso <code>"${p.a}" + "${p.b}"</code> vira <code>${p.a}${p.b}</code>. Para somar de verdade, os valores precisam ser convertidos com <code>int(input(...))</code>.`
      })
    },

    {
      id: "seq09",
      tipo: "identificar",
      parametros: () => {
        const peso = [60, 70, 80, 90][Math.floor(Math.random()*4)];
        const alt  = [1.60, 1.70, 1.75, 1.80][Math.floor(Math.random()*4)];
        return { peso, alt, imc: (peso / (alt * alt)).toFixed(1) };
      },
      gerar: (p) => ({
        enunciado: `Um programa calcula o IMC de uma pessoa. O usuário digita o peso em kg e a altura em metros. A fórmula é: IMC = peso / (altura × altura).`,
        pergunta: "Qual é o processamento desse problema?",
        codigo: `peso = float(input("Peso (kg): "))\naltura = float(input("Altura (m): "))\n\nimc = peso / (altura * altura)\n\nprint("IMC:", imc)`,
        alternativas: [
          "Ler o peso e a altura do usuário",
          "Mostrar o IMC na tela",
          "Calcular o IMC dividindo o peso pela altura ao quadrado",
          "Verificar se o IMC é normal ou não"
        ],
        correta: 2,
        gabarito: `O processamento é o cálculo: <code>imc = peso / (altura * altura)</code>. A leitura é entrada, o print é saída. O programa não verifica se o IMC é normal — isso seria uma condicional.`
      })
    },

    {
      id: "seq10",
      tipo: "erro",
      parametros: () => {
        const n1 = [5, 7, 8][Math.floor(Math.random()*3)];
        const n2 = [3, 4, 6][Math.floor(Math.random()*3)];
        return { n1, n2, soma: n1 + n2 };
      },
      gerar: (p) => ({
        enunciado: `Um programa deve ler dois números inteiros digitados pelo usuário e mostrar a soma deles.`,
        pergunta: "O código abaixo tem um erro. Qual é o problema?",
        codigo: `n1 = int(input("Primeiro número: "))\nn2 = int(input("Segundo número: "))\n\nprint("Soma:", n1 + n2)\nn3 = n1 + n2`,
        alternativas: [
          "int() não funciona com input()",
          "Não é possível somar dentro do print()",
          "A variável n3 é calculada depois do print — o resultado não aparece na tela",
          "Falta converter n3 para string antes de imprimir"
        ],
        correta: 2,
        gabarito: `O <code>print</code> mostra <code>n1 + n2</code> diretamente — isso funciona. Mas a variável <code>n3</code> é criada depois do print e nunca é usada. O erro lógico é guardar o resultado numa variável que não serve para nada nesse código.`
      })
    },

    {
      id: "seq11",
      tipo: "completar",
      parametros: () => {
        const valor = [20, 25, 30, 40][Math.floor(Math.random()*4)];
        return { valor };
      },
      gerar: (p) => ({
        enunciado: `Um freelancer cobra R$ ${p.valor} por hora de trabalho. O programa lê quantas horas ele trabalhou, calcula o valor a receber e mostra esse valor na tela.`,
        pergunta: "O que deve substituir ___ para aparecer o valor a receber?",
        codigo: `valor_hora = ${p.valor}\nhoras = int(input("Horas trabalhadas: "))\n\ntotal = valor_hora * horas\n\nprint(f"Total a receber: R$ {___}")`,
        lacuna: "___",
        alternativas: [
          "valor_hora",
          "total",
          "horas",
          "valor"
        ],
        correta: 1,
        gabarito: `Na f-string, dentro das chaves vai o nome da variável cujo valor deve aparecer. O resultado da conta ficou guardado em <code>total</code>. <code>valor_hora</code> e <code>horas</code> são só os dados usados na conta, e <code>valor</code> nem existe no programa.`
      })
    }

);

QUESTOES.condicional.push(

    {
      id: "cond07",
      tipo: "completar",
      parametros: () => {
        const min = [5, 6, 7][Math.floor(Math.random()*3)];
        return { min };
      },
      gerar: (p) => ({
        enunciado: `Um sistema de escola lê a média e o percentual de faltas de um aluno, verifica se ele está aprovado e mostra "Aprovado" ou "Reprovado". Para ser aprovado, a média precisa ser maior ou igual a ${p.min} E o aluno não pode ter mais de 25% de faltas.`,
        pergunta: "Complete a condição corretamente:",
        codigo: `media = float(input("Média: "))\nfaltas = float(input("% de faltas: "))\n\nif media >= ${p.min} ___ faltas <= 25:\n    print("Aprovado")\nelse:\n    print("Reprovado")`,
        lacuna: "___",
        alternativas: ["or", "not", "and", "+"],
        correta: 2,
        gabarito: `As duas condições precisam ser verdadeiras ao mesmo tempo — média suficiente E faltas dentro do limite. Para isso usamos <code>and</code>. Com <code>or</code>, bastaria uma delas ser verdadeira.`
      })
    },

    {
      id: "cond08",
      tipo: "identificar",
      parametros: () => {
        const turno = ["manhã", "tarde", "noite"][Math.floor(Math.random()*3)];
        return { turno };
      },
      gerar: (p) => ({
        enunciado: `Um programa lê a hora atual, escolhe uma saudação e mostra essa saudação na tela: "Bom dia" de 6 até antes de 12, "Boa tarde" de 12 até antes de 18, e "Boa noite" nos demais horários.`,
        pergunta: "Onde a condicional atua nesse problema?",
        codigo: `hora = int(input("Hora atual: "))\n\nif hora >= 6 and hora < 12:\n    saudacao = "Bom dia!"\nelif hora >= 12 and hora < 18:\n    saudacao = "Boa tarde!"\nelse:\n    saudacao = "Boa noite!"\n\nprint(saudacao)`,
        alternativas: [
          "Na entrada — decide o que o usuário digita",
          "No processamento — escolhe qual saudação fica guardada na variável",
          "Na saída — o print escolhe sozinho qual mensagem mostrar",
          "Em nenhum lugar — o programa não tem condicional"
        ],
        correta: 1,
        gabarito: `O <code>if</code>/<code>elif</code>/<code>else</code> fica no processamento: ele escolhe qual texto vai para a variável <code>saudacao</code>. A saída é uma só, o <code>print</code> no final, que mostra o que foi escolhido.`
      })
    },

    {
      id: "cond09",
      tipo: "erro",
      parametros: () => {
        const val = [100, 200, 500][Math.floor(Math.random()*3)];
        return { val };
      },
      gerar: (p) => ({
        enunciado: `Um caixa eletrônico lê o saldo e o valor do saque, verifica se o saldo é suficiente e mostra "Saque realizado!" ou "Saldo insuficiente".`,
        pergunta: "O código tem um erro lógico. Qual é o problema?",
        codigo: `saldo = float(input("Saldo: "))\nsaque = float(input("Valor do saque: "))\n\nif saque > saldo:\n    print("Saque realizado!")\nelse:\n    print("Saldo insuficiente")`,
        alternativas: [
          "float() não deveria ser usado para valores monetários",
          "A condição está invertida — saque só é possível se saldo >= saque",
          "Falta um elif para quando os valores são iguais",
          "O else deveria ser elif"
        ],
        correta: 1,
        gabarito: `A condição está ao contrário: <code>saque > saldo</code> libera o saque quando ele é maior que o saldo — o oposto do correto. Deveria ser <code>saldo >= saque</code> para permitir o saque apenas quando há saldo suficiente.`
      })
    },

    {
      id: "cond10",
      tipo: "completar",
      parametros: () => {
        const ano = [2024, 2023, 2022, 2025][Math.floor(Math.random()*4)];
        return { ano };
      },
      gerar: (p) => ({
        enunciado: `Um programa lê um ano, verifica se ele é bissexto e mostra o resultado. Um ano é bissexto se for divisível por 4. O operador de resto em Python é %.`,
        pergunta: "Complete a condição:",
        codigo: `ano = int(input("Digite o ano: "))\n\nif ano ___ 4 == 0:\n    print("Ano bissexto")\nelse:\n    print("Não é bissexto")`,
        lacuna: "___",
        alternativas: ["/", "//", "%", "*"],
        correta: 2,
        gabarito: `O operador <code>%</code> retorna o resto da divisão. Se <code>ano % 4 == 0</code>, o resto é zero — ou seja, o ano é divisível por 4 e portanto bissexto.`
      })
    }

);

// =====================================================
// NOVAS QUESTÕES (dez/2026): seq12–seq15, cond11–cond15, laco06–laco10
// Base passa a ter 15 de sequencial, 15 de condicional e 10 de laço.
// =====================================================

QUESTOES.sequencial.push(

    {
      id: "seq12",
      tipo: "completar",
      parametros: () => {
        const canais = [2, 4, 5, 7, 9, 11, 12, 13];
        const i = Math.floor(Math.random()*canais.length);
        let j = Math.floor(Math.random()*(canais.length - 1));
        if (j >= i) j++;
        return { atual: canais[i], anterior: canais[j] };
      },
      gerar: (p) => ({
        enunciado: `Uma TV guarda o canal atual e o canal anterior. Quando o usuário aperta o botão "Voltar", os dois valores devem ser trocados: o canal anterior passa a ser o atual, e o atual passa a ser o anterior.`,
        pergunta: "Complete a linha que falta para fazer a troca:",
        codigo: `atual = ${p.atual}\nanterior = ${p.anterior}\n\naux = atual\natual = ___\nanterior = aux\n\nprint("Atual:", atual, "Anterior:", anterior)`,
        lacuna: "___",
        alternativas: [
          "aux",
          "anterior",
          "atual",
          "aux + anterior"
        ],
        correta: 1,
        gabarito: `A variável <code>aux</code> guarda o canal atual antes que ele seja perdido. Depois, <code>atual</code> recebe o valor de <code>anterior</code>, e por fim <code>anterior</code> recebe o que estava guardado em <code>aux</code>. Sem a variável auxiliar, o primeiro valor seria apagado na primeira atribuição.`
      })
    },

    {
      id: "seq13",
      tipo: "erro",
      parametros: () => {
        const preco = [2.5, 3.0, 4.0][Math.floor(Math.random()*3)];
        return { preco };
      },
      gerar: (p) => ({
        enunciado: `Uma operadora cobra R$ ${p.preco.toFixed(2)} por GB de dados móveis. O programa lê quantos GB o cliente consumiu e mostra o valor da conta.`,
        pergunta: "O código abaixo tem um erro. Qual é o problema?",
        codigo: `preco_gb = ${p.preco}\nconsumo = float(input("GB consumidos: "))\n\nprint("Valor da conta: R$", conta)\nconta = consumo * preco_gb`,
        alternativas: [
          "float() não pode ser usado junto com input()",
          "O print usa a variável conta antes de ela ser calculada",
          "A conta deveria ser uma soma, e não uma multiplicação",
          "preco_gb também deveria ser lido com input()"
        ],
        correta: 1,
        gabarito: `Em um programa sequencial, as linhas são executadas de cima para baixo. O <code>print</code> tenta mostrar <code>conta</code> antes da linha que a calcula, e o Python acusa erro porque a variável ainda não existe. O cálculo deve vir antes do <code>print</code>.`
      })
    },

    {
      id: "seq14",
      tipo: "identificar",
      parametros: () => {
        const conta = ["internet", "energia", "água"][Math.floor(Math.random()*3)];
        return { conta };
      },
      gerar: (p) => ({
        enunciado: `Os moradores de uma casa querem dividir igualmente a conta de ${p.conta}. O programa lê o valor da conta e o número de moradores e calcula quanto cada um paga.`,
        pergunta: "Qual é a saída desse programa?",
        codigo: `conta = float(input("Valor da conta: "))\nmoradores = int(input("Número de moradores: "))\n\nvalor_pessoa = conta / moradores\n\nprint("Cada morador paga: R$", valor_pessoa)`,
        alternativas: [
          "O valor da conta e o número de moradores",
          "O valor que cada morador paga",
          "Apenas o número de moradores",
          "O valor total da conta"
        ],
        correta: 1,
        gabarito: `O valor da conta e o número de moradores são <em>entradas</em>, lidas com <code>input()</code>. A divisão é o processamento. A saída é o que o <code>print</code> mostra: o valor que cada morador paga.`
      })
    },

    {
      id: "seq15",
      tipo: "identificar",
      parametros: () => {
        const vols = [10, 15, 20, 25, 30, 40];
        const i = Math.floor(Math.random()*vols.length);
        let j = Math.floor(Math.random()*(vols.length - 1));
        if (j >= i) j++;
        return { antigo: vols[i], novo: vols[j] };
      },
      gerar: (p) => ({
        enunciado: `Antes de mudar o volume de uma caixa de som, o programa guarda o volume antigo numa variável de backup.`,
        pergunta: "O que aparece na tela?",
        codigo: `volume = ${p.antigo}\nbackup = volume\nvolume = ${p.novo}\n\nprint("Backup:", backup)`,
        alternativas: [
          `Backup: ${p.novo}`,
          `Backup: ${p.antigo}`,
          "Backup: volume",
          `Backup: ${p.antigo + p.novo}`
        ],
        correta: 1,
        gabarito: `A linha <code>backup = volume</code> copia o valor que <code>volume</code> tem naquele momento, ${p.antigo}. Quando <code>volume</code> muda depois, <code>backup</code> continua com ${p.antigo}, porque as linhas são executadas uma de cada vez, de cima para baixo.`
      })
    }

);

QUESTOES.condicional.push(

    {
      id: "cond11",
      tipo: "completar",
      parametros: () => {
        const limite = [15, 20, 30][Math.floor(Math.random()*3)];
        return { limite };
      },
      gerar: (p) => ({
        enunciado: `Um celular lê o nível da bateria, compara com ${p.limite}% e mostra uma mensagem: se a bateria estiver abaixo de ${p.limite}%, pede para ativar o modo economia; nos outros casos, mostra "Bateria OK".`,
        pergunta: "Complete a condição corretamente:",
        codigo: `bateria = int(input("Nível da bateria (%): "))\n\nif bateria ___ ${p.limite}:\n    print("Bateria fraca! Ative o modo economia.")\nelse:\n    print("Bateria OK")`,
        lacuna: "___",
        alternativas: [">", "<", "==", ">="],
        correta: 1,
        gabarito: `O enunciado diz "abaixo de ${p.limite}%", então o operador é <code>&lt;</code>. Com <code>&gt;</code>, o aviso apareceria justamente quando a bateria está cheia.`
      })
    },

    {
      id: "cond12",
      tipo: "erro",
      parametros: () => {
        const pin = [1234, 4321, 2580][Math.floor(Math.random()*3)];
        return { pin };
      },
      gerar: (p) => ({
        enunciado: `Um celular lê o PIN digitado, compara com o PIN correto, ${p.pin}, e mostra "Celular desbloqueado" se for igual ou "PIN incorreto" se for diferente.`,
        pergunta: "O código abaixo tem um erro. Qual é o problema?",
        codigo: `pin = int(input("Digite o PIN: "))\n\nif pin = ${p.pin}:\n    print("Celular desbloqueado")\nelse:\n    print("PIN incorreto")`,
        alternativas: [
          "O PIN deveria ser lido sem int()",
          "Na comparação deve-se usar == e não =",
          "Falta um elif entre o if e o else",
          "O else deveria vir antes do if"
        ],
        correta: 1,
        gabarito: `Um <code>=</code> serve para guardar um valor numa variável. Para comparar, usamos <code>==</code>. Com <code>if pin = ${p.pin}:</code> o Python acusa erro de sintaxe. O certo é <code>if pin == ${p.pin}:</code>.`
      })
    },

    {
      id: "cond13",
      tipo: "identificar",
      parametros: () => {
        const franquia = [10, 20, 30][Math.floor(Math.random()*3)];
        const preco    = [5, 10][Math.floor(Math.random()*2)];
        return { franquia, preco };
      },
      gerar: (p) => ({
        enunciado: `Uma operadora cobra R$ ${p.preco} por GB usado além da franquia de ${p.franquia} GB. O programa lê quantos GB o cliente usou, verifica se ele passou da franquia e mostra a cobrança extra ou "Dentro da franquia".`,
        pergunta: `Se o cliente digitar exatamente ${p.franquia}, o que o programa mostra?`,
        codigo: `franquia = ${p.franquia}\nusado = int(input("GB usados no mês: "))\n\nif usado > franquia:\n    extra = (usado - franquia) * ${p.preco}\n    print("Cobrança extra: R$", extra)\nelse:\n    print("Dentro da franquia")`,
        alternativas: [
          "Dentro da franquia",
          "Cobrança extra: R$ 0",
          "As duas mensagens",
          "Nenhuma mensagem"
        ],
        correta: 0,
        gabarito: `Com ${p.franquia} GB, a condição <code>usado &gt; franquia</code> fica <code>${p.franquia} &gt; ${p.franquia}</code>, que é falsa, porque um número não é maior que ele mesmo. Por isso o programa pula o bloco do <code>if</code> e executa só o <code>else</code>. Em um <code>if</code>/<code>else</code>, sempre um dos dois blocos é executado, nunca os dois.`
      })
    },

    {
      id: "cond14",
      tipo: "completar",
      parametros: () => {
        const lim = [50, 100][Math.floor(Math.random()*2)];
        return { lim };
      },
      gerar: (p) => ({
        enunciado: `Um programa lê a velocidade da internet, classifica essa velocidade e mostra o resultado: menos de 10 Mbps é "lenta", de 10 até menos de ${p.lim} Mbps é "média", e ${p.lim} Mbps ou mais é "rápida".`,
        pergunta: "Complete a condição do elif:",
        codigo: `velocidade = float(input("Velocidade (Mbps): "))\n\nif velocidade < 10:\n    print("Internet lenta")\nelif ___:\n    print("Internet média")\nelse:\n    print("Internet rápida")`,
        lacuna: "___",
        alternativas: [
          `velocidade < ${p.lim}`,
          `velocidade > ${p.lim}`,
          `velocidade == ${p.lim}`,
          "velocidade < 10"
        ],
        correta: 0,
        gabarito: `O <code>elif</code> só é testado quando o <code>if</code> foi falso, ou seja, quando a velocidade já é 10 ou mais. Basta então verificar se ela é menor que ${p.lim}: <code>velocidade < ${p.lim}</code>. O que sobra cai no <code>else</code>.`
      })
    },

    {
      id: "cond15",
      tipo: "erro",
      parametros: () => {
        const min = [6, 7][Math.floor(Math.random()*2)];
        return { min };
      },
      gerar: (p) => ({
        enunciado: `Um programa lê a nota de um aluno, verifica se ele foi aprovado e mostra o resultado: com nota ${p.min} ou mais, mostra "Aprovado" e "Parabéns!"; caso contrário, mostra apenas "Reprovado".`,
        pergunta: "O código abaixo tem um erro. Qual é o problema?",
        codigo: `nota = float(input("Nota: "))\n\nif nota >= ${p.min}:\n    print("Aprovado")\nelse:\n    print("Reprovado")\nprint("Parabéns!")`,
        alternativas: [
          "O else deveria ser um elif",
          "O print(\"Parabéns!\") está fora do if e aparece para todos os alunos",
          "A nota deveria ser lida com int()",
          "O operador >= deveria ser >"
        ],
        correta: 1,
        gabarito: `Em Python, o que fica dentro do <code>if</code> é definido pela indentação. O <code>print("Parabéns!")</code> está sem recuo, fora do <code>if</code> e do <code>else</code>, então aparece sempre, até para quem foi reprovado. Ele deveria estar indentado logo abaixo de <code>print("Aprovado")</code>.`
      })
    }

);

QUESTOES.laco.push(

    {
      id: "laco06",
      tipo: "identificar",
      parametros: () => {
        const n = [3, 4, 5, 6][Math.floor(Math.random()*4)];
        return { n };
      },
      gerar: (p) => ({
        enunciado: `Um técnico usa um programa que mostra uma mensagem de teste de conexão várias vezes.`,
        pergunta: "Quantas vezes a mensagem aparece na tela?",
        codigo: `for i in range(${p.n}):\n    print("Testando conexão...")`,
        alternativas: [
          `${p.n - 1} vezes`,
          `${p.n} vezes`,
          `${p.n + 1} vezes`,
          "1 vez"
        ],
        correta: 1,
        gabarito: `<code>range(${p.n})</code> gera ${p.n} valores (de 0 a ${p.n - 1}). O <code>print</code> está dentro do laço, então a mensagem aparece ${p.n} vezes.`
      })
    },

    {
      id: "laco07",
      tipo: "completar",
      parametros: () => {
        const n = [4, 5, 6][Math.floor(Math.random()*3)];
        return { n };
      },
      gerar: (p) => ({
        enunciado: `Um programa lê as notas de ${p.n} alunos e conta quantos tiveram nota 7 ou mais.`,
        pergunta: "Complete a linha que faz a contagem:",
        codigo: `aprovados = 0\n\nfor i in range(${p.n}):\n    nota = float(input("Nota: "))\n    if nota >= 7:\n        aprovados = ___\n\nprint("Aprovados:", aprovados)`,
        lacuna: "___",
        alternativas: [
          "1",
          "aprovados + 1",
          "aprovados + nota",
          "nota"
        ],
        correta: 1,
        gabarito: `Para contar, somamos 1 ao valor anterior a cada aluno aprovado: <code>aprovados = aprovados + 1</code>. Com <code>aprovados = 1</code>, o contador nunca passaria de 1. Com <code>aprovados + nota</code>, o programa somaria as notas em vez de contar alunos.`
      })
    },

    {
      id: "laco08",
      tipo: "identificar",
      parametros: () => {
        const n = [3, 4][Math.floor(Math.random()*2)];
        const parciais = [];
        let s = 0;
        for (let k = 1; k <= n; k++) { s += k; parciais.push(s); }
        return { n, parciais };
      },
      gerar: (p) => {
        const lista = (v) => v.slice(0, -1).join(", ") + " e " + v[v.length - 1];
        const nums = Array.from({length: p.n}, (_, k) => k + 1);
        return {
          enunciado: `Um aluno escreveu o programa abaixo e quer saber o que aparece na tela antes de executá-lo.`,
          pergunta: "Quais valores aparecem na tela, um por linha?",
          codigo: `soma = 0\n\nfor i in range(1, ${p.n + 1}):\n    soma = soma + i\n    print(soma)`,
          alternativas: [
            lista(p.parciais),
            `Apenas ${p.parciais[p.n - 1]}`,
            lista(nums),
            lista([0].concat(p.parciais.slice(0, -1)))
          ],
          correta: 0,
          gabarito: `O <code>print</code> está dentro do laço, então mostra a soma a cada repetição. Seguindo o laço: ${p.parciais.map((v, k) => `com i = ${k + 1}, soma = ${v}`).join("; ")}. Por isso aparecem ${lista(p.parciais)}. A soma é atualizada antes do <code>print</code>, por isso o 0 não aparece.`
        };
      }
    },

    {
      id: "laco09",
      tipo: "erro",
      parametros: () => {
        const n = [3, 5, 7][Math.floor(Math.random()*3)];
        return { n };
      },
      gerar: (p) => ({
        enunciado: `Um programa deve somar o consumo de dados (em GB) de ${p.n} dias e mostrar o total ao final.`,
        pergunta: "O código abaixo tem um erro. Qual é o problema?",
        codigo: `for i in range(${p.n}):\n    total = 0\n    consumo = float(input(f"Consumo do dia {i+1}: "))\n    total = total + consumo\n\nprint("Consumo total:", total, "GB")`,
        alternativas: [
          "total = 0 está dentro do laço e zera a soma a cada repetição",
          `range(${p.n}) deveria ser range(${p.n + 1})`,
          "O print deveria estar dentro do laço",
          "float() não pode ser usado dentro do for"
        ],
        correta: 0,
        gabarito: `O acumulador deve começar em zero <em>uma vez só</em>, antes do laço. Como <code>total = 0</code> está dentro do <code>for</code>, a soma é zerada a cada dia, e no final aparece apenas o consumo do último dia.`
      })
    },

    {
      id: "laco10",
      tipo: "completar",
      parametros: () => {
        const n = [5, 8, 10][Math.floor(Math.random()*3)];
        return { n };
      },
      gerar: (p) => ({
        enunciado: `Uma TV deve mostrar a lista dos canais de 1 até ${p.n}, um por linha.`,
        pergunta: "O que deve substituir ___ para mostrar exatamente os canais de 1 até " + p.n + "?",
        codigo: `for canal in range(1, ___):\n    print("Canal", canal)`,
        lacuna: "___",
        alternativas: [
          `${p.n - 1}`,
          `${p.n}`,
          `${p.n + 1}`,
          "canal"
        ],
        correta: 2,
        gabarito: `O <code>range</code> para <em>antes</em> do segundo número. Para chegar até ${p.n}, é preciso escrever <code>range(1, ${p.n + 1})</code>. Com <code>range(1, ${p.n})</code>, o último canal seria ${p.n - 1}.`
      })
    }

);

// =====================================================
// LAÇO — questões 15, 16 e 19 (banco com 20 de cada assunto)
// =====================================================
QUESTOES.laco.push(

  {
    id: "laco15",
    tipo: "completar",
    parametros: () => ({ q: [3, 4, 5][Math.floor(Math.random() * 3)] }),
    gerar: (p) => ({
      enunciado: `O programa pergunta quantos alunos há na turma, lê a nota de cada um e mostra cada nota. A turma de hoje tem ${p.q} alunos, mas o programa deve servir para turmas de qualquer tamanho.`,
      pergunta: "O que deve substituir ___ para o laço ler uma nota de cada aluno?",
      codigo: `quantidade = int(input("Quantos alunos? "))\n\nfor i in range(___):\n    nota = float(input(f"Nota do aluno {i+1}: "))\n    print(f"Aluno {i+1}: {nota}")`,
      lacuna: "quantidade",
      alternativas: ["quantidade", `${p.q}`, "nota", "quantidade + 1"],
      correta: 0,
      gabarito: `O número de repetições deve vir da variável que guardou o que o usuário digitou: <code>range(quantidade)</code>. Escrever <code>${p.q}</code> só funciona para uma turma de ${p.q} alunos. <code>quantidade + 1</code> leria uma nota a mais, e <code>nota</code> ainda nem existe quando o laço começa.`
    })
  },

  {
    id: "laco16",
    tipo: "erro",
    parametros: () => ({ n: [3, 4, 5][Math.floor(Math.random() * 3)] }),
    gerar: (p) => ({
      enunciado: `Um caixa deve ler o preço de ${p.n} produtos, somar todos e mostrar o total da compra no final.`,
      pergunta: "O código abaixo tem um erro. Qual é o problema?",
      codigo: `total = 0\nfor i in range(${p.n}):\n    preco = float(input(f"Preço do produto {i+1}: "))\ntotal = total + preco\n\nprint(f"Total da compra: R$ {total}")`,
      alternativas: [
        "A linha total = total + preco está sem recuo, fora do laço, e só soma o último preço",
        "total = 0 deveria estar dentro do laço",
        `range(${p.n}) deveria ser range(${p.n + 1})`,
        "O print deveria estar dentro do laço"
      ],
      correta: 0,
      gabarito: `O que se repete é só o que está com recuo abaixo do <code>for</code>. Como <code>total = total + preco</code> está sem recuo, ela roda uma vez só, depois do laço, e soma apenas o último preço lido. Ela deve ficar com recuo, logo abaixo da leitura do preço.`
    })
  },

  {
    id: "laco19",
    tipo: "identificar",
    parametros: () => ({ d: [3, 4, 5, 6][Math.floor(Math.random() * 4)] }),
    gerar: (p) => ({
      enunciado: `Um programa pergunta por quantos dias o aluno estudou, lê as horas de estudo de cada dia e mostra o total de horas. Na primeira pergunta, o aluno digita <b>${p.d}</b>.`,
      pergunta: "Ao todo, quantas vezes o programa pede um valor ao usuário?",
      codigo: `dias = int(input("Quantos dias? "))\ntotal = 0\n\nfor i in range(dias):\n    horas = float(input(f"Horas de estudo no dia {i+1}: "))\n    total = total + horas\n\nprint(f"Total de horas: {total}")`,
      alternativas: [`${p.d + 1} vezes`, `${p.d} vezes`, `${p.d - 1} vezes`, "1 vez"],
      correta: 0,
      gabarito: `O primeiro <code>input()</code>, fora do laço, roda uma vez e pergunta quantos dias. Depois, o <code>input()</code> de dentro do laço roda ${p.d} vezes, uma por dia. Ao todo são ${p.d} + 1 = ${p.d + 1} vezes.`
    })
  }
);
