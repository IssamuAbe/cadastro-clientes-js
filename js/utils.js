export function validarCliente(nome, email) {
    return nome.trim() !== "" && email.includes("@");
}

export function criarItemCliente(cliente, onDelete) {
    const li = document.createElement("li");

    li.textContent = `${cliente.nome} - ${cliente.email}`;

    const btn = document.createElement("button");
    btn.textContent = "Excluir";

    btn.addEventListener("click", () => onDelete(cliente.id));

    li.appendChild(btn);

    return li;
}