const datas = {
    Hall_1_1: [10, 20, 30, 40, 50, 60],
    Hall_1_2: [1, 2, 3, 4, 5, 6],
    Hall_2_1: [1, 2, 3, 4, 5, 6],
    Hall_2_2: [1, 2, 3, 4, 5, 6],
    Bay_3_1: [1, 2, 3, 4, 5, 6],
    Bay_3_2: [1, 2, 3, 4, 5, 6],
    Bay_3_3: [1, 2, 3, 4, 5, 6],
    Bay_3_4: [1, 2, 3, 4, 5, 6],
    Hall_4_1: [1, 2, 3, 4, 5, 6],
    Hall_4_2: [1, 2, 3, 4, 5, 6],
    Hall_5_1: [1, 2, 3, 4, 5, 6],
    Hall_5_2: [1, 2, 3, 4, 5, 6],
};

const hallData = [
    { icon: "fa-solid fa-shop", name1: "1ST-FLOOR", name: "1.1-HALL", link: "../Html/Hall_1-1.html?type=Hall_1_1" },
    { icon: "fa-regular fa-lightbulb", name1: "1ST-FLOOR", name: "1.2-HALL", link: "../Html/Hall_1-1.html?type=Hall_1_2" },
    { icon: "fa-solid fa-chair", name1: "2ND-FLOOR", name: "2.1-HALL", link: "../Html/Hall_1-1.html?type=Hall_2_1" },
    { icon: "fa-solid fa-tv", name1: "2ND-FLOOR", name: "2.2-HALL",  link: "../Html/Hall_1-1.html?type=Hall_2_2" },
    { icon: "fa-solid fa-computer", name1: "3RD-FLOOR", name: "3.1-BAY", link: "../Html/Hall_1-1.html?type=Bay_3_1"},
    { icon: "fa-solid fa-computer", name1: "3RD-FLOOR", name: "3.2-BAY", link: "../Html/Hall_1-1.html?type=Bay_3_2"},
    { icon: "fa-solid fa-computer", name1: "3RD-FLOOR", name: "3.3-BAY", link: "../Html/Hall_1-1.html?type=Bay_3_3"},
    { icon: "fa-solid fa-computer", name1: "3RD-FLOOR", name: "3.4-BAY", link: "../Html/Hall_1-1.html?type=Bay_3_4"},
    { icon: "fa-solid fa-restroom", name1: "4TH-FLOOR", name: "4.1-HALL",  link: "../Html/Hall_1-1.html?type=Hall_4_1" },
    { icon: "fa-solid fa-restroom", name1: "4TH-FLOOR", name: "4.2-HALL",  link: "../Html/Hall_1-1.html?type=Hall_4_2" },
    { icon: "fa-solid fa-restroom", name1: "5TH-FLOOR", name: "5.1-HALL",  link: "../Html/Hall_1-1.html?type=Hall_5_1" },
    { icon: "fa-solid fa-restroom", name1: "5TH-FLOOR", name: "5.2-HALL",  link: "../Html/Hall_1-1.html?type=Hall_5_2" },
];

var Boxes11 = document.getElementsByClassName("Boxes2")[0];
Boxes11.innerHTML = hallData.map((ele) => {
    return `<div class="box2" onclick="navigateTo('${ele.link}')">
                <div class="asset_logo2">
                    <i class="${ele.icon}"></i>
                </div>
                <div class="Name1">${ele.name1}</div>
                <div class="Name2">${ele.name}</div>
            </div>`;
}).join('');


function navigateTo(link) {
    if (link) {
        window.location.href = link;
    }
}



