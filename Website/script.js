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

});