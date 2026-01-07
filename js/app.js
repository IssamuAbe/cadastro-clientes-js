import { Cliente, ClienteService } from "./classes.js";
import { validarCliente, criarItemCliente } from "./utils.js";

console.log("JS carregado");

const API_URL = "https://crudcrud.com/api/a3e303560db84d9bb9815247ec3ea295/clientes";

const form = document.getElementById("formCliente");
const lista = document.getElementById("listaClientes");

const service = new ClienteService(API_URL);

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const nome = document.getElementById("nome").value;
  const email = document.getElementById("email").value;

  if (!validarCliente(nome, email)) {
    alert("Preencha os dados corretamente.");
    return;
  }

  const cliente = new Cliente(nome, email);

  try {
    await service.adicionar(cliente);
    form.reset();
    carregarClientes();
  } catch (error) {
    console.error("Erro ao cadastrar:", error);
  }
});

async function carregarClientes() {
  try {
    lista.innerHTML = "";

    const clientes = await service.listar();

    clientes
      .map(cliente =>
        criarItemCliente(cliente, excluirCliente)
      )
      .forEach(li => lista.appendChild(li));

  } catch (error) {
    console.error(error);
    lista.innerHTML = "<li>Erro ao carregar clientes.</li>";
  }
}

async function excluirCliente(id) {
  await service.excluir(id);
  carregarClientes();
}

carregarClientes();