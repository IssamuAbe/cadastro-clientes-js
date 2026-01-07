export class Cliente {
    constructor(nome, email, id = null) {
        this.id = id;
        this.nome = nome;
        this.email = email;
    }
}

export class ClienteService {
    constructor(apiUrl) {
        this.apiUrl = apiUrl;
    }

    async listar() {
        const response = await fetch(this.apiUrl);
        if (!response.ok) {
            throw new Error("Erro ao buscar clientes.");
        }

        const dados = await response.json();

        return dados.map(
            c => new Cliente(c.nome, c.email, c._id)
        );
    }

    async adicionar(cliente) {
        await fetch(this.apiUrl, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(cliente)
        });
    }

    async excluir(id) {
        await fetch(`${this.apiUrl}/${id}`, {
            method: "DELETE"
        });
    }
}