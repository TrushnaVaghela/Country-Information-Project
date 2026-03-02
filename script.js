const container = document.getElementById("country-cart")

async function getallCountry(){
    const res = await fetch("https://restcountries.com/v3.1/all?fields=name,flags,capital,population,region,subregion")
    const data = await res.json();
    dispalyCountries(data);
}

function dispalyCountries(countries){
    container.innerHTML ="";

    countries.forEach(country=>{
        const card =document.createElement("div")
        card.classList.add("card");

        card.innerHTML =`
        <img src ="${country.flags.png}"/>
        <h3>${country.name.common}</h3>
        <p>Capital: ${country.capital ? country.capital[0]: "N/A"}</p>
        `;

        card.addEventListener("click",()=>{
            localStorage.setItem("country" , JSON.stringify(country));
            window.location.href ="details.html"
        })

        container.appendChild(card)
    })
}

getallCountry()


// search
const searchInput =document.getElementById("search");

searchInput.addEventListener("input", async()=>{
    const value = searchInput.value.trim();

    if (value.length < 2){
        getallCountry();
        return;
    }

    try{
        const res = await fetch(`https://restcountries.com/v3.1/name/${value}?fields=name,flags,capital,population,region,subregion`);
        const data = await res.json();
        dispalyCountries(data);

    }catch{
        container.innerHTML = "<h2>No country found</h2>"
    }

});
