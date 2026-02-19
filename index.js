"use strict";
import "core-js/stable";
import "regenerator-runtime/runtime";

console.log("Hello!");
const inputField = document.querySelector(".input-field");
const btnSubmit = document.querySelector(".submit-btn");
const neighboursContainer = document.querySelector(".neighbours-container");
const mainContainer = document.querySelector(".main-container");
const countriesContainer = document.querySelector(".countries-container");

const getCountryData = async function (countryName) {
  try {
    const res = await fetch(
      `https://restcountries.com/v2/name/${countryName.replace(countryName[0], countryName[0].toLowerCase())}`,
    );

    if (!res.ok) throw new Error("Cannot find that country!");

    const [data] = await res.json();
    displayData(data);
  } catch (err) {
    alert(`Something went wrong! ${err.message}`);
  }
};

const displayData = function (data) {
  console.log(data);

  const htmlCountry = `
        <div class="country-primary">
          <img class="country-flag" src=${data.flag} />
          <div class="country-text">
            <p class="country-region">${data.region}</p>
            <h2 class="country-name">${data.name}</h2>
            <p class="country-capital">🏢 ${data.capital}</p>
            <p class="country-population">🧑‍🤝‍🧑 ${+(data.population / 1000000).toFixed(2)} million people</p>
            <p class="country-language">🗣️ ${data.languages[0].name}</p>
            <p class="country-currency">🪙 ${data.currencies[0].name}</p>
          </div>
        </div>`;

  countriesContainer.insertAdjacentHTML("beforeend", htmlCountry);

  data.borders.forEach(function (neighbour) {
    fetch(`https://restcountries.com/v2/alpha/${neighbour}`)
      .then((res) => res.json())
      .then((data) => {
        const html = `
        <div class="country-neighbour">
          <img class="neighbour-flag" src=${data.flag} />
          <div class="neighbour-text">
            <h2 class="neighbour-name">${data.name}</h2>
            <p class="neighbour-capital">🏢${data.capital}</p>
            <p class="neighbour-population">🧑‍🤝‍🧑 ${+(data.population / 1000000).toFixed(2)} million people</p>
            <p class="neighbour-language">🗣️ ${data.languages[0].name}</p>
          </div>
        </div>`;
        neighboursContainer.insertAdjacentHTML("beforeend", html);
      });
  });
  mainContainer.style.opacity = 1;
};

btnSubmit.addEventListener("click", function (e) {
  e.preventDefault();
  const data = getCountryData(inputField.value);
  inputField.value = "";
});

inputField.addEventListener("click", function () {
  mainContainer.style.opacity = 0;
  setTimeout(function () {
    countriesContainer.innerHTML = "";
    neighboursContainer.innerHTML = "";
  }, 1000);
});
