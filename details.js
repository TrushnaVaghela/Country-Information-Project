const country = JSON.parse(localStorage.getItem("country"));

document.getElementById("details").innerHTML=`
        <img src= "${country.flags.png}" class="country-flag">
        <h2 class="country-name">${country.name.common}</h2>
        <div class="country-info">
        <p><strong>Capital:</strong>${country.capital ? country.capital[0]: "N/A"}</p>
        <p><strong>Population:</strong> ${country.population}</p>
        <p><strong>Region:</strong>${country.region}</p>
        <p><strong>Subregion:</strong>${country.subregion}</p>
        </div>`;