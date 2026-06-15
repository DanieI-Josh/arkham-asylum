const token =
    localStorage.getItem("token");

if(!token){

    window.location.href =
        "login.html";

}

const parametros =
    new URLSearchParams(window.location.search);

const id =
    parametros.get("id");

if(id){

    document.getElementById("tituloFormulario")
        .textContent =
        "EDIÇÃO DE PACIENTE";

    document.getElementById("btnSalvar")
        .textContent =
        "SALVAR ALTERAÇÕES";

    fetch("/prisioneiros/" + id, {

        headers: {
            "Authorization":
                "Bearer " + token
        }

    })

    .then(resposta => resposta.json())

    .then(prisioneiro => {

        document.getElementById("nomeReal").value =
            prisioneiro.nomeReal;

        document.getElementById("vulgo").value =
            prisioneiro.vulgo;

        document.getElementById("foto").value =
            prisioneiro.foto;

        document.getElementById("idade").value =
            prisioneiro.idade;

        document.getElementById("altura").value =
            prisioneiro.altura;

        document.getElementById("peso").value =
            prisioneiro.peso;

        document.getElementById("origem").value =
            prisioneiro.origem;

        document.getElementById("cela").value =
            prisioneiro.cela;

        document.getElementById("historia").value =
            prisioneiro.historia;

        document.getElementById("nivelPericulosidade").value =
            prisioneiro.nivelPericulosidade;

        document.getElementById("status").value =
            prisioneiro.status;

        document.getElementById("inteligencia").value =
            prisioneiro.inteligencia;

        document.getElementById("agressividade").value =
            prisioneiro.agressividade;

        document.getElementById("manipulacao").value =
            prisioneiro.manipulacao;

        document.getElementById("narcisismo").value =
            prisioneiro.narcisismo;

        document.getElementById("obsessao").value =
            prisioneiro.obsessao;

    });

}

document
    .getElementById("formPrisioneiro")
    .addEventListener("submit", async (event) => {

        event.preventDefault();

        const prisioneiro = {

            nomeReal:
                document.getElementById("nomeReal").value,

            vulgo:
                document.getElementById("vulgo").value,

            foto:
                document.getElementById("foto").value,

            idade:
                parseInt(
                    document.getElementById("idade").value
                ),

            altura:
                document.getElementById("altura").value,

            peso:
                document.getElementById("peso").value,

            origem:
                document.getElementById("origem").value,

            cela:
                document.getElementById("cela").value,

            historia:
                document.getElementById("historia").value,

            nivelPericulosidade:
                document.getElementById("nivelPericulosidade").value,

            status:
                document.getElementById("status").value,

            inteligencia:
                parseInt(
                    document.getElementById("inteligencia").value
                ),

            agressividade:
                parseInt(
                    document.getElementById("agressividade").value
                ),

            manipulacao:
                parseInt(
                    document.getElementById("manipulacao").value
                ),

            narcisismo:
                parseInt(
                    document.getElementById("narcisismo").value
                ),

            obsessao:
                parseInt(
                    document.getElementById("obsessao").value
                )

        };

        let resposta;

        if(id){

            resposta =
                await fetch("/prisioneiros/" + id, {

                    method: "PUT",

                    headers: {
                        "Content-Type":
                            "application/json",

                        "Authorization":
                            "Bearer " + token
                    },

                    body:
                        JSON.stringify(prisioneiro)

                });

        }else{

            resposta =
                await fetch("/prisioneiros", {

                    method: "POST",

                    headers: {
                        "Content-Type":
                            "application/json",

                        "Authorization":
                            "Bearer " + token
                    },

                    body:
                        JSON.stringify(prisioneiro)

                });

        }

        if(resposta.ok){

            alert(
                "Operação realizada com sucesso."
            );

            if(id){

                window.location.href =
                    "prisioneiro.html?id=" + id;

            }else{

                window.location.href =
                    "dashboard.html";

            }

        }
        else{

            alert(
                "Erro ao salvar."
            );

        }

    });