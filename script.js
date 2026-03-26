//lógica de funcionamento da lista de tarefas

//criar um ouvinte para a tarefa
let btnEnviar = document.getElementById("btnEnviar"); //obj para controlar o botão
let tarefa = document.getElementById("tarefa");//obj para controle do input


btnEnviar.addEventListener(
    "click", criarTarefa
);

//criar a função para criar a Tarefa
function criarTarefa(){
    let texto = tarefa.value.trim();
    //verificar se a tarefa não esta vazia
    if(texto==""){
        return;
    }
    //se não tiver vazia => não precisa do else -> vai continuar o codigo se o texto não vazio
    let li = document.createElement("li");//criação de um list item
    li.innerHTML + texto+'<button onclick= "removerTarefa(this)" class="btnRemove">Remover</button';
    //add o li => ul
    let ul = document.getElementsById("lista");
    ul.appendChild(li);//adicionando o li a ul via hierarquia
    //limpa o campo do imput
    tarefa.value = "";
}

function removerTarefa(botao){
    botao.parentElement.remove(); // remove a tarefa da lista
}

// estilizando pelo DOM
document.body.style.backgroundColor = "grey" ;
document.body.style.textAlign = "center";
document.body.style.fontFamily = "Comic Sans MS";

let container = document.querySelector(".container");
container.style.width = "50%";
container.style.backgroundColor = "lightblue";
container.style.margin = "auto";
container.style.borderRadius = "15px"

tarefa.style.width = "50%";
tarefa.style.padding = "10px";
tarefa.style.borderRadius = "5px";

btnEnviar.style.padding = "6px 10px";
btnEnviar.style.border = "none";
btnEnviar.style.background = "green";
btnEnviar.style.color = "white";
btnEnviar.style.borderRadius = "5px";
btnEnviar.style.cursor = "pointer";

let lista = document.getElementById("lista");
lista.style.listStyle = "none";