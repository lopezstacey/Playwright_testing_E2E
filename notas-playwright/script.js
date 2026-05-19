const guardarBtn = document.getElementById("guardar");
const notasDiv = document.getElementById("notas");

function cargarNotas() {
  notasDiv.innerHTML = "";

  const notas = JSON.parse(localStorage.getItem("notas")) || [];

  notas.forEach((nota, index) => {
    const div = document.createElement("div");

    div.classList.add("nota");
    div.style.backgroundColor = nota.color;

    div.innerHTML = `
      <h3>${nota.icono} ${nota.titulo}</h3>
      <p>${nota.texto}</p>
      <button onclick="eliminarNota(${index})">Eliminar</button>
    `;

    notasDiv.appendChild(div);
  });
}

guardarBtn.addEventListener("click", () => {
  const titulo = document.getElementById("titulo").value;
  const texto = document.getElementById("texto").value;
  const color = document.getElementById("color").value;
  const icono = document.getElementById("icono").value;

  const notas = JSON.parse(localStorage.getItem("notas")) || [];

  notas.push({
    titulo,
    texto,
    color,
    icono
  });

  localStorage.setItem("notas", JSON.stringify(notas));

  cargarNotas();
});

function eliminarNota(index) {

  const notas = JSON.parse(localStorage.getItem("notas")) || [];

  notas.splice(index, 1);

  localStorage.setItem("notas", JSON.stringify(notas));

  cargarNotas();
}
cargarNotas();