const currencies = {
  USD:{name:"US Dollar",flag:"us"},
  PKR:{name:"Pakistani Rupee",flag:"pk"},
  EUR:{name:"Euro",flag:"eu"},
  GBP:{name:"British Pound",flag:"gb"}
};

const from = document.getElementById("from");
const to = document.getElementById("to");

for (let code in currencies) {
  from.add(new Option(code, code));
  to.add(new Option(code, code));
}
from.value = "USD";
to.value = "PKR";

async function convert() {
  let amount = document.getElementById("amount").value;
  let response = await fetch(`https://api.exchangerate-api.com/v4/latest/${from.value}`);
  let data = await response.json();
  let result = (amount * data.rates[to.value]).toFixed(2);
  document.getElementById("result").innerText = result;
}
