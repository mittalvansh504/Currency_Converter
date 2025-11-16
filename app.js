const Base_URL = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";

const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const msg = document.querySelector(".msg"); 

for(let select of dropdowns){
    for(let code in countryList){
        let newOp = document.createElement("option");
        newOp.innerText = code;
        newOp.value = code;
        
        if(select.name === "from" && code === "USD"){
            newOp.selected = "selected";
        }
        if(select.name === "to" && code === "INR"){
            newOp.selected = "selected";
        }
        select.append(newOp);
    }
    
    select.addEventListener("change", (evt) => {
        updateflag(evt.target);
    });
}

const updateflag = (ele) =>{
    let code = ele.value;
    let countrycode = countryList[code];
    let newSrc = `https://flagsapi.com/${countrycode}/flat/64.png`;
    let img = ele.parentElement.querySelector("img");
    
    img.onerror = () => {
        img.src = ''; 
    };
    img.src = newSrc;
}

const updateExchangerate = async () =>{
    let amount = document.querySelector(".amount input");
    let amtval = Number(amount.value); 
    
    if(amtval === "" || amtval < 1){
        amtval = 1;
        amount.value = "1";
    }
    
    const fromCode = fromCurr.value.toLowerCase();
    const toCode = toCurr.value.toLowerCase();

    const URL = `${Base_URL}/${fromCode}.json`; 

    console.log("Attempting to fetch from:", URL);
    
    try {
        let response = await fetch(URL);
        
        if (!response.ok) {
            msg.innerText = `Error fetching data: ${response.status} ${response.statusText}. The currency API link may have changed again.`;
            return;
        }
        let data = await response.json();
        let rate = data[fromCode][toCode];
        let finalAmount = amtval * rate;
        msg.innerText = `${amtval} ${fromCurr.value} = ${finalAmount.toFixed(2)} ${toCurr.value}`;
        
    } catch (e) {
        msg.innerText = "Error: Could not complete conversion (Data or Network issue).";
        console.error("Conversion Error:", e);
    }
}

btn.addEventListener("click", (evt) =>{
    evt.preventDefault();
    updateExchangerate();
});

window.addEventListener("load", () => {
    updateExchangerate();
    updateflag(fromCurr);
    updateflag(toCurr);
});