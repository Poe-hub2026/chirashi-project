const advertisements = [
{
name: "スーパー ABC",
category: "スーパー",
description: "野菜・果物 全品 20% OFF！",
coupon: "10% OFF クーポン"
},
{
name: "レストラン Sakura",
category: "レストラン",
description: "ランチセット 800円！",
coupon: "ドリンク無料"
},
{
name: "ドラッグストア Smile",
category: "ドラッグストア",
description: "日用品 セール開催中！",
coupon: "5% OFF クーポン"
}
];

const adList = document.getElementById("ad-list");

function displayAds(category = "すべて") {

adList.innerHTML = "";

let filteredAds;

if (category === "すべて") {
    filteredAds = advertisements;
} else {
    filteredAds = advertisements.filter(ad => ad.category === category);
}

filteredAds.forEach(ad => {

    const card = document.createElement("div");

    card.className = "ad-card";

    card.innerHTML = `
        <h3>${ad.name}</h3>
        <p>${ad.category}</p>
        <p>${ad.description}</p>
     <button class="coupon-button" onclick="showCoupon('${ad.coupon}')">
    ${ad.coupon}
</button>   
    `;

    adList.appendChild(card);

});

}

displayAds();
function searchAds() {
const keyword = document.getElementById("search-input").value.toLowerCase();

adList.innerHTML = "";

const filteredAds = advertisements.filter(ad =>
    ad.name.toLowerCase().includes(keyword) ||
    ad.category.toLowerCase().includes(keyword) ||
    ad.description.toLowerCase().includes(keyword)
);

if (filteredAds.length === 0) {
    adList.innerHTML = "<p>広告が見つかりません。</p>";
    return;
}

filteredAds.forEach(ad => {
    const card = document.createElement("div");
    card.className = "ad-card";

    card.innerHTML = `
        <h3>${ad.name}</h3>
        <p>${ad.category}</p>
        <p>${ad.description}</p>
        <button class="coupon-button" onclick="showCoupon('${ad.coupon}')">
    ${ad.coupon}
</button>
    `;

    adList.appendChild(card);
});

}
function showCoupon(coupon) {
    alert("クーポンを取得しました！\n" + coupon);
}
const advertisements = [
    {
        name: "スーパー ABC",
        category: "スーパー",
        description: "野菜・果物 全品 20% OFF！",
        coupon: "10% OFF クーポン",
        area: "東中野",
        distance: 0.3
    },
    {
        name: "レストラン Sakura",
        category: "レストラン",
        description: "ランチセット 800円！",
        coupon: "ドリンク無料",
        area: "東中野",
        distance: 0.6
    },
    {
        name: "ドラッグストア Smile",
        category: "ドラッグストア",
        description: "日用品 セール開催中！",
        coupon: "5% OFF クーポン",
        area: "東中野",
        distance: 0.8
    }
];