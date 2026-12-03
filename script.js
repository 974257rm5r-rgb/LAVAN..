
const perfumes = [

    {
        id: 1,
        name: "Very Good Girl",
        brand: "Carolina Herrera",
        gender: "women",
        price: 780,
        image: "https://medias.carolinaherrera.com/cdn-cgi/image/width=800,fit=contain,quality=90,format=auto/medias/sys_master/images/ha4/h59/10779008172062/10779008106526/10779008106526.jpg"
    },

    {
        id: 2,
        name: "La Bomba",
        brand: "Carolina Herrera",
        gender: "women",
        price: 1200,
        image: "https://medias.carolinaherrera.com/cdn-cgi/image/width=800,fit=contain,quality=90,format=auto/medias/sys_master/images/h69/h7e/10975760056350/10975759990814/10975759990814.jpg"
    },

    {
        id: 3,
        name: "Gucci Flora",
        brand: "Gucci",
        gender: "women",
        price: 680,
        image: "https://www.faces.sa/dw/image/v2/BJSM_PRD/on/demandware.static/-/Sites-faces-master-catalog/default/dw586e188a/images/013417369834_4.jpg?sw=800&sh=800"
    },

    {
        id: 4,
        name: "Miss Dior",
        brand: "Dior",
        gender: "women",
        price: 790,
        image: "https://www.dior.com/on/demandware.static/-/Sites-master_dior/default/dw6c38453e/Y0997166/Y0997166_E02_RHC.jpg"
    },

    {
        id: 5,
        name: "By the Fireplace",
        brand: "Maison Margiela",
        gender: "men",
        price: 870,
        image: "https://m.media-amazon.com/images/I/71Gov2LRyJL._AC_UF350,350_QL80_.jpg"
    },

    {
        id: 6,
        name: "Tobacco Vanile",
        brand: "Tom Ford",
        gender: "men",
        price: 1435,
        image: "https://www.tomfordbeauty.com/cdn/shop/files/tf_sku_T54S01_2000x2000_2.jpg?v=1795713819&width=2000"
    },

    {
        id: 7,
        name: "Home Spurt",
        brand: "Dior",
        gender: "men",
        price: 730,
        image: "https://www.dior.com/dw/image/v2/BGXS_PRD/on/demandware.static/-/Library-Sites-DiorSharedLibrary/default/dw7c431789/images/beauty/01-FRAGRANCES/2025/PDP-REVAMP/DIOR-HOMME/Y0996476/DH25_Ecom_Mood-Ingredient-Sport-Pack_2250x3000.jpg?sw=800"
    },

    {
        id: 8,
        name: "Stronger With You",
        brand: "You",
        gender: "men",
        price: 494,
        image: "https://www.faces.sa/dw/image/v2/BJSM_PRD/on/demandware.static/-/Sites-faces-master-catalog/default/dwc6f4fff2/3614273335812_2.jpg?sw=800&sh=800"
    }

];

// عرض المنتجات

const productList = document.getElementById("product-list");

if (productList) {

    const category = productList.dataset.category;

    const filtered = perfumes.filter(p =>
        category === "all" || p.gender === category
    );

    filtered.forEach(p => {

        productList.innerHTML += `
            <div class="product">

                <img src="${p.image}" alt="${p.name}">

                <h3>${p.name}</h3>

                <p>${p.brand}</p>

                <div class="price">
                    ${p.price} ريال
                </div>

                <button onclick="addToCart(${p.id})">
                    أضف إلى السلة
                </button>

            </div>
        `;

    });

}

// السلة

function getCart() {
    return JSON.parse(localStorage.getItem("cart")) || [];
}

function addToCart(id) {

    let cart = getCart();

    let item = cart.find(p => p.id === id);

    if (item) {
        item.quantity++;
    } else {
        cart.push({
            id: id,
            quantity: 1
        });
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    alert("تمت إضافة العطر إلى السلة 🛍");
}
