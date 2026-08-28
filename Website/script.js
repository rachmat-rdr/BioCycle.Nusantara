document.addEventListener("DOMContentLoaded", function () {

  /* =========================
     BIO AI
  ========================= */

  const bioAIButton = document.createElement("button");

  bioAIButton.className = "bio-ai-button";
  bioAIButton.innerHTML = `
    <span class="bio-ai-icon">AI</span>
    <span>Bio AI</span>
  `;

  document.body.appendChild(bioAIButton);


  const bioAIPanel = document.createElement("div");

  bioAIPanel.className = "bio-ai-panel";

  bioAIPanel.innerHTML = `
    <div class="bio-ai-header">
      <div class="bio-ai-title">
        <div class="bio-ai-icon">AI</div>
        <div>
          <strong>Bio AI</strong>
          <small>Asisten Biocycle Nusantara</small>
        </div>
      </div>

      <button class="bio-ai-close">×</button>
    </div>

    <div class="bio-ai-messages">
      <div class="bio-ai-message bot">
        Halo! 👋 Saya Bio AI.
        <br><br>
        Saya siap membantu kamu mengetahui produk dan informasi seputar Biocycle Nusantara.
      </div>
    </div>

    <div class="bio-ai-input-area">
      <input
        type="text"
        class="bio-ai-input"
        placeholder="Tanyakan sesuatu..."
      >

      <button class="bio-ai-send">➤</button>
    </div>
  `;

  document.body.appendChild(bioAIPanel);


  /* =========================
     BUKA / TUTUP BIO AI
  ========================= */

  bioAIButton.addEventListener("click", function () {
    bioAIPanel.classList.toggle("active");
  });

  bioAIPanel
    .querySelector(".bio-ai-close")
    .addEventListener("click", function () {
      bioAIPanel.classList.remove("active");
    });


  /* =========================
     DRAG BIO AI
  ========================= */

  let isDragging = false;
  let startX = 0;
  let startY = 0;
  let startRight = 0;
  let startBottom = 0;

  bioAIButton.addEventListener("pointerdown", function (event) {

    isDragging = true;

    startX = event.clientX;
    startY = event.clientY;

    const rect = bioAIButton.getBoundingClientRect();

    startRight = window.innerWidth - rect.right;
    startBottom = window.innerHeight - rect.bottom;

    bioAIButton.setPointerCapture(event.pointerId);
  });


  bioAIButton.addEventListener("pointermove", function (event) {

    if (!isDragging) return;

    const moveX = event.clientX - startX;
    const moveY = event.clientY - startY;

    let newRight = startRight - moveX;
    let newBottom = startBottom - moveY;

    const buttonWidth = bioAIButton.offsetWidth;
    const buttonHeight = bioAIButton.offsetHeight;

    newRight = Math.max(
      10,
      Math.min(newRight, window.innerWidth - buttonWidth - 10)
    );

    newBottom = Math.max(
      10,
      Math.min(newBottom, window.innerHeight - buttonHeight - 10)
    );

    bioAIButton.style.right = newRight + "px";
    bioAIButton.style.bottom = newBottom + "px";
  });


  bioAIButton.addEventListener("pointerup", function () {

    isDragging = false;

    saveBioAIPosition();
  });


  /* =========================
     SIMPAN POSISI
  ========================= */

  function saveBioAIPosition() {

    localStorage.setItem(
      "bioAIPosition",
      JSON.stringify({
        right: bioAIButton.style.right,
        bottom: bioAIButton.style.bottom
      })
    );
  }


  /* =========================
     AMBIL POSISI TERAKHIR
  ========================= */

  const savedPosition = localStorage.getItem("bioAIPosition");

  if (savedPosition) {

    const position = JSON.parse(savedPosition);

    bioAIButton.style.right = position.right;
    bioAIButton.style.bottom = position.bottom;
  }


  /* =========================
     INPUT CHAT SEMENTARA
  ========================= */

  const input = bioAIPanel.querySelector(".bio-ai-input");
  const sendButton = bioAIPanel.querySelector(".bio-ai-send");
  const messages = bioAIPanel.querySelector(".bio-ai-messages");


  function sendMessage() {

    const text = input.value.trim();

    if (!text) return;

    const userMessage = document.createElement("div");

    userMessage.className = "bio-ai-message user";
    userMessage.textContent = text;

    messages.appendChild(userMessage);

    input.value = "";

    messages.scrollTop = messages.scrollHeight;


    setTimeout(function () {

      const botMessage = document.createElement("div");

      botMessage.className = "bio-ai-message bot";

      botMessage.textContent =
        "Terima kasih atas pertanyaannya. Bio AI sedang dipersiapkan untuk terhubung dengan layanan AI sehingga dapat memberikan jawaban yang lebih lengkap.";

      messages.appendChild(botMessage);

      messages.scrollTop = messages.scrollHeight;

    }, 600);
  }


  sendButton.addEventListener("click", sendMessage);

  input.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {
      sendMessage();
    }

  });
const productData = {
  energi: {
    title: "Energi & Biomassa",
    description:
      "Produk energi alternatif dan pemanfaatan biomassa dari Biocycle Nusantara.",
    products: [
      {
        id: "bio-charcoal",
        name: "Arang Briket",
        harga: 10000, 
        icon: "🔥",
        description:
          "Briket biomassa sebagai alternatif bahan bakar untuk kebutuhan rumah tangga dan usaha kuliner.",
        status: "Tersedia"
      }
    ]
  },

  konsumsi: {
    title: "Produk Konsumsi",
    description:
      "Produk pangan dari sistem pertanian dan peternakan Biocycle Nusantara.",
    products: [
      {
        id: "telur-puyuh",
        name: "Telur Puyuh",
        harga: 500,
        icon: "🥚",
        description: "Telur puyuh segar untuk kebutuhan rumah tangga dan usaha.",
        status: "Tersedia"
      },
      {
        id: "telur-ayam-kampung",
        name: "Telur Ayam Kampung",
        harga: 2500,
        icon: "🥚",
        description: "Produk telur ayam kampung yang sedang dipersiapkan.",
        status: "Akan Hadir"
      },
      {
        id: "bebek-konsumsi",
        name: "Bebek Konsumsi",
        harga: 45000,
        icon: "🦆",
        description: "Produk bebek konsumsi dari peternakan Biocycle Nusantara.",
        status: "Akan Hadir"
      },
      {
        id: "ayam-kampung",
        name: "Ayam Kampung Konsumsi",
        harga: 50000,
        icon: "🐔",
        description: "Produk ayam kampung konsumsi yang sedang dikembangkan.",
        status: "Akan Hadir"
      },
      {
        id: "sayuran",
        name: "Sayuran",
        harga: null,
        icon: "🥬",
        description: "Produk sayuran dari sistem pertanian Biocycle Nusantara.",
        status: "Akan Hadir"
      }
    ]
  },

  pakan: {
    title: "Pakan & Tanaman",
    description:
      "Produk pendukung kebutuhan peternakan dan budidaya.",
    products: [
      {
        id: "azolla",
        name: "Azolla pinnata",
        harga: 30000,
        icon: "🌿",
        description:
          "Azolla segar untuk kebutuhan pakan dan budidaya.",
        status: "Tersedia"
      },
      {
        id: "dedak",
        name: "Dedak / Katul",
        harga: 8000,
        icon: "🌾",
        description:
          "Bahan pakan pendukung untuk kebutuhan ternak.",
        status: "Tersedia"
      },
      {
        id: "bama",
        name: "Bama Ayam Pedaging",
        harga: 13000,
        icon: "🐔",
        description:
          "Pakan untuk mendukung kebutuhan ayam pedaging.",
        status: "Tersedia"
      }
    ]
  },

  pupuk: {
    title: "Pupuk & Media",
    description:
      "Produk pupuk dan media pendukung pertanian serta budidaya.",
    products: [
      {
        id: "poc",
        name: "Pupuk Organik Cair",
        harga: 12000,
        icon: "💧",
        description:
          "Pupuk organik cair yang sedang dikembangkan.",
        status: "Akan Hadir"
      },
      {
        id: "kohe-puyuh",
        name: "Pupuk Kandang / Kohe Puyuh",
        harga: 5000,
        icon: "🌱",
        description:
          "Pemanfaatan kotoran puyuh untuk kebutuhan pertanian.",
        status: "Akan Hadir"
      },
      {
        id: "sekam-mentah",
        name: "Sekam Mentah",
        harga: 4000,
        icon: "🌾",
        description:
          "Sekam mentah untuk kebutuhan pertanian dan peternakan.",
        status: "Tersedia"
      },
      {
        id: "sekam-bakar",
        name: "Sekam Bakar",
        harga: 12000,
        icon: "🔥",
        description:
          "Sekam bakar sebagai media pendukung budidaya tanaman.",
        status: "Tersedia"
      }
    ]
  },

  bibit: {
  title: "Bibit & Telur Tetas",

  description:
    "Produk telur fertil dan bibit ternak untuk mendukung pembibitan serta pengembangan peternakan.",

  products: [
    {
      id: "telur-fertil-puyuh",
      name: "Telur Fertil Puyuh",
      harga: 950,
      icon: "🥚",
      description:
        "Telur puyuh fertil yang dipersiapkan untuk kebutuhan penetasan dan pembibitan.",
      status: "Akan Hadir"
    },
    {
      id: "telur-fertil-ayam",
      name: "Telur Fertil Ayam",
      harga: 6500,
      icon: "🥚",
      description:
        "Telur ayam fertil untuk kebutuhan penetasan dan pengembangan ternak.",
      status: "Akan Hadir"
    },
    {
      id: "telur-fertil-bebek",
      name: "Telur Fertil Bebek",
      harga: 9000,
      icon: "🥚",
      description:
        "Telur bebek fertil yang dapat digunakan untuk kebutuhan penetasan.",
      status: "Akan Hadir"
    },
    {
      id: "doc-puyuh",
      name: "DOC Puyuh",
      harga: 4000,
      icon: "🐣",
      description:
        "Anakan puyuh untuk kebutuhan pembesaran dan pengembangan peternakan.",
      status: "Akan Hadir"
    },
    {
      id: "doc-ayam",
      name: "DOC Ayam",
      harga: 9000,
      icon: "🐥",
      description:
        "Anakan ayam untuk kebutuhan pemeliharaan dan pengembangan usaha ternak.",
      status: "Akan Hadir"
    },
    {
      id: "doc-bebek",
      name: "DOC Bebek",
      harga: 12000,
      icon: "🦆",
      description:
        "Anakan bebek untuk kebutuhan pembesaran dan pengembangan peternakan.",
      status: "Akan Hadir"
    }
  ]
},

  lainnya: {
    title: "Produk Lainnya",
    description:
      "Produk lainnya yang tersedia dalam ekosistem Biocycle Nusantara.",
    products: [
      {
        id: "tawas-spray",
        name: "Tawas Spray Deodorant",
        harga: 10000,
        icon: "🧴",
        description:
          "Deodorant spray berbasis tawas untuk kebutuhan sehari-hari.",
        status: "Tersedia"
      }
    ]
  }
};

const categoryGrid = document.getElementById("category-products-grid");

if (categoryGrid) {
  const params = new URLSearchParams(window.location.search);
  const categoryKey = params.get("kategori");
  const category = productData[categoryKey];

  const title = document.getElementById("category-title");
  const label = document.getElementById("category-label");
  const description = document.getElementById("category-description");

  if (!category) {
    title.textContent = "Kategori Tidak Ditemukan";
    label.textContent = "PRODUK BIOCYCLE";
    description.textContent =
      "Kategori yang Anda pilih tidak tersedia.";
  } else {
    title.textContent = category.title;
    label.textContent = category.title.toUpperCase();
    description.textContent = category.description;

    categoryGrid.innerHTML = category.products
      .map(function (product) {
        const statusClass =
          product.status === "Akan Hadir" ? "soon" : "";

        return `
          <a href="detail-produk.html?id=${product.id}" class="product-card-link">
            <div class="product-card-image">
              ${product.icon}
            </div>

            <div class="product-card-body">
              <span class="product-card-status ${statusClass}">
                ${product.status}
              </span>

              <h3>${product.name}</h3>

              <p>${product.description}</p>

              <span style="color:#176b3a;font-size:12px;font-weight:700;">
                Lihat Informasi →
              </span>
            </div>
          </a>
        `;
      })
      .join("");
  }
}
const productDetails = {
  "bio-charcoal": {
    name: "Arang Briket",
    category: "Energi & Biomassa",
    icon: "🔥",
    status: "Tersedia",
    sold: "0 terjual",
    rating: "⭐ Belum ada ulasan",
    price: "Rp10.000 / kg",
    stock: "Tersedia",
    description:
      "Briket biomassa sebagai bahan bakar alternatif untuk kebutuhan rumah tangga dan usaha kuliner.",
    information:
      "Arang Briket Bio Charcoal dikembangkan melalui pemanfaatan bahan biomassa menjadi briket yang memiliki nilai guna sebagai bahan bakar alternatif. Produk ini diarahkan untuk kebutuhan kuliner, rumah tangga, maupun penggunaan lainnya sesuai kebutuhan.",
    benefits:
      "Dapat digunakan sebagai bahan bakar untuk aktivitas memasak dan usaha kuliner yang membutuhkan sumber panas. Penggunaan dan penyimpanan sebaiknya dilakukan di tempat kering.",
    externalLink: "https://biocharcial-website.vercel.app/"
  },

  "telur-puyuh": {
    name: "Telur Puyuh",
    category: "Produk Konsumsi",
    icon: "🥚",
    status: "Tersedia",
    sold: "0 terjual",
    rating: "⭐ Belum ada ulasan",
    price: "Harga belum tersedia",
    stock: "Tersedia",
    description:
      "Telur puyuh segar untuk kebutuhan rumah tangga maupun usaha kuliner.",
    information:
      "Telur puyuh merupakan salah satu produk pangan dari peternakan Biocycle Nusantara. Produk disiapkan untuk kebutuhan konsumsi rumah tangga maupun pelaku usaha.",
    benefits:
      "Dapat digunakan sebagai bahan pangan untuk berbagai olahan masakan dan kebutuhan kuliner.",
    externalLink: ""
  },

  "azolla": {
    name: "Azolla pinnata",
    category: "Pakan & Tanaman",
    icon: "🌿",
    status: "Tersedia",
    sold: "0 terjual",
    rating: "⭐ Belum ada ulasan",
    price: "Harga belum tersedia",
    stock: "Tersedia",
    description:
      "Azolla segar untuk kebutuhan pakan dan budidaya.",
    information:
      "Azolla pinnata merupakan tanaman air yang dibudidayakan dalam ekosistem Biocycle Nusantara dan dapat dimanfaatkan sebagai tanaman pendukung peternakan maupun budidaya.",
    benefits:
      "Dapat dimanfaatkan sebagai bahan tambahan pakan serta dikembangkan kembali melalui budidaya dengan kondisi yang sesuai.",
    externalLink: ""
  },

  "dedak": {
    name: "Dedak / Katul",
    category: "Pakan & Tanaman",
    icon: "🌾",
    status: "Tersedia",
    sold: "0 terjual",
    rating: "⭐ Belum ada ulasan",
    price: "Harga belum tersedia",
    stock: "Tersedia",
    description:
      "Bahan pakan pendukung untuk kebutuhan ternak.",
    information:
      "Dedak atau katul merupakan bahan yang umum digunakan sebagai salah satu komponen pakan ternak.",
    benefits:
      "Dapat digunakan sebagai bagian dari formulasi pakan sesuai kebutuhan dan jenis ternak.",
    externalLink: ""
  },

  "bama": {
    name: "Bama Ayam Pedaging",
    category: "Pakan & Tanaman",
    icon: "🐔",
    status: "Tersedia",
    sold: "0 terjual",
    rating: "⭐ Belum ada ulasan",
    price: "Harga belum tersedia",
    stock: "Tersedia",
    description:
      "Produk pakan untuk mendukung kebutuhan ayam pedaging.",
    information:
      "Bama ayam pedaging tersedia sebagai salah satu pilihan pakan dalam kategori produk peternakan Biocycle Nusantara.",
    benefits:
      "Digunakan untuk mendukung kebutuhan pakan ayam sesuai penggunaan dan kebutuhan pemeliharaan.",
    externalLink: ""
  },

  "sekam-mentah": {
    name: "Sekam Mentah",
    category: "Pupuk & Media",
    icon: "🌾",
    status: "Tersedia",
    sold: "0 terjual",
    rating: "⭐ Belum ada ulasan",
    price: "Harga belum tersedia",
    stock: "Tersedia",
    description:
      "Sekam mentah untuk berbagai kebutuhan pertanian dan peternakan.",
    information:
      "Sekam mentah merupakan produk hasil samping pertanian yang dapat dimanfaatkan kembali untuk berbagai kebutuhan.",
    benefits:
      "Dapat digunakan sebagai bahan pendukung pertanian, peternakan, maupun media sesuai kebutuhan.",
    externalLink: ""
  },

  "sekam-bakar": {
    name: "Sekam Bakar",
    category: "Pupuk & Media",
    icon: "🔥",
    status: "Tersedia",
    sold: "0 terjual",
    rating: "⭐ Belum ada ulasan",
    price: "Harga belum tersedia",
    stock: "Tersedia",
    description:
      "Sekam bakar sebagai media pendukung budidaya tanaman.",
    information:
      "Sekam bakar merupakan sekam yang telah melalui proses pembakaran dan digunakan sebagai salah satu media pendukung pertanian.",
    benefits:
      "Dapat dimanfaatkan sebagai campuran media tanam dan berbagai kebutuhan budidaya tanaman.",
    externalLink: ""
  },

  "tawas-spray": {
    name: "Tawas Spray Deodorant",
    category: "Produk Lainnya",
    icon: "🧴",
    status: "Tersedia",
    sold: "0 terjual",
    rating: "⭐ Belum ada ulasan",
    price: "Harga belum tersedia",
    stock: "Tersedia",
    description:
      "Deodorant spray berbasis tawas untuk kebutuhan sehari-hari.",
    information:
      "Tawas Spray Deodorant merupakan salah satu produk kebutuhan sehari-hari yang tersedia melalui Biocycle Nusantara.",
    benefits:
      "Digunakan sebagai produk deodorant sesuai petunjuk penggunaan pada kemasan produk.",
    externalLink: ""
  }
};
/* =========================
   DETAIL PRODUK
========================= */

const detailName = document.getElementById("detail-product-name");

if (detailName) {

  const params = new URLSearchParams(window.location.search);
  const productId = params.get("id");

  /*
    Cari detail utama.
    Kalau belum tersedia di productDetails,
    ambil data dasar dari productData.
  */

  let product = productDetails[productId];

  if (!product) {

    for (const categoryKey in productData) {

      const foundProduct = productData[categoryKey].products.find(
        function (item) {
          return item.id === productId;
        }
      );

      if (foundProduct) {

        product = {
          ...foundProduct,

          category: productData[categoryKey].title,

          sold: "0 terjual",

          rating: "⭐ Belum ada ulasan",

          price:
            foundProduct.status === "Akan Hadir"
              ? "Belum tersedia"
              : "Harga belum tersedia",

          stock:
            foundProduct.status === "Akan Hadir"
              ? "Segera Hadir"
              : "Tersedia",

          information:
            foundProduct.description,

          benefits:
            foundProduct.status === "Akan Hadir"
              ? "Produk ini sedang dipersiapkan oleh Biocycle Nusantara. Informasi lebih lengkap akan diperbarui ketika produk mendekati waktu peluncuran."
              : "Informasi penggunaan dan manfaat produk akan diperbarui secara berkala.",

          externalLink: ""
        };

        break;
      }
    }
  }


  /* PRODUK TIDAK DITEMUKAN */

  if (!product) {

    detailName.textContent = "Produk Tidak Ditemukan";

    document.getElementById(
      "detail-product-description"
    ).textContent =
      "Informasi produk yang Anda cari belum tersedia.";

    const cartButton =
      document.getElementById("detail-cart-button");

    const buyButton =
      document.getElementById("detail-buy-button");

    const whatsapp =
      document.getElementById("detail-whatsapp");

    if (cartButton) {
      cartButton.style.display = "none";
    }

    if (buyButton) {
      buyButton.style.display = "none";
    }

    if (whatsapp) {
      whatsapp.style.display = "none";
    }

  } else {

    /* =========================
       ISI DETAIL PRODUK
    ========================= */

    document.title =
      `${product.name} - Biocycle Nusantara`;

    document.getElementById(
      "detail-product-name"
    ).textContent = product.name;

    document.getElementById(
      "detail-product-category"
    ).textContent = product.category;

    document.getElementById(
      "detail-product-icon"
    ).textContent = product.icon;

    document.getElementById(
      "detail-product-status"
    ).textContent = product.status;

    document.getElementById(
      "detail-product-sold"
    ).textContent = product.sold;

    document.getElementById(
      "detail-product-rating"
    ).textContent = product.rating;

    document.getElementById(
      "detail-product-description"
    ).textContent = product.description;

    document.getElementById(
      "detail-product-price"
    ).textContent = product.price;

    document.getElementById(
      "detail-product-stock"
    ).textContent = product.stock;

    document.getElementById(
      "detail-product-information"
    ).textContent = product.information;

    document.getElementById(
      "detail-product-benefits"
    ).textContent = product.benefits;


    /* =========================
       WHATSAPP
    ========================= */

    const whatsapp =
      document.getElementById("detail-whatsapp");

    let whatsappText;

    if (product.status === "Akan Hadir") {

      whatsappText =
        `Halo Biocycle Nusantara, saya tertarik dengan ${product.name}. ` +
        `Boleh diinformasikan kapan produk ini akan tersedia?`;

    } else {

      whatsappText =
        `Halo Biocycle Nusantara, saya ingin berkonsultasi mengenai produk ${product.name}.`;

    }

    whatsapp.href =
      `https://wa.me/6285787119446?text=${encodeURIComponent(
        whatsappText
      )}`;


    /* =========================
       WEBSITE PRODUK
    ========================= */

    const externalLink =
      document.getElementById("detail-external-link");

    if (product.externalLink) {

      externalLink.href = product.externalLink;

      externalLink.style.display = "inline-block";

      if (productId === "bio-charcoal") {

        externalLink.textContent =
          "Lihat Website Bio Charcoal ↗";

      }
    }


    /* =========================
       STATUS AKAN HADIR
    ========================= */

    if (product.status === "Akan Hadir") {

      const statusElement =
        document.getElementById("detail-product-status");

      statusElement.classList.add("soon");


      /* Hilangkan tombol pembelian */

      const cartButton =
        document.getElementById("detail-cart-button");

      const buyButton =
        document.getElementById("detail-buy-button");

      if (cartButton) {
        cartButton.style.display = "none";
      }

      if (buyButton) {
        buyButton.style.display = "none";
      }


      /* =========================
         MINAT PRODUK
      ========================= */

      const interestSection =
        document.getElementById(
          "product-interest-section"
        );

      if (interestSection) {

        interestSection.style.display = "grid";

        const interestButton =
          document.getElementById(
            "interest-button"
          );

        const interestCount =
          document.getElementById(
            "interest-count"
          );

        const interestMessage =
          document.getElementById(
            "interest-message"
          );

        const commentForm =
          document.getElementById(
            "interest-comment-form"
          );

        const commentInput =
          document.getElementById(
            "interest-comment-input"
          );

        const commentsList =
          document.getElementById(
            "interest-comments-list"
          );


        /* Storage per produk */

        const voteKey =
          `biocycle_interest_${productId}`;

        const countKey =
          `biocycle_interest_count_${productId}`;

        const commentsKey =
          `biocycle_comments_${productId}`;


        let count =
          parseInt(
            localStorage.getItem(countKey)
          ) || 0;

        interestCount.textContent = count;


        /* Sudah pernah vote */

        const alreadyVoted =
          localStorage.getItem(voteKey) === "true";

        if (alreadyVoted) {

          interestButton.textContent =
            "✓ Kamu Menantikan Produk Ini";

          interestButton.classList.add(
            "voted"
          );

          interestButton.disabled = true;

          interestMessage.textContent =
            "Terima kasih. Minat kamu sudah tercatat.";
        }


        /* Klik tombol minat */

        interestButton.addEventListener(
          "click",
          function () {

            if (
              localStorage.getItem(voteKey) ===
              "true"
            ) {
              return;
            }

            count += 1;

            localStorage.setItem(
              voteKey,
              "true"
            );

            localStorage.setItem(
              countKey,
              count.toString()
            );

            interestCount.textContent = count;

            interestButton.textContent =
              "✓ Kamu Menantikan Produk Ini";

            interestButton.classList.add(
              "voted"
            );

            interestButton.disabled = true;

            interestMessage.textContent =
              "Terima kasih! Dukungan kamu sudah tercatat.";
          }
        );
        /* =========================
           KOMENTAR
        ========================= */
        function renderInterestComments() {
          const comments =
            JSON.parse(
              localStorage.getItem(commentsKey)
            ) || [];
          if (comments.length === 0) {
            commentsList.innerHTML = `
              <div class="interest-comment">
                <p>
                  Belum ada komentar.
                  Jadilah yang pertama menyampaikan minat.
                </p>
              </div>
            `;
            return;
          }
          commentsList.innerHTML =
            comments
              .slice()
              .reverse()
              .map(function (comment) {
                return `
                  <div class="interest-comment">
                    <p>
                      ${escapeHTML(comment.text)}
                    </p>
                    <span>
                      ${comment.date}
                    </span>
                  </div>
                `;
              })
              .join("");
        }
        commentForm.addEventListener(
          "submit",
          function (event) {
            event.preventDefault();
            const text =
              commentInput.value.trim();
            if (!text) {
              return;
            }
            const comments =
              JSON.parse(
                localStorage.getItem(commentsKey)
              ) || [];
            comments.push({
              text: text,
              date:
                new Date().toLocaleDateString(
                  "id-ID"
                )
            });
            localStorage.setItem(
              commentsKey,
              JSON.stringify(comments)
            );
            commentInput.value = "";
            renderInterestComments();
          }
        );
        renderInterestComments();
      }
    }
  }
}
function escapeHTML(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}
const impactDetailTitle =
  document.getElementById("impact-detail-title");

if (impactDetailTitle) {

  const params =
    new URLSearchParams(window.location.search);

  const impactKey =
    params.get("dampak");


  const impactData = {

    limbah: {
      title: "Pengurangan Limbah",
      icon: "♻️",
      description:
        "Kami sedang mempersiapkan informasi lebih lengkap mengenai upaya Biocycle Nusantara dalam memanfaatkan hasil samping dan limbah menjadi sumber daya yang memiliki nilai guna."
    },

    masyarakat: {
      title: "Pemberdayaan Masyarakat",
      icon: "🤝",
      description:
        "Kami sedang mempersiapkan informasi mengenai keterlibatan masyarakat, peluang ekonomi, dan pengembangan potensi lokal melalui aktivitas Biocycle Nusantara."
    },

    pangan: {
      title: "Ketahanan Pangan",
      icon: "🌾",
      description:
        "Kami sedang mempersiapkan informasi lebih lengkap mengenai kontribusi sistem pertanian dan peternakan Biocycle Nusantara dalam mendukung ketersediaan pangan."
    }

  };


  const impact =
    impactData[impactKey];


  if (impact) {

    document.title =
      `${impact.title} - Biocycle Nusantara`;

    impactDetailTitle.textContent =
      impact.title;

    document.getElementById(
      "impact-detail-icon"
    ).textContent = impact.icon;

    document.getElementById(
      "impact-detail-description"
    ).textContent = impact.description;

  }

}
const contactForm =
  document.getElementById("contact-form");

if (contactForm) {

  contactForm.addEventListener(
    "submit",
    function (event) {

      event.preventDefault();

      const status =
        document.getElementById(
          "contact-form-status"
        );

      status.textContent =
        "Terima kasih. Fitur pengiriman pesan sedang dipersiapkan. Untuk saat ini silakan hubungi kami melalui WhatsApp.";

    }
  );

}
});