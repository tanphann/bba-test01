// Khởi tạo biến
let powerUp = "flower";
let effect = "";

//Cách 1: Sử dụng vòng lặp if-else
if(powerUp === "mushroom"){
    effect = "Mario becomes Super!";
}else if(powerUp === "flower") {
  effect = "Mario can shoot fireballs!";
} else if (powerUp === "star") {
  effect = "Mario is invincible!";
} else if (powerUp === "none") {
  effect = "Mario is normal";
};

console.log(effect);

//Cách 2 sử dụng switch case
switch (powerUp) {
  case "mushroom":
    effect = "Mario becomes Super!";
    break;

  case "flower":
    effect = "Mario can shoot fireballs!";
    break;

  case "star":
    effect = "Mario is invincible!";
    break;

  case "none":
    effect = "Mario is normal";
}

console.log(effect);

//Cách 3: Sử dụng Object
const powerUpObject = "mushroom";

const powerUpEffects = {
  mushroom: "Mario becomes Super!",
  flower: "Mario can shoot fireballs!",
  star: "Mario is invincible!",
  none: "Mario is normal",
};

const effectObject = powerUpEffects[powerUpObject];

console.log(effectObject);