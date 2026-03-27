function toggleContent() {
    const content = document.getElementById("content");
    const btn = document.getElementById("toggleBtn");

    if (content.classList.contains("hidden")) {
        content.classList.remove("hidden");
        btn.innerHTML = 'RÉDUIRE <i class="bi bi-arrow-up-square"></i>';
    } else {
        content.classList.add("hidden");
        btn.innerHTML = 'VOIR TOUS LES SERVICES <i class="bi bi-arrow-down-square"></i>';
    }
}