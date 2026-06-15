document
    .getElementById("loginForm")
    .addEventListener("submit", async function(event) {

        event.preventDefault();

        const login =
            document.getElementById("login").value;

        const senha =
            document.getElementById("senha").value;

        const resposta =
            await fetch("/usuarios/login", {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    login,
                    senha
                })

            });

        if(!resposta.ok){

            alert("Usuário ou senha inválidos.");

            return;

        }

        const dados =
            await resposta.json();

        localStorage.setItem(
            "token",
            dados.token
        );

        localStorage.setItem(
            "usuarioLogado",
            JSON.stringify({
                login: dados.login,
                perfil: dados.perfil
            })
        );

        window.location.href =
            "dashboard.html";

    });