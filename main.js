async function estados(){
    //sei que na aula so aprendemos callbacks, mas fiz com async await porque acho mais organizado
    let response = await fetch("https://servicodados.ibge.gov.br/api/v1/localidades/estados/")
    let texto = await response.json()
    for(let obj of texto){
        let p = document.createElement("li")
        p.textContent = "(" + obj.sigla + ") " + obj.nome
        document.getElementById("estados").appendChild(p)
    }
    console.log(texto)
}
estados()