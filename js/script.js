// Exibe uma mensagem no console do navegador informando que o F1 Hub foi iniciado.
console.log("F1 Hub iniciado!");

// Busca no HTML o campo de pesquisa de pilotos pelo seu ID.
const campoPesquisa = document.getElementById("buscarPiloto");

// Verifica se o campo de pesquisa realmente existe na página.
if (campoPesquisa) {

    // Adiciona um evento que é executado sempre que o usuário digita algo no campo.
    campoPesquisa.addEventListener("input", function () {

        // Obtém o texto digitado e transforma todas as letras em minúsculas.
        const pesquisa = campoPesquisa.value.toLowerCase();

        // Seleciona todas as linhas (tr) que estão dentro do corpo da tabela de pilotos.
        const linhas = document.querySelectorAll(
            ".tabela-pilotos tbody tr"
        );

        // Percorre individualmente todas as linhas encontradas na tabela.
        linhas.forEach(function (linha) {

            // Obtém o texto da segunda célula da linha (nome do piloto)
            // e transforma o texto em letras minúsculas.
            const nomePiloto = linha.cells[1].textContent.toLowerCase();

            // Verifica se o nome do piloto contém o texto digitado na pesquisa.
            if (nomePiloto.includes(pesquisa)) {

                // Se encontrar o nome, mantém a linha visível na tabela.
                linha.style.display = "";

            } else {

                // Se não encontrar, oculta a linha da tabela.
                linha.style.display = "none";
            }
        });
    });
}


// Destacar automaticamente a página atual no menu de navegação.

// Obtém o endereço da página atual e separa o nome do arquivo.
// Caso não encontre um nome, utiliza "index.html" como padrão.
const paginaAtual = window.location.pathname.split("/").pop() || "index.html";

// Seleciona todos os links que estão dentro do menu de navegação.
const linksMenu = document.querySelectorAll(".menu a");

// Percorre todos os links encontrados no menu.
linksMenu.forEach(function (link) {

    // Obtém o endereço do link e extrai somente o nome do arquivo.
    const paginaLink = link.getAttribute("href").split("/").pop();

    // Compara o endereço do link com o nome da página atual.
    if (paginaLink === paginaAtual) {

        // Se forem iguais, adiciona a classe "active" ao link.
        // Essa classe permite destacar visualmente a página atual no menu.
        link.classList.add("active");

    } else {

        // Se forem diferentes, remove a classe "active" do link.
        link.classList.remove("active");
    }
});
