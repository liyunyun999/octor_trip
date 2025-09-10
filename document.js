document.addEventListener('DOMContentLoaded', function() {
    // 初始化地图
    initMap();
    
    // 加载景点图片
    loadSpotImages();
    
    // 获取天气信息
    getWeatherInfo();
    
    // 初始化Bootstrap标签页
    var tripTabs = document.getElementById('tripTabs');
    var tabList = [].slice.call(tripTabs.querySelectorAll('button'));
    tabList.forEach(function(tab) {
        tab.addEventListener('click', function(event) {
            event.preventDefault();
            var target = document.querySelector(this.getAttribute('data-bs-target'));
            document.querySelectorAll('.tab-pane.active').forEach(function(activeTab) {
                activeTab.classList.remove('active', 'show');
            });
            document.querySelectorAll('.nav-link.active').forEach(function(activeLink) {
                activeLink.classList.remove('active');
            });
            target.classList.add('active', 'show');
            this.classList.add('active');
        });
    });
});

// 初始化地图
function initMap() {
    // 检查百度地图API是否加载
    if (typeof BMap === 'undefined') {
        console.log('百度地图API未加载，使用替代显示');
        document.getElementById('map').innerHTML = '<div style="text-align:center;padding:20px;">行程路线：衡阳 → 南昌 → 庐山 → 景德镇 → 三清山 → 衡阳</div>';
        return;
    }
    
    var map = new BMap.Map("map");
    var point = new BMap.Point(115.892151, 28.676493); // 南昌中心点
    map.centerAndZoom(point, 7);
    map.enableScrollWheelZoom();
    
    // 添加地图控件
    map.addControl(new BMap.NavigationControl());
    map.addControl(new BMap.ScaleControl());
    
    // 定义行程点
    var points = [
        {name: "衡阳", point: new BMap.Point(112.607693, 26.900358)},
        {name: "南昌", point: new BMap.Point(115.892151, 28.676493)},
        {name: "庐山", point: new BMap.Point(115.989166, 29.556944)},
        {name: "景德镇", point: new BMap.Point(117.178419, 29.268835)},
        {name: "三清山", point: new BMap.Point(118.055, 28.899)},
        {name: "衡阳", point: new BMap.Point(112.607693, 26.900358)}
    ];
    
    // 添加标记点
    for (var i = 0; i < points.length; i++) {
        var marker = new BMap.Marker(points[i].point);
        map.addOverlay(marker);
        var label = new BMap.Label(points[i].name, {offset: new BMap.Size(20, -10)});
        marker.setLabel(label);
    }
    
    // 绘制路线
    var polyline = new BMap.Polyline(points.map(item => item.point), {
        strokeColor: "#0d6efd",
        strokeWeight: 3,
        strokeOpacity: 0.8
    });
    map.addOverlay(polyline);
}

// 加载景点图片
function loadSpotImages() {
    // 景点图片数据
    var spotImages = {
        "tengwangge": "https://gimg2.baidu.com/image_search/src=http%3A%2F%2Fsafe-img.xhscdn.com%2Fbw1%2F8b4c6c0f-4f8c-4a5a-b3c9-c9e9d0a4e8e8%3FimageView2%2F2%2Fw%2F1080%2Fformat%2Fjpg&refer=http%3A%2F%2Fsafe-img.xhscdn.com&app=2002&size=f9999,10000&q=a80&n=0&g=0n&fmt=auto?sec=1699063200&t=f9e2e1d1c5c5c5c5c5c5c5c5c5c5c5c5",
        "bayiguangchang": "https://gimg2.baidu.com/image_search/src=http%3A%2F%2Fsafe-img.xhscdn.com%2Fbw1%2F0c0c0c0c-0c0c-0c0c-0c0c-0c0c0c0c0c0c%3FimageView2%2F2%2Fw%2F1080%2Fformat%2Fjpg&refer=http%3A%2F%2Fsafe-img.xhscdn.com&app=2002&size=f9999,10000&q=a80&n=0&g=0n&fmt=auto?sec=1699063200&t=0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c0c",
        "ruqinhu": "https://gimg2.baidu.com/image_search/src=http%3A%2F%2Fsafe-img.xhscdn.com%2Fbw1%2F1c1c1c1c-1c1c-1c1c-1c1c-1c1c1c1c1c1c%3FimageView2%2F2%2Fw%2F1080%2Fformat%2Fjpg&refer=http%3A%2F%2Fsafe-img.xhscdn.com&app=2002&size=f9999,10000&q=a80&n=0&g=0n&fmt=auto?sec=1699063200&t=1c1c1c1c1c1c1c1c1c1c1c1c1c1c1c1c",
        "lushanbotanicalgarden": "https://gimg2.baidu.com/image_search/src=http%3A%2F%2Fsafe-img.xhscdn.com%2Fbw1%2F2c2c2c2c-2c2c-2c2c-2c2c-2c2c2c2c2c2c%3FimageView2%2F2%2Fw%2F1080%2Fformat%2Fjpg&refer=http%3A%2F%2Fsafe-img.xhscdn.com&app=2002&size=f9999,10000&q=a80&n=0&g=0n&fmt=auto?sec=1699063200&t=2c2c2c2c2c2c2c2c2c2c2c2c2c2c2c2c",
        "hanpaokou": "https://gimg2.baidu.com/image_search/src=http%3A%2F%2Fsafe-img.xhscdn.com%2Fbw1%2F3c3c3c3c-3c3c-3c3c-3c3c-3c3c3c3c3c3c%3FimageView2%2F2%2Fw%2F1080%2Fformat%2Fjpg&refer=http%3A%2F%2Fsafe-img.xhscdn.com&app=2002&size=f9999,10000&q=a80&n=0&g=0n&fmt=auto?sec=1699063200&t=3c3c3c3c3c3c3c3c3c3c3c3c3c3c3c3c",
        "wulaofeng": "https://gimg2.baidu.com/image_search/src=http%3A%2F%2Fsafe-img.xhscdn.com%2Fbw1%2F4c4c4c4c-4c4c-4c4c-4c4c-4c4c4c4c4c4c%3FimageView2%2F2%2Fw%2F1080%2Fformat%2Fjpg&refer=http%3A%2F%2Fsafe-img.xhscdn.com&app=2002&size=f9999,10000&q=a80&n=0&g=0n&fmt=auto?sec=1699063200&t=4c4c4c4c4c4c4c4c4c4c4c4c4c4c4c4c",
        "taoxichuan": "https://gimg2.baidu.com/image_search/src=http%3A%2F%2Fsafe-img.xhscdn.com%2Fbw1%2F5c5c5c5c-5c5c-5c5c-5c5c-5c5c5c5c5c5c%3FimageView2%2F2%2Fw%2F1080%2Fformat%2Fjpg&refer=http%3A%2F%2Fsafe-img.xhscdn.com&app=2002&size=f9999,10000&q=a80&n=0&g=0n&fmt=auto?sec=1699063200&t=5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c5c",
        "ceramicmuseum": "https://gimg2.baidu.com/image_search/src=http%3A%2F%2Fsafe-img.xhscdn.com%2Fbw1%2F6c6c6c6c-6c6c-6c6c-6c6c-6c6c6c6c6c6c%3FimageView2%2F2%2Fw%2F1080%2Fformat%2Fjpg&refer=http%3A%2F%2Fsafe-img.xhscdn.com&app=2002&size=f9999,10000&q=a80&n=0&g=0n&fmt=auto?sec=1699063200&t=6c6c6c6c6c6c6c6c6c6c6c6c6c6c6c6c",
        "guyao": "https://gimg2.baidu.com/image_search/src=http%3A%2F%2Fsafe-img.xhscdn.com%2Fbw1%2F7c7c7c7c-7c7c-7c7c-7c7c-7c7c7c7c7c7c%3FimageView2%2F2%2Fw%2F1080%2Fformat%2Fjpg&refer=http%3A%2F%2Fsafe-img.xhscdn.com&app=2002&size=f9999,10000&q=a80&n=0&g=0n&fmt=auto?sec=1699063200&t=7c7c7c7c7c7c7c7c7c7c7c7c7c7c7c7c",
        "sanqingsunrise": "https://gimg2.baidu.com/image_search/src=http%3A%2F%2Fsafe-img.xhscdn.com%2Fbw1%2F8c8c8c8c-8c8c-8c8c-8c8c-8c8c8c8c8c8c%3FimageView2%2F2%2Fw%2F1080%2Fformat%2Fjpg&refer=http%3A%2F%2Fsafe-img.xhscdn.com&app=2002&size=f9999,10000&q=a80&n=0&g=0n&fmt=auto?sec=1699063200&t=8c8c8c8c8c8c8c8c8c8c8c8c8c8c8c8c",
        "sanqingshan": "https://gimg2.baidu.com/image_search/src=http%3A%2F%2Fsafe-img.xhscdn.com%2Fbw1%2F9c9c9c9c-9c9c-9c9c-9c9c-9c9c9c9c9c9c%3FimageView2%2F2%2Fw%2F1080%2Fformat%2Fjpg&refer=http%3A%2F%2Fsafe-img.xhscdn.com&app=2002&size=f9999,10000&q=a80&n=0&g=0n&fmt=auto?sec=1699063200&t=9c9c9c9c9c9c9c9c9c9c9c9c9c9c9c9c"
    };
    
    // 设置景点图片背景
    document.querySelectorAll('.spot-image').forEach(function(element) {
        var spotId = element.getAttribute('data-spot');
        if (spotImages[spotId]) {
            element.style.backgroundImage = 'url(' + spotImages[spotId] + ')';
        } else {
            element.style.backgroundImage = 'url(https://via.placeholder.com/400x200?text=' + spotId + ')';
        }
    });
}

// 获取天气信息
function getWeatherInfo() {
    // 城市天气数据（模拟数据，实际应使用天气API）
    var weatherData = {
        "nanchang": {icon: "☀️", temp: "22°C", desc: "晴"},
        "lushan": {icon: "⛅", temp: "18°C", desc: "多云"},
        "jingdezhen": {icon: "☀️", temp: "21°C", desc: "晴"},
        "sanqingshan": {icon: "🌤️", temp: "16°C", desc: "晴间多云"},
        "hengyang": {icon: "☀️", temp: "23°C", desc: "晴"}
    };
    
    // 更新天气信息
    document.querySelectorAll('.weather').forEach(function(element) {
        var city = element.getAttribute('data-city');
        if (weatherData[city]) {
            element.innerHTML = weatherData[city].icon + ' ' + weatherData[city].temp + ' ' + weatherData[city].desc;
        } else {
            element.innerHTML = '🔄 天气数据加载中...';
        }
    });
    
    // 实际应用中，这里应该调用天气API获取实时天气
    // 例如：
    /*
    fetch('https://api.weatherapi.com/v1/forecast.json?key=YOUR_API_KEY&q=' + city + '&days=1')
        .then(response => response.json())
        .then(data => {
            // 处理天气数据
        })
        .catch(error => {
            console.error('获取天气数据失败:', error);
        });
    */
}