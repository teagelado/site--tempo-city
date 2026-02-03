

const key = "514bdd6f3cec6d8c28adaa0a4c3b3cde"

function mostrarClima(dados){
    console.log(dados);
            document.querySelector(".city").innerHTML = `Clima em ${dados.name}`;
            document.querySelector(".grau").innerHTML = `${Math.round(dados.main.temp - 273.15)}ºC`;
            document.querySelector(".text-tempo").innerHTML = `${dados.weather[0].description}`;
            document.querySelector(".umidade").innerHTML = `Umidade: ${dados.main.humidity}%`;
            document.querySelector(".imagen-icon").src = `https://openweathermap.org/img/wn/${dados.weather[0].icon}.png`;

}

async function buscarCidade(cidade){
    const dados = await  fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cidade}&appid=${key}&lang=pt_br`).then( resposta => resposta.json());

mostrarClima(dados);
    
}


function buscarClima() {
    const cidade = document.querySelector(".input-city").value;

    buscarCidade(cidade);

}