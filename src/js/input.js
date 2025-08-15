const menuBtn = document.getElementById("mobile-menu-btn");
const mobileMenu = document.getElementById("mobile-menu");
const imagesCollection = document.querySelectorAll(".imagesCollection a img");
const choosenImage = document.getElementById("choosenImage");

menuBtn.addEventListener("click", function () {
  mobileMenu.classList.toggle("hidden");
});

for (let i = 0; i < imagesCollection.length; i++) {
  imagesCollection[i].addEventListener("click", function (e) {
    const imgSrc = e.target.getAttribute("src");
    choosenImage.setAttribute("src", imgSrc);
    imagesCollection.forEach((img, index) => {
      if (img === e.target) {
        img.classList.remove("opacity-45");
      } else {
        img.classList.add("opacity-45");
      }
    });
  });
}
