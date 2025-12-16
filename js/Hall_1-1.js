const Asset = ["Fans", "Lights", "Chairs", "TV", "Router", "Projectors"];
var datas = {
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

var chart = echarts.init(document.getElementById('main'));

var option = {
    tooltip: {
        trigger: 'axis',
        backgroundColor: '#000000',
        textStyle: {
            color: '#ffffff'
        }
    },
    xAxis: {
        data: Asset,
        axisLine: {
            lineStyle: {
                color: '#ecf0f1'
            }
        },
        axisLabel: {
            textStyle: {
                color: '#ecf0f1'
            }
        }
    },
    yAxis: {
        axisLine: {
            lineStyle: {
                color: 'black'
            }
        },
        axisLabel: {
            textStyle: {
                color: '#ecf0f1'
            }
        }
    },
    series: [{
        type: 'bar',
        data: datas.Hall_1_1, // Initial data
        itemStyle: {
            color: 'white'
        },
        emphasis: {
            itemStyle: {
                color: 'white' // Ensures the color stays the same on hover
            }
        }
    }]
};

chart.setOption(option);

function updateChart(type) {
    chart.setOption({
        series: [{
            data: datas[type]
        }],
        title: {
            text: `Total ${type.replace('_', ' ').toUpperCase()}`
        }
    });
}

window.addEventListener('resize', function(){
    chart.resize();
});

function goBack() {
    history.back();
}

// Initial load
const urlParams = new URLSearchParams(window.location.search);
const type = urlParams.get('type') || 'Hall_1_1';
updateChart(type);

localStorage.getItem(currentNumber,"currentNumber")
