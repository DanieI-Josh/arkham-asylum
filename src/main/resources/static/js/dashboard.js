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

    if(usuario){

        document.getElementById("usuarioLogado")
            .textContent =
            "USUÁRIO: " +
            usuario.login.toUpperCase();

        document.getElementById("perfilLogado")
            .textContent =
            "PERFIL: " +
            usuario.perfil;

        if(usuario.perfil === "ADMIN"){

            const btnNovo =
                document.getElementById(
                    "btnNovoPrisioneiro"
                );

            btnNovo.style.display =
                "block";

            btnNovo.addEventListener(
                "click",
                () => {

                    window.location.href =
                        "cadastro-prisioneiro.html";

                }
            );

        }

    }

    document
        .getElementById("btnSair")
        .addEventListener("click", () => {

            localStorage.removeItem("token");
            localStorage.removeItem("usuarioLogado");

            window.location.href =
                "login.html";

        });

    const grid =
        document.getElementById("gridPrisioneiros");

    const resposta =
        await fetch("/prisioneiros", {

            headers: {
                "Authorization":
                    "Bearer " + token
            }

        });

    if(!resposta.ok){

        alert("Acesso negado.");

        return;

    }

    const prisioneiros =
        await resposta.json();

    function renderizarPrisioneiros(lista){

        grid.innerHTML = "";

        lista.forEach(prisioneiro => {

            grid.innerHTML += `
                <div
                    class="card"
                    onclick="abrirPrisioneiro(${prisioneiro.id})">

                    <img
                        src="img/${prisioneiro.foto}"
                        alt="${prisioneiro.vulgo}"
                        class="foto-prisioneiro"
                        onerror="this.src='img/arquivo.jpg'">

                    <h3>${prisioneiro.vulgo}</h3>

                </div>
            `;

        });

    }

    let internados = 0;
    let altaPericulosidade = 0;
    let fugitivos = 0;

    prisioneiros.forEach(prisioneiro => {

        if(prisioneiro.status === "INTERNADO"){

            internados++;

        }

        if(
            prisioneiro.nivelPericulosidade === "ALTO" ||
            prisioneiro.nivelPericulosidade === "EXTREMO"
        ){

            altaPericulosidade++;

        }

        if(prisioneiro.status === "FUGIU"){

            fugitivos++;

        }

    });

    document.getElementById("totalInternados")
        .textContent = internados;

    document.getElementById("totalPerigosos")
        .textContent = altaPericulosidade;

    document.getElementById("totalFugitivos")
        .textContent = fugitivos;

    renderizarPrisioneiros(prisioneiros);

    document
        .getElementById("campoPesquisa")
        .addEventListener("input", (event) => {

            const termo =
                event.target.value.toLowerCase();

            const filtrados =
                prisioneiros.filter(prisioneiro =>

                    prisioneiro.vulgo
                        .toLowerCase()
                        .includes(termo)

                    ||

                    prisioneiro.nomeReal
                        .toLowerCase()
                        .includes(termo)

                );

            renderizarPrisioneiros(filtrados);

        });

});

window.abrirPrisioneiro = function(id){

    window.location.href =
        "prisioneiro.html?id=" + id;

};