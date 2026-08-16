const products = [
    {
        id: 1,
        name: "H7 12V",
        price: 41990,
        stock: "SI",
        category: "12V",
        description:
            "Lámpara automotriz 12V para aplicaciones compatibles. Verificá el zócalo antes de comprar.",
        image: "assets/product_2.jpeg"
    },

    {
        id: 2,
        name: "H4 12V",
        price: 41990,
        stock: "SI",
        category: "12V",
        description:
            "Lámpara automotriz 12V para aplicaciones compatibles. Verificá el zócalo antes de comprar.",
        image: "assets/product_3.jpeg"
    },

    {
        id: 3,
        name: "H1 12V",
        price: 41990,
        stock: "SI",
        category: "12V",
        description:
            "Lámpara automotriz 12V para aplicaciones compatibles. Verificá el zócalo antes de comprar.",
        image: "assets/product_4.jpeg"
    },

    {
        id: 4,
        name: "H11 12V",
        price: 41990,
        stock: "SI",
        category: "12V",
        description:
            "Lámpara automotriz 12V para aplicaciones compatibles. Verificá el zócalo antes de comprar.",
        image: "assets/product_5.jpeg"
    },

    {
        id: 5,
        name: "9005/9006 12V",
        price: 41990,
        stock: "SI",
        category: "12V",
        description:
            "Lámpara automotriz 12V para aplicaciones compatibles. Verificá el zócalo antes de comprar.",
        image: "assets/product_6.jpeg"
    },

    {
        id: 6,
        name: "H15 12V",
        price: 61999,
        stock: "SI",
        category: "12V",
        description:
            "Lámpara automotriz 12V para aplicaciones compatibles. Verificá el zócalo antes de comprar.",
        image: "assets/product_7.jpeg"
    },

    {
        id: 7,
        name: "H3 12V",
        price: 41990,
        stock: "SI",
        category: "12V",
        description:
            "Lámpara automotriz 12V para aplicaciones compatibles. Verificá el zócalo antes de comprar.",
        image: "assets/product_8.jpeg"
    },

    {
        id: 8,
        name: "H16 (PSX24)",
        price: 41990,
        stock: "SI",
        category: "12V",
        description:
            "Lámpara automotriz 12V para aplicaciones compatibles. Verificá el zócalo antes de comprar.",
        image: "assets/product_9.jpeg"
    },

    {
        id: 9,
        name: "H7 24V",
        price: 52500,
        stock: "SI",
        category: "24V",
        description:
            "Lámpara automotriz 24V para aplicaciones compatibles. Verificá el zócalo antes de comprar.",
        image: "assets/product_10.jpeg"
    },

    {
        id: 10,
        name: "H4 24V",
        price: 52500,
        stock: "SI",
        category: "24V",
        description:
            "Lámpara automotriz 24V para aplicaciones compatibles. Verificá el zócalo antes de comprar.",
        image: "assets/product_11.jpeg"
    },

    {
        id: 11,
        name: "H11 24V",
        price: 52500,
        stock: "SI",
        category: "24V",
        description:
            "Lámpara automotriz 24V para aplicaciones compatibles. Verificá el zócalo antes de comprar.",
        image: "assets/product_12.jpeg"
    },

    {
        id: 12,
        name: "H1 24V",
        price: 52500,
        stock: "SI",
        category: "24V",
        description:
            "Lámpara automotriz 24V para aplicaciones compatibles. Verificá el zócalo antes de comprar.",
        image: "assets/product_13.jpeg"
    },

    {
        id: 13,
        name: "D4R/D4S XENON",
        price: 61999,
        stock: "SI",
        category: "Xenón",
        description:
            "Lámpara xenón automotriz. Consultá compatibilidad con tu vehículo antes de comprar.",
        image: "assets/product_14.jpeg"
    },

    {
        id: 14,
        name: "D1S XENON",
        price: 92500,
        stock: "SI",
        category: "Xenón",
        description:
            "Lámpara xenón automotriz. Consultá compatibilidad con tu vehículo antes de comprar.",
        image: "assets/product_15.jpeg"
    },

    {
        id: 15,
        name: "D5S XENON",
        price: 92500,
        stock: "SI",
        category: "Xenón",
        description:
            "Lámpara xenón automotriz. Consultá compatibilidad con tu vehículo antes de comprar.",
        image: "assets/product_16.jpeg"
    },

    {
        id: 16,
        name: "H27/880 12V",
        price: 41990,
        stock: "SI",
        category: "12V",
        description:
            "Lámpara automotriz 12V para aplicaciones compatibles. Verificá el zócalo antes de comprar.",
        image: "assets/product_17.png"
    },

    {
        id: 17,
        name: "9012 12V",
        price: 41990,
        stock: "SI",
        category: "12V",
        description:
            "Lámpara automotriz 12V para aplicaciones compatibles. Verificá el zócalo antes de comprar.",
        image: "assets/product_18.png"
    },

    {
        id: 18,
        name: "9005/9006 MEGA 12V",
        price: null,
        stock: "CONSULTAR",
        category: "Mega",
        description:
            "Línea Mega 12V. Precio y disponibilidad a consultar.",
        image: "assets/product_19.png"
    },

    {
        id: 19,
        name: "H4 MEGA 12V",
        price: null,
        stock: "CONSULTAR",
        category: "Mega",
        description:
            "Línea Mega 12V. Precio y disponibilidad a consultar.",
        image: "assets/product_20.png"
    },

    {
        id: 20,
        name: "H7 MEGA 12V",
        price: null,
        stock: "CONSULTAR",
        category: "Mega",
        description:
            "Línea Mega 12V. Precio y disponibilidad a consultar.",
        image: "assets/product_21.png"
    }
];


const grid = document.querySelector("#grid");
const q = document.querySelector("#q");
const filter = document.querySelector("#filter");
const count = document.querySelector("#count");


const money = (n) =>
    new Intl.NumberFormat("es-AR", {
        style: "currency",
        currency: "ARS",
        maximumFractionDigits: 0
    }).format(n);


function render() {

    const term = q.value.trim().toLowerCase();
    const cat = filter.value;

    const list = products.filter(
        (p) =>
            (
                !term ||
                (p.name + " " + p.description)
                    .toLowerCase()
                    .includes(term)
            ) &&
            (
                !cat ||
                p.category === cat
            )
    );


    count.textContent = `${list.length} productos`;


    grid.innerHTML = list.length
        ? list
              .map(
                  (p) => `
                    <article class="card">

                        <div class="visual">

                            <span class="badge">
                                ${p.category}
                            </span>

                            <span class="stock">
                                ${p.stock === "SI"
                                    ? "EN STOCK"
                                    : "CONSULTAR"}
                            </span>

                            <img
                                class="product-img"
                                src="${p.image}"
                                alt="${p.name}"
                                loading="lazy"
                            >

                        </div>


                        <div class="content">

                            <h2 class="name">
                                ${p.name}
                            </h2>

                            <div class="desc">
                                ${p.description}
                            </div>

                            <div class="price ${p.price ? "" : "consult"}">
                                ${
                                    p.price
                                        ? money(p.price)
                                        : "Consultar precio"
                                }
                            </div>

                            <button
                                class="add-btn"
                                onclick="addToCart(${p.id})"
                            >
                                Agregar al carrito
                            </button>

                        </div>

                    </article>
                `
              )
              .join("")

        : `
            <div class="empty">
                No encontramos productos con ese filtro.
            </div>
        `;
}


/* =========================
   CARRITO
========================= */

let cart = JSON.parse(
    localStorage.getItem("hr_cart") || "{}"
);


function saveCart() {

    localStorage.setItem(
        "hr_cart",
        JSON.stringify(cart)
    );

    renderCart();
}


function addToCart(id) {

    cart[id] = (cart[id] || 0) + 1;

    saveCart();
    openCart();
}


function changeQty(id, delta) {

    cart[id] = (cart[id] || 0) + delta;

    if (cart[id] <= 0) {
        delete cart[id];
    }

    saveCart();
}


function removeItem(id) {

    delete cart[id];

    saveCart();
}


function openCart() {

    document
        .querySelector("#cartPanel")
        .classList
        .add("open");

    document
        .querySelector("#overlay")
        .classList
        .add("show");
}


function closeCart() {

    document
        .querySelector("#cartPanel")
        .classList
        .remove("open");

    document
        .querySelector("#overlay")
        .classList
        .remove("show");
}


function renderCart() {

    const itemsEl =
        document.querySelector("#cartItems");

    const countEl =
        document.querySelector("#cartCount");

    const totalEl =
        document.querySelector("#cartTotal");

    const btn =
        document.querySelector("#whatsappBtn");


    const entries =
        Object.entries(cart)
            .filter(([id, q]) => q > 0);


    const totalQty =
        entries.reduce(
            (a, [id, q]) => a + q,
            0
        );


    let total = 0;


    countEl.textContent = totalQty;


    if (!entries.length) {

        itemsEl.innerHTML =
            '<div class="cart-empty">Todavía no agregaste productos.</div>';

        totalEl.textContent = "$0";

        btn.disabled = true;

        return;
    }


    itemsEl.innerHTML =
        entries
            .map(([id, qty]) => {

                const p =
                    products.find(
                        (x) => x.id == Number(id)
                    );


                const subtotal =
                    p.price
                        ? p.price * qty
                        : 0;


                if (p.price) {
                    total += subtotal;
                }


                return `
                    <div class="cart-item">

                        <div>

                            <strong>
                                ${p.name}
                            </strong>

                            <div>
                                ${
                                    p.price
                                        ? money(p.price)
                                        : "Consultar precio"
                                }
                                c/u
                            </div>

                            <div class="qty">

                                <button
                                    onclick="changeQty(${p.id}, -1)"
                                >
                                    −
                                </button>

                                <span>
                                    ${qty}
                                </span>

                                <button
                                    onclick="changeQty(${p.id}, 1)"
                                >
                                    +
                                </button>

                            </div>

                            <button
                                class="remove"
                                onclick="removeItem(${p.id})"
                            >
                                Quitar
                            </button>

                        </div>

                        <div>
                            ${
                                p.price
                                    ? money(subtotal)
                                    : "A consultar"
                            }
                        </div>

                    </div>
                `;
            })
            .join("");


    totalEl.textContent = money(total);
    btn.disabled = false;
}


function sendWhatsApp() {

    const entries =
        Object.entries(cart)
            .filter(([id, q]) => q > 0);


    if (!entries.length) {
        return;
    }


    let total = 0;


    const lines =
        entries.map(([id, qty]) => {

            const p =
                products.find(
                    (x) => x.id == Number(id)
                );


            if (p.price) {
                total += p.price * qty;
            }


            return `• ${qty} x ${p.name} — ${
                p.price
                    ? money(p.price * qty)
                    : "precio a consultar"
            }`;
        });


    const message = [
        "Hola! Quiero hacer el siguiente pedido:",
        "",
        ...lines,
        "",
        `Total estimado: ${money(total)}`,
        "",
        "¿Me confirmás disponibilidad y total final?"
    ].join("\n");


    const phone = "5491162382655";


    window.open(
        `https://wa.me/${phone}?text=${encodeURIComponent(message)}`,
        "_blank"
    );
}


/* =========================
   EVENTOS
========================= */

q.addEventListener(
    "input",
    render
);

filter.addEventListener(
    "change",
    render
);


render();
renderCart();