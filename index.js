const nomeFuncionario = prompt("Olá, me informe seu nome completo?");
const valorSalario = Number(prompt("Qual o seu salário base? "));
const valorBeneficio = Number(prompt("Qual o valor do seu benefício? "));

if (isNaN(valorSalario) || isNaN(valorBeneficio)) {
  console.log("Por favor, informe apenas valores numéricos.");
} else {
  console.log(`Olá ${nomeFuncionario}`);

  function calcularImposto(salario) {
    if (salario <= 1100) return salario * 0.05;
    if (salario <= 2500) return salario * 0.10;
    return salario * 0.15;
  }

  const valorImposto = calcularImposto(valorSalario);
  const saida = valorSalario - valorImposto + valorBeneficio;

  console.log(
    `O total a receber líquido Sr(a) ${nomeFuncionario} é de R$ ${saida.toFixed(2)}`
  );
}