document.querySelectorAll("[data-include]").forEach(async (el) => {
    const res = await fetch(el.dataset.include);
    el.innerHTML = await res.text();

    // Tô mục menu đang chọn theo tên file trang hiện tại
    const page = location.pathname.split("/").pop() || "index.html";
    el.querySelectorAll(".nav-link").forEach((a) => {
        const active = a.getAttribute("href") === page;
        a.classList.toggle("active", active);
        if (active) a.setAttribute("aria-current", "page");
    });
});
