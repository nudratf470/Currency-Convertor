
const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("button");
const fromCurr=document.querySelector(".from select")
const toCurr=document.querySelector(".to select")
const conversion=document.querySelector(".msg")

for (let select of dropdowns) {
    for (currCode in countryList) {
        let newOption = document.createElement("option");
        newOption.innerText = currCode;
        newOption.value = currCode;
        select.append(newOption)
        if (select.name === "from" && currCode === "USD") {
            newOption.selected = true;
        }
        else if (select.name === "to" && currCode === "PKR") {
            newOption.selected = true;
        }
    }
    select.addEventListener("change", (e) => {
        updateFlag(e.target);
    })
}

const updateFlag = (element) => {
    let currCode = element.value;
    let countryCode = countryList[currCode];
    let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
    let img = element.parentElement.querySelector("img");
    img.src = newSrc;
};

btn.addEventListener("click", async(e) => {
    e.preventDefault();
    let amount = document.querySelector(".amount input");
    let amtVal = amount.value;
    if (amtVal === "" || amtVal < 1) {
        amtVal = 1;
        amtVal = "1";
    }
     let base = fromCurr.value;      // e.g. "USD"
    let target = toCurr.value;      // e.g. "PKR"

    const URL = `https://v6.exchangerate-api.com/v6/9b21ac6ae98b06728513f78b/latest/${base}`;

    let response = await fetch(URL);
    let data = await response.json();

    let rate = data.conversion_rates[target];

    let finalAmount = amtVal * rate;
    finalAmount = finalAmount.toFixed(2);

    conversion.innerText=`${amtVal} ${base} = ${finalAmount} ${target}`;
  
})