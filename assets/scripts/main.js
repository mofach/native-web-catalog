document.addEventListener("DOMContentLoaded", () => {
  const trigger = document.getElementById("solutions-trigger");
  const sidebar = document.getElementById("solutions-sidebar");
  const closeBtn = document.querySelector(".Close");

  if (trigger && sidebar) {
    // Buka Sidebar
    trigger.addEventListener("click", (e) => {
      e.preventDefault();
      sidebar.style.display = "block";
    });

    // Tutup Sidebar
    if (closeBtn) {
      closeBtn.addEventListener("click", () => {
        sidebar.style.display = "none";
      });
    }
  }
});
const megaMenus = document.querySelectorAll(".has-megamenu");

megaMenus.forEach((menu) => {
  const megaContent = menu.querySelector(".header-show");
  let timer;

  if (!megaContent) return;

  menu.addEventListener("mouseenter", () => {
    clearTimeout(timer);
    megaContent.classList.add("is-active");
  });

  menu.addEventListener("mouseleave", () => {
    // Memberikan delay 300ms sebelum menu benar-benar hilang
    timer = setTimeout(() => {
      megaContent.classList.remove("is-active");
    }, 300);
  });
});
