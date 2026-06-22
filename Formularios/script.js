const inputDate = document.getElementById("dataAniv");
const showIdade = document.getElementById("idade");

function calcularIdade(dataNascimento) {
    const nascimento = new Date(dataNascimento);
    const hoje = new Date();

    // Verifica se a data é futura
    if (nascimento > hoje) {
        return "Data inválida!";
    }

    let idade = hoje.getFullYear() - nascimento.getFullYear();

    if (
        hoje.getMonth() < nascimento.getMonth() ||
        (
            hoje.getMonth() === nascimento.getMonth() &&
            hoje.getDate() < nascimento.getDate()
        )
    ) {
        idade--;
    }

    return idade;
}


function AtualizerIdade() {
    const dataNascimento = inputDate.value;
    showIdade.value = calcularIdade(dataNascimento);
}




const telefone = document.getElementById("tel");

telefone.addEventListener("input", () => {
  let valor = telefone.value.replace(/\D/g, "");

  if (valor.length > 2)
    valor = valor.slice(0, 2) + " " + valor.slice(2);

  if (valor.length > 6)
    valor = valor.slice(0, 6) + " " + valor.slice(6);

  telefone.value = valor.slice(0, 11);
});
