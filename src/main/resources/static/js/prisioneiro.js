document.addEventListener("DOMContentLoaded", async () => {

    const token =
        localStorage.getItem("token");

    if(!token){

        window.location.href =
            "login.html";

        return;

    }

    const usuario =
        JSON.parse(
            localStorage.getItem("usuarioLogado")
        );

    const parametros =
        new URLSearchParams(window.location.search);

    const id =
        parametros.get("id");

    if(!id){

        alert("Paciente não encontrado.");

        return;

    }

    const resposta =
        await fetch("/prisioneiros/" + id, {

            headers: {
                "Authorization":
                    "Bearer " + token
            }

        });

    if(!resposta.ok){

        alert("Acesso negado.");

        return;

    }

    const prisioneiro =
        await resposta.json();

    console.log("ID RECEBIDO:", id);
    console.log("PRISIONEIRO:", prisioneiro);

    document.getElementById("numeroProntuario")
        .textContent =
        "PACIENTE #" +
        prisioneiro.id.toString().padStart(4,"0");

    document.getElementById("fotoPaciente")
        .src =
        "img/" + prisioneiro.foto;

    document.getElementById("fotoPaciente")
        .onerror = function(){

            this.src = "img/arquivo.jpg";

        };

    document.getElementById("nomeReal")
        .textContent =
        prisioneiro.nomeReal;

    document.getElementById("vulgo")
        .textContent =
        prisioneiro.vulgo;

    document.getElementById("status")
        .textContent =
        prisioneiro.status;

    document.getElementById("periculosidade")
        .textContent =
        prisioneiro.nivelPericulosidade;

    const btnFatos =
        document.getElementById("btnFatos");

    const btnAtributos =
        document.getElementById("btnAtributos");

    const btnHistoria =
        document.getElementById("btnHistoria");

    const btnEditar =
        document.getElementById("btnEditar");

    const btnExcluir =
        document.getElementById("btnExcluir");

    const conteudo =
        document.getElementById("conteudoAbas");

    if(
        !usuario ||
        usuario.perfil !== "ADMIN"
    ){

        if(btnEditar){

            btnEditar.style.display =
                "none";

        }

        if(btnExcluir){

            btnExcluir.style.display =
                "none";

        }

    }

    function limparAbas(){

        btnFatos.classList.remove("ativa");
        btnAtributos.classList.remove("ativa");
        btnHistoria.classList.remove("ativa");

    }

    function carregarFatos(){

        conteudo.innerHTML = `
            <p>IDADE: ${prisioneiro.idade} anos</p>
            <p>ALTURA: ${prisioneiro.altura}</p>
            <p>PESO: ${prisioneiro.peso}</p>
            <p>CELA: ${prisioneiro.cela}</p>
            <p>ORIGEM: ${prisioneiro.origem}</p>
        `;

    }

    btnFatos.addEventListener("click", () => {

        limparAbas();

        btnFatos.classList.add("ativa");

        carregarFatos();

    });

    btnAtributos.addEventListener("click", () => {

        limparAbas();

        btnAtributos.classList.add("ativa");

        conteudo.innerHTML = `
            <p>INTELIGÊNCIA: ${prisioneiro.inteligencia}</p>
            <p>AGRESSIVIDADE: ${prisioneiro.agressividade}</p>
            <p>MANIPULAÇÃO: ${prisioneiro.manipulacao}</p>
            <p>NARCISISMO: ${prisioneiro.narcisismo}</p>
            <p>OBSESSÃO: ${prisioneiro.obsessao}</p>
        `;

    });

    btnHistoria.addEventListener("click", () => {

        limparAbas();

        btnHistoria.classList.add("ativa");

        conteudo.innerHTML = `
            <p>${prisioneiro.historia}</p>
        `;

    });

    if(btnEditar){

        btnEditar.addEventListener("click", () => {

            window.location.href =
                "cadastro-prisioneiro.html?id=" +
                prisioneiro.id;

        });

    }

    if(btnExcluir){

        btnExcluir.addEventListener("click", async () => {

            const confirmar =
                confirm(
                    "Deseja realmente excluir este paciente?"
                );

            if(!confirmar){

                return;

            }

            const resposta =
                await fetch(
                    "/prisioneiros/" +
                    prisioneiro.id,
                    {
                        method: "DELETE",
                        headers: {
                            "Authorization":
                                "Bearer " + token
                        }
                    }
                );

            if(resposta.ok){

                alert(
                    "Paciente excluído com sucesso."
                );

                window.location.href =
                    "dashboard.html";

            }
            else{

                alert(
                    "Erro ao excluir paciente."
                );

            }

        });

    }

    carregarFatos();

});