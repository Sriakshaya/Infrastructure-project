const floors = ["Hall-1.1", "Hall-1.2", "Hall-2.1", "Hall-2.2", "Bay-3.1", "Bay-3.2", "Bay-3.3", "Bay-3.4", "Hall-4.1", "Hall-4.2", "Hall-5.1", "Hall-5.2"];
const data = {
    fans: [10, 20, 30, 40, 50, 60, 70, 80, 90, 10, 20, 30],
    lights: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    chairs: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    tvs: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    wifi: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    projectors: [1, 2, 3, 4, 5, 6, 7, 8, 9, 20, 11, 12]
};

var chart = echarts.init(document.getElementById('main'));

function getChartOption(data, title) {
    return {
        title: {
            text: title,
            left: 'center',
            textStyle: {
                color: '#ecf0f1'
            }
        },
        tooltip: {
            trigger: 'axis',
            backgroundColor: '#000000',
            textStyle: {
                color: '#ffffff'
            }
        },
        xAxis: {
            data: floors,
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
            data: data,
            itemStyle: {
                color: 'white'
            },
            emphasis: {
                itemStyle: {
                    color: 'white'
                }
            }
        }]
    };
}

function updateChart(type) {
    chart.setOption(getChartOption(data[type], `Total ${type.charAt(0).toUpperCase() + type.slice(1)} Hall Wise`));
}

window.addEventListener('resize', function(){
    chart.resize();
});

function goBack() {
    history.back();
}

// Initial load
const urlParams = new URLSearchParams(window.location.search);
const type = urlParams.get('type') || 'fans';
updateChart(type);
