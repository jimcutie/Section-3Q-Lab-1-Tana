const E = 2.7183;
const R = 8.4611e-5;

function calculateRateOfGrowth() {
    let initialPopulation = Number(document.getElementById("input-initialpopulation").value);

    let time = Number(document.getElementById("input-time").value);

    let rateOfGrowth = initialPopulation * (E**(R*time));

    let output = `The rate of growth is ${rateOfGrowth}`;
    document.getElementById("result-rateofgrowth").innerText = output;
}