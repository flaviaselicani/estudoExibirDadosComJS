function exibir() {
    let section = document.getElementById("dados-exibidos");
    let conteudo = "";

    dados.forEach(item => {
        conteudo += `
            <h3>${item.titulo}</h3>
            <p>${item.paragrafo}</p>
        `;
    });

    section.innerHTML = conteudo;
}
exibir();
