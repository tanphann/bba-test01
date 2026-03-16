// Viết hàm tính toán
function findPairsDevisibleBy17(){
    //Khởi tạo biến đếm số lượng cặp
    let count = 0;

    //Viết vòng lặp tính toán
    for(let a = 1; a <= 100; a++){
        for(let b = a+1; b <=100; b++){
            const sum = a +b ;

            if(sum % 17 === 0){
                console.log(`(${a},${b})`);
                count++;
            }
        }
    }

    //In ra màn hình kết quả có bao nhiêu cặp
    console.log("\n");
    console.log(`Tổng cộng ${count} cặp`);
};

findPairsDevisibleBy17();