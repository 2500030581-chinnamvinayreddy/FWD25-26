const wrapper = document.querySelector(".cards-wrapper");
const leftBtn = document.querySelector(".left-btn");
const rightBtn = document.querySelector(".right-btn");

rightBtn.addEventListener("click", () => {
    wrapper.scrollBy({ left: 600, behavior: "smooth" });
});

leftBtn.addEventListener("click", () => {
    wrapper.scrollBy({ left: -600, behavior: "smooth" });
});

