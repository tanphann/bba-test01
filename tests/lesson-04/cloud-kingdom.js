//Khai báo thông tin người chơi
const playerName = "Mario";
let currentLives = 3;

//Khai báo thông tin cấp bậc 
const LEVEL_1_COINS = 25;
const LEVEL_2_COINS = 30;
const LEVEL_3_COINS = 45;

//Tính tổng, trung bình số coin
let totalCoins = LEVEL_1_COINS + LEVEL_2_COINS + LEVEL_3_COINS;
let averageCoins = totalCoins / 3;
let remainderCoins = totalCoins % 3;

//In số coin dư ra màn hình
console.log(`Số coin dư là: ${remainderCoins}`);
