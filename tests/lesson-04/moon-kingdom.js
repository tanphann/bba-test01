// Bài 1: Tạo hàm createCharacters
function createCharacters(){
    const characters = [
        {
            name : "Coca Cola",
            level : 1,
            health : 100,
        },
        {
            name : "Pepsi",
            level : 2,
            health : 600,            
        },
        {
            name : "Sting",
            level : 3,
            health : 420,            
        },
        {
            name : "Redbull",
            level : 4,
            health : 380,            
        }
    ];

    //Sử dụng map để tạo ra mảng mới
    const charactersPowerUp = characters.map((char) => ({
        name: char.name.toUpperCase(),
        level: char.level * 2,
        health: char.health * 3,
    }));

    //Sử dụng filter để lọc phần tử
    const possibleWinners = charactersPowerUp.filter(
        (char) => char.health > 1000
    );

    return {
        characters,
        charactersPowerUp,
        possibleWinners,
    };
};

//Bài 2
function printLeaderBoard(players){
    const medals = ["🥇", "🥈", "🥉"];
};


// Bài 2 này em tạm Pending - để suy nghĩ thêm ạ !!!!