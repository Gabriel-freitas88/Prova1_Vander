console.log("Classe Empresa");
export class Empresa {
    id; 
    nome;
    dataCriacao;
    isAdmin;
    constructor(id, nome, dataCriacao,) {
        this.id = id;
        this.nome = nome;       
        this.dataCriacao = new Date(dataCriacao);
        this.isAdmin = false;
    }


perfil() {
    return "Nome: " + this.nome + " - Data Criação: " + this.dataCriacao.toString();
}

}
