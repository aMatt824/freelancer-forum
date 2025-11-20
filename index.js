/**
 * @typedef Freelancer
 * @property {string} name
 * @property {string} occupation
 * @property {number} rate
 */

// === Constants ===
const NAMES = ["Alice", "Bob", "Carol", "Dave", "Eve"];
const OCCUPATIONS = ["Writer", "Teacher", "Programmer", "Designer", "Engineer"];
const PRICE_RANGE = { min: 20, max: 200 };
const NUM_FREELANCERS = 100;

function generateFreeLancer(){
  const name = NAMES[Math.floor(Math.random() * NAMES.length)];
  const occupation = OCCUPATIONS[Math.floor(Math.random() * OCCUPATIONS.length)];
  const rate = Math.floor(Math.random() * (PRICE_RANGE.max - PRICE_RANGE.min + 1)) + PRICE_RANGE.min;
  return { name, occupation, rate};
}

const freelancers = [];
for(let i = 0; i < NUM_FREELANCERS; i++){
  const freelancer2 = generateFreeLancer();
  freelancers.push(freelancer2);
}
  


function calculateAverageRate(freelancers){
  let total = 0;
  for(let i = 0; i < freelancers.length; i++){
    const freelancer = freelancers[i];
    total += freelancer.rate;
  }
  return total / freelancers.length;
}

const averageRate = calculateAverageRate(freelancers);
//console.log(averageRate);

function freeComponent(freelancer){
  return `<li>${freelancer.name} - ${freelancer.occupation} - ${freelancer.rate}/hr</li>`;
  }
  
function listComponents(freelancers){
  let list = "<ul>";
  for(let i = 0; i < freelancers.length; i++){
    list += freeComponent(freelancers[i]);
  }
  list += "</ul>";
  return list;
}
//console.log(listComponents(freelancers));

function averageRateComponent(rate){
  return `<p>The average rate is $ ${rate}/hr</p>`;
  }
 // console.log(averageRate);

 function render(){
  const app = document.querySelector("#app");
  app.innerHtml = `${averageRateComponent(averageRate)}
  ${listComponents(freelancers)}`;
 }
 render();
 //console.log(listComponents(freelancers));