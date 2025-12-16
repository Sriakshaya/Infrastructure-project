const floors = ["Hall-1.1", "Hall-1.2", "Hall-2.1", "Hall-2.2", "Bay-3.1", "Bay-3.2", "Bay-3.3", "Bay-3.4", "Hall-4.1", "Hall-4.2", "Hall-5.1", "Hall-5.2"];
var data = {
    fans: [10, 20, 30, 40, 50, 60, 70, 80, 90, 10, 20, 30],
    lights: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    chairs: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    tvs: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    wifi: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    projectors: [1, 2, 3, 4, 5, 6, 7, 8, 9, 20, 11, 12]
};

const assetsData = [
    {
        icon: "fa-solid fa-fan",
        name: "FAN",
        count: data.fans.reduce((a, b) => a + b, 0),
        link: "../Html/Fan.html?type=fans"
    },
    {
        icon: "fa-regular fa-lightbulb",
        name: "LIGHT",
        count: data.lights.reduce((a, b) => a + b, 0),
        link: "../Html/Fan.html?type=lights"
    },
    {
        icon: "fa-solid fa-chair",
        name: "CHAIRS",
        count: data.chairs.reduce((a, b) => a + b, 0),
        link: "../Html/Fan.html?type=chairs"
    },
    {
        icon: "fa-solid fa-tv",
        name: "TV",
        count: data.tvs.reduce((a, b) => a + b, 0),
        link: "../Html/Fan.html?type=tvs"
    },
    {
        icon: "fa-solid fa-wifi",
        name: "ROUTER",
        count: data.wifi.reduce((a, b) => a + b, 0),
        link: "../Html/Fan.html?type=wifi"  
    },
    {
        icon: "fa-solid fa-video",
        name: "PROJECTER",
        count: data.projectors.reduce((a, b) => a + b, 0),
        link: "../Html/Fan.html?type=projectors"
    },
];

const Boxes = document.getElementsByClassName("Boxes1")[0];
Boxes.innerHTML = assetsData.map((ele, index) => {
    return `<div class="box1" onclick="navigateTo('${ele.link}')">
                <div class="asset_logo">
                    <i class="${ele.icon}"></i>
                </div>
                <div class="Name">${ele.name}</div>
                <div class="count" id="asset-${index}">
                    ${ele.count}
                </div>
            </div>`;
}).join('');

assetsData.map((ele, index) => {
    const x = document.getElementById(`asset-${index}`);
    const demo = new CountUp(x, 0, ele.count, 0, 3);
    demo.start();
});

function navigateTo(link) {
    if (link) {
        window.location.href = link;
    }
}
