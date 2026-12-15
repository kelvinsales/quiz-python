// =====================================================
// TIPOS NOVOS DE QUESTÃO — proposta para revisão
// saida    : prever a saída (múltipla escolha)
// ordenar  : montar o programa com as linhas embaralhadas
// comparar : dois códigos parecidos; qual faz o que o enunciado pede
//
// Este arquivo é carregado só pelo quiz-firebase.html, depois do
// questoes.js. O quiz.html antigo não o carrega, porque não sabe
// mostrar questões do tipo "ordenar".
//
// Questão "ordenar": gerar() devolve linhas (na ordem certa) e,
// se houver, aceitas (outras ordens válidas, como índices de linhas).
// =====================================================

(function () {
  const sortear = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const fmt = (x) => Number.isInteger(x) ? `${x}.0` : `${x}`; // como o Python mostra um float
  const OPCOES_COMPARAR = ["Apenas o código 1", "Apenas o código 2", "Os dois códigos", "Nenhum dos dois"];

  // Monta a questão de comparar: o par é sorteado e a posição dos códigos também
  function montarComparar(par, trocar) {
    const c1 = trocar ? par.certo2 : par.certo1;
    const c2 = trocar ? par.certo1 : par.certo2;
    const cod1 = trocar ? par.codigo2 : par.codigo1;
    const cod2 = trocar ? par.codigo1 : par.codigo2;
    const correta = c1 && c2 ? 2 : c1 ? 0 : c2 ? 1 : 3;
    return {
      enunciado: par.enunciado,
      pergunta: "Qual código faz o que o enunciado pede?",
      codigo: `# Código 1\n${cod1}\n\n# Código 2\n${cod2}`,
      alternativas: OPCOES_COMPARAR,
      correta,
      gabarito: par.gabarito(trocar ? 2 : 1, trocar ? 1 : 2)
    };
  }

  // ---------------------------------------------------
  // SEQUENCIAL
  // ---------------------------------------------------
  QUESTOES.sequencial.push(

    {
      id: "seq16",
      tipo: "saida",
      parametros: () => ({ a: sortear([10, 20, 30]), b: sortear([3, 5, 7]), m: sortear([2, 3]) }),
      gerar: (p) => {
        const soma = p.a + p.b, bonus = soma * p.m;
        return {
          enunciado: `Num jogo, o programa lê os pontos da fase, soma ${p.b} pontos extras, calcula um bônus e zera os pontos para a próxima fase. Por fim, mostra os pontos e o bônus. O jogador digitou <b>${p.a}</b>.`,
          pergunta: "O que aparece na tela?",
          codigo: `pontos = int(input("Pontos da fase: "))\n\npontos = pontos + ${p.b}\nbonus = pontos * ${p.m}\npontos = 0\n\nprint(f"Pontos: {pontos}")\nprint(f"Bônus: {bonus}")`,
          alternativas: [
            `Pontos: 0\nBônus: ${bonus}`,
            `Pontos: ${soma}\nBônus: ${bonus}`,
            `Pontos: 0\nBônus: 0`,
            `Pontos: {pontos}\nBônus: {bonus}`
          ],
          correta: 0,
          gabarito: `O bônus é calculado quando <code>pontos</code> ainda vale ${soma}, então <code>bonus</code> fica com ${bonus}. Só depois <code>pontos</code> recebe 0. Zerar <code>pontos</code> não muda <code>bonus</code>, que já tinha guardado o seu valor.`
        };
      }
    },

    {
      id: "seq17",
      tipo: "ordenar",
      parametros: () => ({ cenario: sortear([0, 1, 2]) }),
      gerar: (p) => {
        const cenarios = [
          {
            enunciado: "Monte um programa que lê o preço de um produto e a quantidade comprada, calcula o total, aplica 10% de desconto e mostra o valor final.",
            linhas: [
              `preco = float(input("Preço do produto: "))`,
              `quantidade = int(input("Quantidade: "))`,
              `total = preco * quantidade`,
              `com_desconto = total * 0.9`,
              `print(f"Total com desconto: R$ {com_desconto}")`
            ]
          },
          {
            enunciado: "Monte um programa que lê a franquia do plano de internet e quantos GB já foram usados, calcula quanto resta, converte esse resto para MB e mostra o resultado.",
            linhas: [
              `plano = int(input("Franquia do plano (GB): "))`,
              `usado = int(input("GB já usados: "))`,
              `restante = plano - usado`,
              `em_mb = restante * 1024`,
              `print(f"Restam {em_mb} MB")`
            ]
          },
          {
            enunciado: "Monte um programa que lê duas notas de um aluno, soma as duas, calcula a média e mostra a média.",
            linhas: [
              `nota1 = float(input("Nota 1: "))`,
              `nota2 = float(input("Nota 2: "))`,
              `soma = nota1 + nota2`,
              `media = soma / 2`,
              `print(f"Média: {media}")`
            ]
          }
        ];
        const c = cenarios[p.cenario];
        return {
          enunciado: c.enunciado,
          pergunta: "Toque nas linhas na ordem em que elas devem ficar no programa.",
          codigo: c.linhas.join("\n"),
          linhas: c.linhas,
          aceitas: [[1, 0, 2, 3, 4]], // as duas leituras podem trocar de lugar
          gabarito: `<b>Entrada:</b> as duas linhas com <code>input()</code>, em qualquer ordem. <b>Processamento:</b> as duas contas, nessa ordem, porque a segunda usa o resultado da primeira. <b>Saída:</b> o <code>print</code>, por último, quando o valor já foi calculado.`
        };
      }
    },

    {
      id: "seq18",
      tipo: "comparar",
      parametros: () => ({ trocar: Math.random() < 0.5 }),
      gerar: (p) => montarComparar({
        enunciado: "O programa deve ler o salário e o valor do aumento, calcular o novo salário e mostrar o salário antigo e o novo.",
        codigo1:
`salario = float(input("Salário: "))
aumento = float(input("Aumento: "))

salario = salario + aumento

print(f"Antigo: R$ {salario}")
print(f"Novo: R$ {salario}")`,
        codigo2:
`salario = float(input("Salário: "))
aumento = float(input("Aumento: "))

novo = salario + aumento

print(f"Antigo: R$ {salario}")
print(f"Novo: R$ {novo}")`,
        certo1: false, certo2: true,
        gabarito: (errado, certo) => `No código ${errado}, a conta guarda o resultado na própria variável <code>salario</code>, e o valor antigo se perde. As duas linhas mostram o salário novo. O código ${certo} guarda o resultado numa variável nova, <code>novo</code>, e ainda tem o salário antigo para mostrar.`
      }, p.trocar)
    }
  );

  // ---------------------------------------------------
  // CONDICIONAL
  // ---------------------------------------------------
  QUESTOES.condicional.push(

    {
      id: "cond16",
      tipo: "saida",
      parametros: () => ({ v: sortear([50, 60, 61, 75, 80, 81, 95]) }),
      gerar: (p) => {
        const sit = p.v > 80 ? "Multa grave" : p.v > 60 ? "Multa leve" : "Dentro do limite";
        const linha = (s) => `${p.v} km/h: ${s}`;
        const outras = ["Multa grave", "Multa leve", "Dentro do limite"].filter(s => s !== sit);
        // distrator: duas linhas, como se o elif também rodasse
        const duas = p.v > 60 ? `${linha("Multa grave")}\n${linha("Multa leve")}` : `${linha("Multa leve")}\n${linha("Dentro do limite")}`;
        const alts = [linha(sit), linha(outras[0]), linha(outras[1]), duas];
        let gab;
        if (p.v > 80) gab = `${p.v} é maior que 80, então a primeira condição já é verdadeira e <code>situacao</code> recebe "Multa grave". Depois de um bloco executado, o <code>elif</code> e o <code>else</code> são pulados.`;
        else if (p.v > 60) gab = `${p.v} &gt; 80 é falso, então o programa testa o <code>elif</code>: ${p.v} &gt; 60 é verdadeiro, e <code>situacao</code> recebe "Multa leve".${p.v === 80 ? " Note que 80 não é maior que 80." : ""}`;
        else gab = `${p.v} &gt; 80 e ${p.v} &gt; 60 são falsos${p.v === 60 ? " (60 não é maior que 60)" : ""}, então só o <code>else</code> é executado.`;
        return {
          enunciado: `Um radar lê a velocidade de um carro, classifica a situação conforme o limite de 60 km/h e mostra o resultado. O radar registrou <b>${p.v}</b> km/h.`,
          pergunta: "O que aparece na tela?",
          codigo: `velocidade = int(input("Velocidade (km/h): "))\nlimite = 60\n\nif velocidade > limite + 20:\n    situacao = "Multa grave"\nelif velocidade > limite:\n    situacao = "Multa leve"\nelse:\n    situacao = "Dentro do limite"\n\nprint(f"{velocidade} km/h: {situacao}")`,
          alternativas: alts,
          correta: 0,
          gabarito: gab + " Só um dos blocos é executado, e o <code>print</code> no final mostra uma linha só."
        };
      }
    },

    {
      id: "cond17",
      tipo: "ordenar",
      parametros: () => ({ cenario: sortear([0, 1]) }),
      gerar: (p) => {
        const cenarios = [
          {
            enunciado: "Monte um programa que lê a idade de uma pessoa, verifica se ela já pode votar (16 anos ou mais) e mostra o resultado numa frase.",
            linhas: [
              `idade = int(input("Idade: "))`,
              `if idade >= 16:`,
              `    situacao = "pode votar"`,
              `else:`,
              `    situacao = "ainda não pode votar"`,
              `print(f"Com {idade} anos, você {situacao}.")`
            ],
            aceitas: [],
            gab: `<b>Entrada:</b> a leitura da idade. <b>Processamento:</b> o <code>if</code>/<code>else</code>, que escolhe a frase; cada linha com recuo fica logo abaixo do seu <code>if</code> ou <code>else</code>. <b>Saída:</b> o <code>print</code>, sem recuo, depois da decisão.`
          },
          {
            enunciado: "Monte um programa que lê duas notas, calcula a média, decide se o aluno foi aprovado (média 7 ou mais) e mostra a média e o resultado.",
            linhas: [
              `nota1 = float(input("Nota 1: "))`,
              `nota2 = float(input("Nota 2: "))`,
              `media = (nota1 + nota2) / 2`,
              `if media >= 7:`,
              `    resultado = "Aprovado"`,
              `else:`,
              `    resultado = "Reprovado"`,
              `print(f"Média {media}: {resultado}")`
            ],
            aceitas: [[1, 0, 2, 3, 4, 5, 6, 7]],
            gab: `<b>Entrada:</b> as duas leituras, em qualquer ordem. <b>Processamento:</b> primeiro a média, depois o <code>if</code>/<code>else</code>, que usa a média para decidir. <b>Saída:</b> o <code>print</code>, sem recuo, no final.`
          }
        ];
        const c = cenarios[p.cenario];
        return {
          enunciado: c.enunciado,
          pergunta: "Toque nas linhas na ordem em que elas devem ficar no programa.",
          codigo: c.linhas.join("\n"),
          linhas: c.linhas,
          aceitas: c.aceitas,
          gabarito: c.gab
        };
      }
    },

    {
      id: "cond18",
      tipo: "comparar",
      parametros: () => ({ par: sortear([0, 1, 2]), trocar: Math.random() < 0.5 }),
      gerar: (p) => {
        const pares = [
          {
            enunciado: "Uma loja lê o valor da compra, decide o frete e mostra o resultado: compras a partir de R$ 100 têm frete grátis; abaixo disso, o frete é R$ 15.",
            codigo1:
`valor = float(input("Valor da compra: "))

if valor > 100:
    frete = 0
else:
    frete = 15

print(f"Frete: R$ {frete}")`,
            codigo2:
`valor = float(input("Valor da compra: "))

if valor >= 100:
    frete = 0
else:
    frete = 15

print(f"Frete: R$ {frete}")`,
            certo1: false, certo2: true,
            gabarito: (errado, certo) => `"A partir de R$ 100" inclui o próprio 100. No código ${errado}, uma compra de exatamente R$ 100 paga frete, porque 100 &gt; 100 é falso. O código ${certo} usa <code>&gt;=</code> e dá frete grátis também para R$ 100.`
          },
          {
            enunciado: "O programa lê a nota de um aluno, decide o resultado e mostra: com nota 7 ou mais, \"Aprovado\"; com nota menor que 7, \"Reprovado\".",
            codigo1:
`nota = float(input("Nota: "))

if nota >= 7:
    resultado = "Aprovado"
else:
    resultado = "Reprovado"

print(f"Resultado: {resultado}")`,
            codigo2:
`nota = float(input("Nota: "))

if nota >= 7:
    resultado = "Aprovado"
if nota < 7:
    resultado = "Reprovado"

print(f"Resultado: {resultado}")`,
            certo1: true, certo2: true,
            gabarito: () => `Os dois funcionam. Com <code>if</code>/<code>else</code>, o <code>else</code> pega tudo o que não passou no <code>if</code>. Com dois <code>if</code>, as condições <code>nota &gt;= 7</code> e <code>nota &lt; 7</code> nunca são verdadeiras juntas e uma delas sempre é, então só uma atribuição acontece. O <code>if</code>/<code>else</code> é mais simples, porque testa uma vez só.`
          },
          {
            enunciado: "Um termômetro lê a temperatura, classifica e mostra: 30 °C ou mais é \"Quente\"; de 20 °C até menos de 30 °C é \"Agradável\"; abaixo de 20 °C é \"Frio\".",
            codigo1:
`temp = float(input("Temperatura: "))

if temp >= 20:
    clima = "Agradável"
elif temp >= 30:
    clima = "Quente"
else:
    clima = "Frio"

print(f"Clima: {clima}")`,
            codigo2:
`temp = float(input("Temperatura: "))

if temp >= 30:
    clima = "Quente"
elif temp >= 20:
    clima = "Agradável"
else:
    clima = "Frio"

print(f"Clima: {clima}")`,
            certo1: false, certo2: true,
            gabarito: (errado, certo) => `No código ${errado}, uma temperatura de 35 °C já passa no primeiro teste (35 &gt;= 20) e vira "Agradável"; o <code>elif temp &gt;= 30</code> nunca é alcançado. O código ${certo} testa primeiro a faixa mais alta, por isso cada temperatura cai na faixa certa.`
          }
        ];
        return montarComparar(pares[p.par], p.trocar);
      }
    }
  );

  // ---------------------------------------------------
  // LAÇO (básico)
  // ---------------------------------------------------
  QUESTOES.laco.push(

    {
      id: "laco11",
      tipo: "saida",
      parametros: () => {
        const ini = sortear([0, 1]);
        const fim = ini + sortear([2, 3, 4]);
        return { ini, fim };
      },
      gerar: (p) => {
        const faixa = (a, b) => { const r = []; for (let i = a; i < b; i++) r.push(i); return r; };
        const lin = (arr) => arr.map(i => `Tentativa ${i}`);
        const rangeTxt = p.ini === 0 ? `range(${p.fim})` : `range(${p.ini}, ${p.fim})`;
        const certa = faixa(p.ini, p.fim);
        const alts = [
          [...lin(certa), "Fim"].join("\n"),
          [...lin(faixa(p.ini, p.fim + 1)), "Fim"].join("\n"),
          [...lin(faixa(p.ini + 1, p.fim + 1)), "Fim"].join("\n"),
          certa.map(i => `Tentativa ${i}\nFim`).join("\n")
        ];
        return {
          enunciado: `Um programa tenta se conectar à rede algumas vezes, mostrando o número de cada tentativa, e depois avisa que terminou.`,
          pergunta: "O que aparece na tela?",
          codigo: `for i in ${rangeTxt}:\n    print(f"Tentativa {i}")\n\nprint("Fim")`,
          alternativas: alts,
          correta: 0,
          gabarito: `<code>${rangeTxt}</code> gera ${certa.join(", ")}: começa em ${p.ini} e para antes de ${p.fim}. O <code>print("Fim")</code> está sem recuo, fora do <code>for</code>, então aparece uma vez só, depois da última tentativa.`
        };
      }
    },

    {
      id: "laco12",
      tipo: "ordenar",
      parametros: () => ({ cenario: sortear([0, 1]), n: sortear([5, 7]) }),
      gerar: (p) => {
        const cenarios = [
          {
            enunciado: `Monte um programa que lê o gasto de cada um dos ${p.n} dias, soma tudo e mostra o total no final.`,
            linhas: [
              `total = 0`,
              `for i in range(${p.n}):`,
              `    gasto = float(input(f"Gasto do dia {i+1}: "))`,
              `    total = total + gasto`,
              `print(f"Total gasto: R$ {total}")`
            ]
          },
          {
            enunciado: `Monte um programa que lê o consumo de dados (em GB) de cada um dos ${p.n} dias, soma tudo e mostra o total no final.`,
            linhas: [
              `total = 0`,
              `for i in range(${p.n}):`,
              `    consumo = float(input(f"Consumo do dia {i+1}: "))`,
              `    total = total + consumo`,
              `print(f"Consumo total: {total} GB")`
            ]
          }
        ];
        const c = cenarios[p.cenario];
        return {
          enunciado: c.enunciado,
          pergunta: "Toque nas linhas na ordem em que elas devem ficar no programa.",
          codigo: c.linhas.join("\n"),
          linhas: c.linhas,
          aceitas: [],
          gabarito: `<code>total = 0</code> vem antes do <code>for</code>, para o acumulador começar em zero uma vez só. Dentro do laço, com recuo, ficam a <b>entrada</b> (ler o valor do dia) e o <b>processamento</b> (somar ao total), que se repetem ${p.n} vezes. A <b>saída</b>, o <code>print</code> sem recuo, vem depois do laço e mostra o total uma vez.`
        };
      }
    },

    {
      id: "laco13",
      tipo: "comparar",
      parametros: () => ({ par: sortear([0, 1]), trocar: Math.random() < 0.5 }),
      gerar: (p) => {
        const pares = [
          {
            enunciado: "O programa deve ler 4 valores, somar todos e mostrar <b>só o total</b>, uma vez, no final.",
            codigo1:
`total = 0
for i in range(4):
    valor = float(input(f"Valor {i+1}: "))
    total = total + valor
    print(f"Total: {total}")`,
            codigo2:
`total = 0
for i in range(4):
    valor = float(input(f"Valor {i+1}: "))
    total = total + valor
print(f"Total: {total}")`,
            certo1: false, certo2: true,
            gabarito: (errado, certo) => `A diferença está no recuo do <code>print</code>. No código ${errado}, o <code>print</code> está dentro do <code>for</code> e mostra o total parcial 4 vezes. No código ${certo}, ele está fora do laço e mostra só o total final.`
          },
          {
            enunciado: "O programa deve mostrar os números de 1 a 5, um por linha.",
            codigo1:
`for i in range(1, 6):
    print(f"Número {i}")`,
            codigo2:
`for i in range(5):
    print(f"Número {i + 1}")`,
            certo1: true, certo2: true,
            gabarito: () => `Os dois mostram de 1 a 5. <code>range(1, 6)</code> gera 1, 2, 3, 4 e 5. <code>range(5)</code> gera 0, 1, 2, 3 e 4, mas o <code>print</code> mostra <code>i + 1</code>, então também aparece de 1 a 5.`
          }
        ];
        return montarComparar(pares[p.par], p.trocar);
      }
    }
  );

  // ---------------------------------------------------
  // Banco com 20 de cada assunto (15/12)
  // ---------------------------------------------------
  QUESTOES.sequencial.push(

    {
      id: "seq19",
      tipo: "saida",
      parametros: () => ({ s: sortear([100, 150, 200, 250]), g: sortear([30, 40, 50]), d: sortear([10, 20]) }),
      gerar: (p) => {
        const fim = p.s - p.g + p.d;
        return {
          enunciado: `Um aplicativo de cantina lê o saldo do cartão do aluno, desconta um lanche de R$ ${p.g}, soma uma recarga de R$ ${p.d} e mostra o saldo final. O saldo digitado foi <b>${p.s}</b>.`,
          pergunta: "O que aparece na tela?",
          codigo: `saldo = int(input("Saldo do cartão: "))\n\nsaldo = saldo - ${p.g}\nsaldo = saldo + ${p.d}\n\nprint(f"Saldo final: R$ {saldo}")`,
          alternativas: [`Saldo final: R$ ${fim}`, `Saldo final: R$ ${p.s - p.g}`, `Saldo final: R$ ${p.s + p.d}`, `Saldo final: R$ ${p.s}`],
          correta: 0,
          gabarito: `A variável <code>saldo</code> vai mudando linha a linha: começa em ${p.s}, passa a ${p.s - p.g} depois do lanche e a ${fim} depois da recarga. O <code>print</code> mostra o valor que ela tem quando ele é executado, ${fim}.`
        };
      }
    },

    {
      id: "seq20",
      tipo: "comparar",
      parametros: () => ({ par: sortear([0, 1]), trocar: Math.random() < 0.5 }),
      gerar: (p) => {
        const pares = [
          {
            enunciado: "Uma loja lê a quantidade de itens de dois pedidos, soma as duas e mostra o total de itens.",
            codigo1:
`pedido1 = int(input("Itens do pedido 1: "))
pedido2 = int(input("Itens do pedido 2: "))

total = pedido1 + pedido2

print(f"Total de itens: {total}")`,
            codigo2:
`pedido1 = input("Itens do pedido 1: ")
pedido2 = input("Itens do pedido 2: ")

total = int(pedido1) + int(pedido2)

print(f"Total de itens: {total}")`,
            certo1: true, certo2: true,
            gabarito: () => `Os dois funcionam. O que importa é que os textos lidos pelo <code>input()</code> virem números antes da soma. Um código converte na entrada, com <code>int(input(...))</code>; o outro converte no processamento, com <code>int(pedido1) + int(pedido2)</code>.`
          },
          {
            enunciado: "Uma loja lê a quantidade de itens de dois pedidos, soma as duas e mostra o total de itens.",
            codigo1:
`pedido1 = input("Itens do pedido 1: ")
pedido2 = input("Itens do pedido 2: ")

total = pedido1 + pedido2

print(f"Total de itens: {total}")`,
            codigo2:
`pedido1 = int(input("Itens do pedido 1: "))
pedido2 = int(input("Itens do pedido 2: "))

total = pedido1 + pedido2

print(f"Total de itens: {total}")`,
            certo1: false, certo2: true,
            gabarito: (errado, certo) => `No código ${errado}, o <code>input()</code> devolve texto, e o <code>+</code> junta os textos: com 2 e 3, aparece 23. O código ${certo} converte com <code>int()</code> na entrada, e o <code>+</code> soma os números.`
          }
        ];
        return montarComparar(pares[p.par], p.trocar);
      }
    }
  );

  QUESTOES.condicional.push(

    {
      id: "cond19",
      tipo: "saida",
      parametros: () => sortear([{ idade: 15, ing: "s" }, { idade: 14, ing: "s" }, { idade: 13, ing: "s" }, { idade: 16, ing: "n" }]),
      gerar: (p) => {
        const ok = p.idade >= 14 && p.ing === "s";
        const lib = "Situação: Entrada liberada", neg = "Situação: Entrada negada";
        const motivo = ok ? `${p.idade} &gt;= 14 é verdadeiro e a resposta é "s", então as duas partes do <code>and</code> são verdadeiras e o <code>if</code> é executado.`
          : p.ing === "n" ? `A idade passa no teste, mas a resposta foi "n". Com <code>and</code>, basta uma parte falsa para a condição toda ser falsa, então o <code>else</code> é executado.`
          : `${p.idade} &gt;= 14 é falso. Com <code>and</code>, basta uma parte falsa para a condição toda ser falsa, então o <code>else</code> é executado.`;
        return {
          enunciado: `Um show só libera a entrada de quem tem 14 anos ou mais <b>e</b> tem ingresso. O programa lê a idade e se a pessoa tem ingresso, decide o acesso e mostra a situação. Foram digitados <b>${p.idade}</b> e <b>${p.ing}</b>.`,
          pergunta: "O que aparece na tela?",
          codigo: `idade = int(input("Idade: "))\ningresso = input("Tem ingresso? (s/n): ")\n\nif idade >= 14 and ingresso == "s":\n    acesso = "Entrada liberada"\nelse:\n    acesso = "Entrada negada"\n\nprint(f"Situação: {acesso}")`,
          alternativas: [ok ? lib : neg, ok ? neg : lib, `${lib}\n${neg}`, "Situação: {acesso}"],
          correta: 0,
          gabarito: motivo
        };
      }
    },

    {
      id: "cond20",
      tipo: "ordenar",
      parametros: () => ({}),
      gerar: () => {
        const linhas = [
          `consumo = float(input("Consumo do mês (kWh): "))`,
          `if consumo <= 100:`,
          `    faixa = "verde"`,
          `elif consumo <= 200:`,
          `    faixa = "amarela"`,
          `else:`,
          `    faixa = "vermelha"`,
          `print(f"Faixa de consumo: {faixa}")`
        ];
        return {
          enunciado: "Monte um programa que lê o consumo de energia do mês, classifica numa faixa e mostra o resultado: até 100 kWh é \"verde\", acima de 100 até 200 kWh é \"amarela\" e acima de 200 kWh é \"vermelha\".",
          pergunta: "Toque nas linhas na ordem em que elas devem ficar no programa.",
          codigo: linhas.join("\n"),
          linhas,
          aceitas: [],
          gabarito: `<b>Entrada:</b> a leitura do consumo. <b>Processamento:</b> o <code>if</code>, depois o <code>elif</code> e por último o <code>else</code>, cada um com a sua linha de recuo logo abaixo. <b>Saída:</b> o <code>print</code>, sem recuo, depois da decisão.`
        };
      }
    }
  );

  QUESTOES.laco.push(

    {
      id: "laco14",
      tipo: "saida",
      parametros: () => ({ n: sortear([3, 4, 5]), v: sortear([5, 10]) }),
      gerar: (p) => ({
        enunciado: `Num jogo, o jogador ganha ${p.v} pontos a cada rodada completa. O programa simula as rodadas e mostra os pontos no final.`,
        pergunta: "O que aparece na tela?",
        codigo: `pontos = 0\n\nfor i in range(${p.n}):\n    pontos = pontos + ${p.v}\n\nprint(f"Pontos: {pontos}")`,
        alternativas: [`Pontos: ${p.n * p.v}`, `Pontos: ${(p.n - 1) * p.v}`, `Pontos: ${(p.n + 1) * p.v}`, `Pontos: ${p.v}`],
        correta: 0,
        gabarito: `<code>range(${p.n})</code> faz o laço rodar ${p.n} vezes. A cada volta, <code>pontos</code> ganha ${p.v}, e o valor anterior não se perde. Depois de ${p.n} voltas, <code>pontos</code> vale ${p.n} × ${p.v} = ${p.n * p.v}. O <code>print</code> está fora do laço, então aparece uma vez só.`
      })
    },

    {
      id: "laco17",
      tipo: "ordenar",
      parametros: () => ({}),
      gerar: () => {
        const linhas = [
          `quantidade = int(input("Quantos produtos? "))`,
          `total = 0`,
          `for i in range(quantidade):`,
          `    preco = float(input(f"Preço do produto {i+1}: "))`,
          `    total = total + preco`,
          `print(f"Total da compra: R$ {total}")`
        ];
        return {
          enunciado: "Monte um programa que pergunta quantos produtos o cliente comprou, lê o preço de cada um, soma tudo e mostra o total da compra.",
          pergunta: "Toque nas linhas na ordem em que elas devem ficar no programa.",
          codigo: linhas.join("\n"),
          linhas,
          aceitas: [[1, 0, 2, 3, 4, 5]], // as duas primeiras linhas podem trocar de lugar
          gabarito: `Antes do laço: ler a quantidade e zerar o <code>total</code>, em qualquer ordem. O <code>for</code> usa a quantidade lida. Dentro do laço, com recuo, a <b>entrada</b> de cada preço e o <b>processamento</b>, que soma ao total. A <b>saída</b>, o <code>print</code> sem recuo, vem depois do laço.`
        };
      }
    },

    {
      id: "laco18",
      tipo: "comparar",
      parametros: () => ({ par: sortear([0, 1]), trocar: Math.random() < 0.5 }),
      gerar: (p) => {
        const pares = [
          {
            enunciado: "Um alarme deve mostrar a mensagem \"Acorde!\" exatamente 3 vezes.",
            codigo1:
`for i in range(3):
    print("Acorde!")`,
            codigo2:
`print("Acorde!")
print("Acorde!")
print("Acorde!")`,
            certo1: true, certo2: true,
            gabarito: () => `Os dois mostram "Acorde!" 3 vezes. O laço faz o mesmo trabalho sem repetir a linha: para mostrar 30 vezes, basta trocar 3 por 30 no <code>range</code>.`
          },
          {
            enunciado: "Um alarme deve mostrar a mensagem \"Acorde!\" exatamente 3 vezes.",
            codigo1:
`for i in range(1, 3):
    print("Acorde!")`,
            codigo2:
`for i in range(3):
    print("Acorde!")`,
            certo1: false, certo2: true,
            gabarito: (errado, certo) => `No código ${errado}, <code>range(1, 3)</code> gera só 1 e 2, então a mensagem aparece 2 vezes. No código ${certo}, <code>range(3)</code> gera 0, 1 e 2: são 3 voltas.`
          }
        ];
        return montarComparar(pares[p.par], p.trocar);
      }
    },

    {
      id: "laco20",
      tipo: "saida",
      parametros: () => ({ n: sortear([2, 3]) }),
      gerar: (p) => {
        const voltas = [];
        for (let i = 0; i < p.n; i++) voltas.push(`Volta ${i}`, "---");
        const certa = ["Início", ...voltas, "Fim"].join("\n");
        const tracoFora = ["Início", ...voltas.filter(x => x !== "---"), "---", "Fim"].join("\n");
        const fimDentro = ["Início", ...voltas.flatMap(x => x === "---" ? ["---", "Fim"] : [x])].join("\n");
        const deUm = ["Início", ...voltas.map(x => x === "---" ? x : `Volta ${Number(x.split(" ")[1]) + 1}`), "Fim"].join("\n");
        return {
          enunciado: "Um aluno escreveu o programa abaixo para treinar a leitura do recuo e quer saber o que ele mostra antes de executar.",
          pergunta: "O que aparece na tela?",
          codigo: `print("Início")\n\nfor i in range(${p.n}):\n    print(f"Volta {i}")\n    print("---")\n\nprint("Fim")`,
          alternativas: [certa, tracoFora, fimDentro, deUm],
          correta: 0,
          gabarito: `As duas linhas com recuo, <code>print(f"Volta {i}")</code> e <code>print("---")</code>, formam o bloco do <code>for</code> e se repetem juntas a cada volta. "Início" vem antes do laço e "Fim" depois dele, uma vez cada. O <code>i</code> começa em 0.`
        };
      }
    }
  );
})();
