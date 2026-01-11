// WRITE YOUR JS CODE HERE
"use strict";
//Section 1 Selectors
let firstBtn = document.getElementById("firstBtn");
let secondtBtn = document.getElementById("secondBtn");
let thirdBtn = document.getElementById("thirdBtn");
let firstSection = document.getElementById("today-in-space");
let secondSection = document.getElementById("launches");
let thirdSection = document.getElementById("planets");
let mainImg = document.getElementById("apod-image");
let loadingImg = document.getElementById("apod-loading");
let dateHead = document.querySelector("#apod-date .dateHead");
let imgTitle = document.getElementById("apod-title");
let imgDate = document.getElementById("imgDate");
let imgDes = document.getElementById("apod-explanation");
let imgCopyRight = document.getElementById("apod-copyright");
let dateInfo = document.getElementById("apod-date-info");
let todayBtn = document.getElementById("today-apod-btn");
let dateInput = document.getElementById("apod-date-input");
let showDate = document.getElementById("showDate");
let loadBtn = document.getElementById("load-date-btn");

//Section 2 Selectors
let firstLaunch = document.getElementById("featured-launch");
let mainLaunchName = document.getElementById("mainLaunchName");
let launchProvider = document.getElementById("launchProvider");
let launchers = document.getElementById("launchers");
let mainLaunchLocation = document.getElementById("mainLaunchLocation");
let mainLaunchCountry = document.getElementById("mainLaunchCountry");
let mainLaunchDes = document.getElementById("mainLaunchDes");
let mainLaunchImg = document.getElementById("mainLaunchImg");
let mainLaunchDate = document.getElementById("mainLaunchDate");
let mainLaunchTime = document.getElementById("mainLaunchTime");
let allLaunchs = document.getElementById("launches-grid");

//Section 3 Selectors
var planetCard = document.getElementById("planets-grid");
let mainPlanetImg = document.getElementById("planet-detail-image");
let mainPlaneName = document.getElementById("planet-detail-name");
let mainPlaneDes = document.getElementById("planet-detail-description");
let mainDistance = document.getElementById("planet-distance");
let mainRadius = document.getElementById("planet-radius");
let mainMass = document.getElementById("planet-mass");
let mainDensity = document.getElementById("planet-density");
let mainPeriod = document.getElementById("planet-orbital-period");
let mainHours = document.getElementById("planet-rotation");
let mainMoons = document.getElementById("planet-moons");
let mainGravity = document.getElementById("planet-gravity");
let mainDiscoverer = document.getElementById("planet-discoverer");
let mainDate = document.getElementById("planet-discovery-date");
let mainBodyType = document.getElementById("planet-body-type");
let mainVolume = document.getElementById("planet-volume");
let qf1 = document.querySelector(".QF-1");
let qf2 = document.querySelector(".QF-2");
let qf3 = document.querySelector(".QF-3");
let qf4 = document.querySelector(".QF-4");
let Perihelion = document.getElementById("planet-perihelion");
let Aphelion = document.getElementById("planet-aphelion");
let Eccentricity = document.getElementById("planet-eccentricity");
let Inclination = document.getElementById("planet-inclination");
let AxialTilt = document.getElementById("planet-axial-tilt");
let EscapeVelocity = document.getElementById("planet-temp");
let AvgTemperature = document.getElementById("planet-escape");

displayToday();
getLaunchs();
// getPlanetByName();

dateInput.addEventListener("change", function () {
  showDate.innerText = dateInput.value;
});

firstBtn.addEventListener("click", function () {
  firstBtn.classList.remove("text-slate-300", "hover:bg-slate-800");
  firstBtn.classList.add("bg-blue-500/10", "text-blue-400");
  secondtBtn.classList.add("text-slate-300", "hover:bg-slate-800");
  thirdBtn.classList.add("text-slate-300", "hover:bg-slate-800");
  firstSection.classList.remove("hidden");
  secondSection.classList.add("hidden");
  thirdSection.classList.add("hidden");
});
secondtBtn.addEventListener("click", function () {
  secondtBtn.classList.remove("text-slate-300", "hover:bg-slate-800");
  secondtBtn.classList.add("bg-blue-500/10", "text-blue-400");
  firstBtn.classList.add("text-slate-300", "hover:bg-slate-800");
  thirdBtn.classList.add("text-slate-300", "hover:bg-slate-800");
  secondSection.classList.remove("hidden");
  firstSection.classList.add("hidden");
  thirdSection.classList.add("hidden");
});
thirdBtn.addEventListener("click", function () {
  thirdBtn.classList.remove("text-slate-300", "hover:bg-slate-800");
  thirdBtn.classList.add("bg-blue-500/10", "text-blue-400");
  firstBtn.classList.add("text-slate-300", "hover:bg-slate-800");
  secondtBtn.classList.add("text-slate-300", "hover:bg-slate-800");
  thirdSection.classList.remove("hidden");
  firstSection.classList.add("hidden");
  secondSection.classList.add("hidden");
});

todayBtn.addEventListener("click", displayToday);
loadBtn.addEventListener("click", displayAnyDay);

//Section1 Functions
async function displayToday() {
  let response = await fetch(
    "https://api.nasa.gov/planetary/apod?api_key=YMFT5f0as5tHaGNbGU01Kh1UxcFgHOGASvmyxi3L"
  );
  if (response.ok) {
    let todayData = await response.json();
    loadingImg.classList.add("hidden");
    mainImg.classList.remove("hidden");
    mainImg.setAttribute("src", todayData.url);
    dateHead.innerText = todayData.date;
    imgTitle.innerHTML = todayData.title;
    imgDate.innerHTML = `<span id="apod-date-detail"><i class="far fa-calendar mr-2"></i>${todayData.date}`;
    imgDes.innerText = todayData.explanation;
    imgCopyRight.classList.remove("hidden");
    imgCopyRight.innerText = todayData.copyright;
    dateInfo.innerText = todayData.date;
    showDate.innerText = todayData.date;
    dateInput.setAttribute("value", todayData.date);
  } else {
    console.log("no response from displayToday");
    loadingImg.classList.add("hidden");
    mainImg.classList.remove("hidden");
    mainImg.setAttribute("src", "./../images/serverError.jpeg");
    alert("Server Error From 1");
  }
}
async function displayAnyDay() {
  let response = await fetch(
    `https://api.nasa.gov/planetary/apod?api_key=YMFT5f0as5tHaGNbGU01Kh1UxcFgHOGASvmyxi3L&date=${dateInput.value}`
  );
  let data = await response.json();
  console.log(data);
  if (response.ok) {
    loadingImg.classList.add("hidden");
    mainImg.classList.remove("hidden");
    mainImg.setAttribute("src", data.url);
    dateHead.innerText = data.date;
    imgTitle.innerHTML = data.title;
    imgDate.innerHTML = `<span id="apod-date-detail"><i class="far fa-calendar mr-2"></i>${data.date}`;
    imgDes.innerText = data.explanation;
    imgCopyRight.classList.remove("hidden");
    imgCopyRight.innerText = data.copyright;
    dateInfo.innerText = data.date;
    showDate.innerText = data.date;
  } else {
    alert("Connot Load Any Day Now");
    mainPlanetImg.setAttribute("src", "./../images/OIP.jpeg");
  }
}

//Section 2 Functions
async function getLaunchs() {
  let response = await fetch(
    "https://lldev.thespacedevs.com/2.3.0/launches/upcoming"
  );
  if (response.ok) {
    let data = await response.json();
    console.log(data);
    mainLaunchName.innerText = data.results[0].name;
    launchProvider.innerText = data.results[0].launch_service_provider.name;
    launchers.innerText = data.results[0].rocket.configuration.name;
    mainLaunchDate.innerText = data.results?.[0]?.program?.[0]?.start_date?.slice(0, 10) || "TBD";
    let time = new Date(data.results[0].net).toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
      timeZone: "UTC",
    });
    mainLaunchTime.innerText = `${time} UTC`;

    mainLaunchLocation.innerText = data.results[0].pad.location.name;
    mainLaunchCountry.innerText = data.results[0].pad.country.name;
    mainLaunchDes.innerText = data.results[0].mission.description;
  //    data.results?.[0]?.pad?.agencies?.[0]?.description ||
  // "No description available for this launch site.";
    mainLaunchImg.setAttribute("src", data.results[0].image.image_url);
    //

    let htmlMarkup = "";
    for (let i = 1; i < data.results.length; i++) {
      let imgSrc =
        data.results[i].image && data.results[i].image.image_url
          ? data.results[i].image.image_url
          : "./images/launch-placeholder.png";

      htmlMarkup += ` <div
            class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer">
            <div class="relative h-48 bg-slate-900/50 flex items-center justify-center">
<img src="${imgSrc}" alt="Launch"
     class="absolute inset-0 w-full h-full object-cover opacity-80 transition-transform duration-500 group-hover:scale-110" />


              <i class="fas fa-space-shuttle text-5xl text-slate-700"></i>
              <div class="absolute top-3 right-3">
                <span class="px-3 py-1 bg-green-500/90 text-white backdrop-blur-sm rounded-full text-xs font-semibold">
                  ${data.results[i].status.abbrev}
                </span>
              </div>
            </div>
            <div class="p-5">
              <div class="mb-3">
                <h4 class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors">
                  ${data.results[i].name}
                </h4>
                <p class="text-sm text-slate-400 flex items-center gap-2">
                  <i class="fas fa-building text-xs"></i>
                  ${data.results[i].launch_service_provider.name}
                </p>
              </div>
              <div class="space-y-2 mb-4">
                <div class="flex items-center gap-2 text-sm">
                  <i class="fas fa-calendar text-slate-500 w-4"></i>
                  <span class="text-slate-300">  
                    ${
                      data.results[i].net
                        ? new Date(data.results[i].net)
                            .toISOString()
                            .slice(0, 10)
                        : "TBD"
                    }
                  
</span>
                </div>
                <div class="flex items-center gap-2 text-sm">
                  <i class="fas fa-clock text-slate-500 w-4"></i>
                  <span class="text-slate-300">${new Date(
                    data.results[i].net
                  ).toLocaleTimeString("en-US", {
                    hour: "2-digit",
                    minute: "2-digit",
                    hour12: true,
                    timeZone: "UTC",
                  })} UTC</span>
                </div>
                <div class="flex items-center gap-2 text-sm">
                  <i class="fas fa-rocket text-slate-500 w-4"></i>
                  <span class="text-slate-300">${
                    data.results[i].rocket.configuration.name
                  }</span>
                </div>
                <div class="flex items-center gap-2 text-sm">
                  <i class="fas fa-map-marker-alt text-slate-500 w-4"></i>
                  <span class="text-slate-300 line-clamp-1">${
                    data.results[i].pad.location.name
                  }</span>
                </div>
              </div>
              <div class="flex items-center gap-2 pt-4 border-t border-slate-700">
                <button
                  class="flex-1 px-4 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors text-sm font-semibold">
                  Details
                </button>
                <button class="px-3 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors">
                  <i class="far fa-heart"></i>
                </button>
              </div>
            </div>
          </div>`;
    }
    allLaunchs.innerHTML = htmlMarkup;
  } else {
    alert("Server Error From 2");
  }
}

//Section 3 Functions
planetCard.addEventListener("click", function (e) {
  let card = e.target.closest(".planet-card");
  if (!card) return;
  let name = card.querySelector(".planetName").innerText;
  if (!name) return;
  getPlanetByName(name);
  console.log(name);
});

async function getPlanetByName(name = "earth") {
  let response = await fetch(
    "https://solar-system-opendata-proxy.vercel.app/api/planets"
  );
  if (response.ok) {
    let data = await response.json();

    let allPlanets = data.bodies;

    let planet = allPlanets.find(function (el) {
      return el.englishName.toLowerCase() === name.toLowerCase();
    });

    mainPlaneName.innerText = planet.englishName;
    mainPlanetImg.setAttribute("src", planet.image);
    mainPlaneDes.innerText = planet.description;
    mainDistance.innerText =
      (planet.semimajorAxis / 1_000_000).toFixed(1) + "M km";
    mainRadius.innerText = Number(planet.meanRadius).toFixed(0) + " km";
    mainMass.innerText = `${planet.mass.massValue} × 10^${planet.mass.massExponent} kg `;
    mainDensity.innerText = Number(planet.density).toFixed(1) + " g/cm³";
    mainPeriod.innerText = Number(planet.sideralOrbit).toFixed(2) + " days";
    mainHours.innerText = Number(planet.sideralRotation).toFixed(2) + " Hours";
    mainMoons.innerText = planet.moons ? planet.moons.length : 0;
    mainGravity.innerText = Number(planet.gravity).toFixed(2) + "  m/s²";
    mainDiscoverer.innerText = planet.discoveredBy || "Known since antiquity";
    mainDate.innerText = planet.discoveryDate || "Ancient times";
    mainBodyType.innerText = planet.bodyType;
    mainVolume.innerText = `${planet.vol.volValue} × 10^${planet.vol.volExponent} km³`;

    qf1.innerHTML = `Mass: ${planet.mass.massValue} × 10^${planet.mass.massExponent} kg`;

    qf2.innerHTML = `Surface gravity: ${Number(planet.gravity).toFixed(
      2
    )} m/s²`;

    qf3.innerHTML = `Density: ${Number(planet.density).toFixed(1)} g/cm³`;
    qf4.innerHTML = `Axial tilt: ${Number(planet.axialTilt).toFixed(2)}°`;
    Perihelion.innerText = `${Number(planet.perihelion / 1_000_000).toFixed(
      1
    )} km`;
    Aphelion.innerText = `${Number(planet.aphelion / 1_000_000).toFixed(1)} km`;
    Eccentricity.innerText = `${Number(planet.eccentricity)}`;
    Inclination.innerText = `${Number(planet.inclination)}`;
    AxialTilt.innerHTML = `${Number(planet.axialTilt).toFixed(2)}°`;
    EscapeVelocity.innerText = `${Number(planet.avgTemp)}°C`;
    AvgTemperature.innerHTML = `${Number(planet.escape / 1000).toFixed(2)}°`;
  } else {
    console.log("no response from getPlanetByName ");
    alert("Server Error From 3");
  }
}
