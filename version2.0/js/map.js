/* ============================================
   🗺️ 地图配置文件
   [EDIT-INSTITUTIONS] 在这里添加/修改合作机构

   添加新机构：复制任意一行，修改 name/nameZh/lat/lng
   获取坐标：Google Maps 搜索机构 → 右键 → 复制坐标

   入职南大后：
   ① 加一行 { name: 'Nanjing University', nameZh: '南京大学', lat: 32.0553, lng: 118.7790, type: 'primary' }
   ② 把浙江大学那行的 type 改成 'partner'
   ============================================ */

const collaborations = [
    { name: 'Zhejiang University',                   nameZh: '浙江大学',                        lat: 30.2636, lng: 120.1219, type: 'primary' },
    { name: 'University of Manchester',              nameZh: '曼彻斯特大学',                     lat: 53.4668, lng: -2.2339,  type: 'partner' },
    { name: 'University of Cambridge',               nameZh: '剑桥大学',                        lat: 52.2053, lng: 0.1218,   type: 'partner' },
    { name: 'University College London (UCL)',       nameZh: '伦敦大学学院',                    lat: 51.5246, lng: -0.1340,  type: 'partner' },
    { name: 'Peking University',                     nameZh: '北京大学',                        lat: 39.9990, lng: 116.3161, type: 'partner' },
    { name: 'Shanghai Jiao Tong University',         nameZh: '上海交通大学',                    lat: 31.0245, lng: 121.4365, type: 'partner' },
    { name: 'Beijing Normal University',             nameZh: '北京师范大学',                    lat: 39.9602, lng: 116.3686, type: 'partner' },
    { name: 'Nanjing Normal University',             nameZh: '南京师范大学',                    lat: 32.0603, lng: 118.7969, type: 'partner' },
    { name: 'The Chinese University of Hong Kong',   nameZh: '香港中文大学',                    lat: 22.4194, lng: 114.2069, type: 'partner' },
    { name: 'The Education University of Hong Kong', nameZh: '香港教育大学',                    lat: 22.3827, lng: 114.2042, type: 'partner' },
    { name: 'iFLYTEK',                               nameZh: '科大讯飞',                        lat: 31.8639, lng: 117.2808, type: 'partner' },
    { name: 'Florida Gulf Coast University',         nameZh: '佛罗里达湾岸大学',                lat: 26.4632, lng: -81.7706, type: 'partner' },
    { name: 'UNESCO-ICHEI (Shenzhen)',               nameZh: '联合国教科文组织高等教育创新中心（深圳）', lat: 22.5431, lng: 114.0579, type: 'partner' }
];

const markers = [];

function locLabel(loc) {
    return currentLang === 'zh' ? loc.nameZh : loc.name;
}

function cssVar(name, fallback) {
    const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    return v || fallback;
}

function initMap() {
    const el = document.getElementById('map');
    if (!el || typeof L === 'undefined') return;

    const map = L.map(el, {
        minZoom: 1,
        zoomSnap: 0.25,
        zoomDelta: 0.5,
        worldCopyJump: true,
        scrollWheelZoom: false
    });
    map.on('focus', () => map.scrollWheelZoom.enable());
    map.on('blur',  () => map.scrollWheelZoom.disable());

    /* 底图：高德（国内访问快、稳定） */
    L.tileLayer('https://webrd0{s}.is.autonavi.com/appmaptile?lang=zh_cn&size=1&scale=1&style=8&x={x}&y={y}&z={z}', {
        subdomains: ['1', '2', '3', '4'],
        maxZoom: 18,
        attribution: '© 高德地图'
    }).addTo(map);
    el.classList.add('map-fallback');
    map.setMinZoom(3);

    const accent  = cssVar('--accent',  '#1257a8');
    const primary = cssVar('--primary', '#0b3a75');

    collaborations.forEach(loc => {
        const isPrimary = loc.type === 'primary';
        const color = isPrimary ? accent : primary;
        const size  = isPrimary ? 22 : 14;
        const halo  = isPrimary ? `0 0 0 6px ${accent}33,` : '';
        const icon  = L.divIcon({
            className: 'custom-marker',
            html: `<div style="background:${color};width:${size}px;height:${size}px;border-radius:50%;border:3px solid #fff;box-shadow:${halo}0 3px 10px rgba(0,0,0,0.35);"></div>`,
            iconSize: [size, size]
        });
        const marker = L.marker([loc.lat, loc.lng], { icon, zIndexOffset: isPrimary ? 1000 : 0, riseOnHover: true })
            .addTo(map)
            .bindPopup(`<strong>${locLabel(loc)}</strong>`)
            .bindTooltip(locLabel(loc), { direction: 'top', offset: [0, -size / 2] });
        markers.push({ marker, loc });
    });

    function fitAll() {
        map.invalidateSize();
        const pts = collaborations.map(c => [c.lat, c.lng]);
        map.fitBounds(L.latLngBounds(pts), { padding: [36, 36], maxZoom: 4, animate: false });
    }
    fitAll();
    window.addEventListener('load', fitAll);
    if (typeof ResizeObserver !== 'undefined') {
        let t;
        new ResizeObserver(() => { clearTimeout(t); t = setTimeout(fitAll, 150); }).observe(el);
    }
}

window.refreshMapLabels = function () {
    markers.forEach(({ marker, loc }) => {
        marker.setPopupContent(`<strong>${locLabel(loc)}</strong>`);
        marker.setTooltipContent(locLabel(loc));
    });
};

document.addEventListener('DOMContentLoaded', initMap);
