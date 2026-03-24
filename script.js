const form = document.getElementById("formcadastro")
const inputnome = document.getElementById("nome")
const listaalunos = document.getElementById("listaalunos")

let alunos = []   
let indiceEdicao = null;

form.addEventListener("submit", function (event) {

event.preventDefault();

const nomedigitado = inputnome.value.trim();

if (nomedigitado == ""){
    alert("digite um nome valido");
    return;
}

if (indiceEdicao ==null){
    alunos.push(nomedigitado);
} 
else {
alunos[indiceEdicao] =nomedigitado;
indiceEdicao = null;
}

inputnome.value = "";
renderizarlista();

});

function renderizarlista(){
listaalunos.innerHTML = "";
alunos.forEach(function(aluno, indice){

listaalunos.innerHTML +=`
<li>
<!-- mostrar nome -->
<span>${aluno}</span>

<!-- botões de ação -->
<div class= "acoes">

<!-- botão de editar -->
<button onclick="editarAlunos(${indice})">
editar
</button>

<!-- botão de excluir -->
<button onclick="excluirAlunos(${indice})">
excluir
</button>

</div>





</li>
`;
});

}

function editarAlunos(indice){
inputnome.value = alunos [indice];
indiceEdicao = indice;
}

function excluirAlunos (indice){

    alunos.splice(indice, 1);
    renderizarlista();
}