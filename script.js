// ================================
// 1. تحقق من صحة الايميل مع رسالة تحت الحقل
const emailInput = document.getElementById("email");

// إنشاء عنصر للرسالة
const emailError = document.createElement("p");
emailError.style.color = "red";
emailError.style.fontSize = "14px";
emailError.style.marginTop = "5px";
emailError.style.display = "none"; // مخفي في البداية
emailInput.parentNode.insertBefore(emailError, emailInput.nextSibling);

document.querySelector("form").addEventListener("submit", function(e) {
  const emailValue = emailInput.value.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(emailValue)) {
    e.preventDefault();
    emailError.textContent = "Please enter a valid email address.";
    emailError.style.display = "block";
    emailInput.focus();
  } else {
    emailError.style.display = "none";
  }
});

// ================================
// 2. جاليري الصور - لايت بوكس مع أسهم وعلامة ×
const galleryImages = document.querySelectorAll(".img-gallery img");
let currentGalleryIndex = 0;

const lightboxOverlay = document.createElement("div");
lightboxOverlay.style.position = "fixed";
lightboxOverlay.style.top = 0;
lightboxOverlay.style.left = 0;
lightboxOverlay.style.width = "100%";
lightboxOverlay.style.height = "100%";
lightboxOverlay.style.backgroundColor = "rgba(0,0,0,0.85)";
lightboxOverlay.style.display = "flex";
lightboxOverlay.style.justifyContent = "center";
lightboxOverlay.style.alignItems = "center";
lightboxOverlay.style.visibility = "hidden";
lightboxOverlay.style.opacity = 0;
lightboxOverlay.style.transition = "opacity 0.3s ease";
lightboxOverlay.style.zIndex = 9999;

const lightboxImage = document.createElement("img");
lightboxImage.style.maxWidth = "80%";
lightboxImage.style.maxHeight = "80%";
lightboxImage.style.borderRadius = "8px";
lightboxImage.style.boxShadow = "0 0 20px rgba(255,255,255,0.5)";
lightboxOverlay.appendChild(lightboxImage);

// زر إغلاق ×
const closeBtn = document.createElement("span");
closeBtn.innerHTML = "&times;";
closeBtn.style.position = "absolute";
closeBtn.style.top = "20px";
closeBtn.style.right = "30px";
closeBtn.style.fontSize = "40px";
closeBtn.style.color = "#fff";
closeBtn.style.cursor = "pointer";
closeBtn.style.userSelect = "none";
lightboxOverlay.appendChild(closeBtn);

// سهم يسار
const prevBtn = document.createElement("span");
prevBtn.innerHTML = "&#10094;";
prevBtn.style.position = "absolute";
prevBtn.style.top = "50%";
prevBtn.style.left = "20px";
prevBtn.style.fontSize = "50px";
prevBtn.style.color = "#fff";
prevBtn.style.cursor = "pointer";
prevBtn.style.userSelect = "none";
prevBtn.style.transform = "translateY(-50%)";
lightboxOverlay.appendChild(prevBtn);

// سهم يمين
const nextBtn = document.createElement("span");
nextBtn.innerHTML = "&#10095;";
nextBtn.style.position = "absolute";
nextBtn.style.top = "50%";
nextBtn.style.right = "20px";
nextBtn.style.fontSize = "50px";
nextBtn.style.color = "#fff";
nextBtn.style.cursor = "pointer";
nextBtn.style.userSelect = "none";
nextBtn.style.transform = "translateY(-50%)";
lightboxOverlay.appendChild(nextBtn);

document.body.appendChild(lightboxOverlay);

function openLightbox(index) {
  currentGalleryIndex = index;
  lightboxImage.src = galleryImages[currentGalleryIndex].src;
  lightboxOverlay.style.visibility = "visible";
  lightboxOverlay.style.opacity = 1;
}

galleryImages.forEach((img, index) => {
  img.style.cursor = "pointer";
  img.addEventListener("click", () => {
    openLightbox(index);
  });
});

closeBtn.addEventListener("click", () => {
  lightboxOverlay.style.opacity = 0;
  setTimeout(() => {
    lightboxOverlay.style.visibility = "hidden";
    lightboxImage.src = "";
  }, 300);
});

prevBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  currentGalleryIndex--;
  if (currentGalleryIndex < 0) currentGalleryIndex = galleryImages.length - 1;
  lightboxImage.src = galleryImages[currentGalleryIndex].src;
});

nextBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  currentGalleryIndex++;
  if (currentGalleryIndex >= galleryImages.length) currentGalleryIndex = 0;
  lightboxImage.src = galleryImages[currentGalleryIndex].src;
});

lightboxOverlay.addEventListener("click", (e) => {
  if (e.target === lightboxOverlay) {
    lightboxOverlay.style.opacity = 0;
    setTimeout(() => {
      lightboxOverlay.style.visibility = "hidden";
      lightboxImage.src = "";
    }, 300);
  }
});

// ================================
// 3. سلايدر العروض - مع تأثير flip عند hover
const offersItems = document.querySelector(".offers-items");
const offerPrevBtn = document.querySelector(".offer-prev");
const offerNextBtn = document.querySelector(".offer-next");

let currentIndex = 0;
const totalOffers = offersItems.children.length;

function updateSlider() {
  offersItems.style.transform = `translateX(-${currentIndex * 100}%)`;
}

// الأسهم
offerPrevBtn.addEventListener("click", () => {
  currentIndex--;
  if (currentIndex < 0) currentIndex = totalOffers - 1;
  updateSlider();
});

offerNextBtn.addEventListener("click", () => {
  currentIndex++;
  if (currentIndex >= totalOffers) currentIndex = 0;
  updateSlider();
});

const offerCards = document.querySelectorAll(".offer-card");
offerCards.forEach(card => {
  card.style.transition = "transform 0.6s";
  card.addEventListener("mouseenter", () => {
    card.style.transform = "rotateY(10deg) scale(1.05)";
  });
  card.addEventListener("mouseleave", () => {
    card.style.transform = "rotateY(0deg) scale(1)";
  });
});







const menuItems = [
    {
        name: "LASAL CHEESE",
        price: 18.00,
        image: "food1.png",
        description:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Officiis, iusto!"
    },
    {
      name: "JUMBO CRAB SHRIMP",
        price: 24.00,
        image: "food2.png",
        desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Officiis, iusto!"
    },
    {
        name: "KOKTAIL JUICE",
        price: 12.00,
        image: "food3.png",
        desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Officiis, iusto!"
    },
    {
        name: "CAPO STEAK",
        price: 60.00,
        image: "food4.png",
        desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Officiis, iusto!"
    },
    {
        name: "ORGANIC FRUIT SALAD",
        price: 8.00,
        image: "food5.png",
        desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Officiis, iusto!"
    },
    {
        name: "CHEESE PIZZA",
        price: 18.00,
        image: "food6.png",
        desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Officiis, iusto!"
    },
    {
        name: "KOFTA MEAT",
        price: 40.00,
        image: "food7.jpeg",
        desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Officiis, iusto!"
    },
    {
        name: "SPANISH PIES",
        price: 14.00,
        image: "food8.jpeg",
        desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Officiis, iusto!"
    },
    {
        name: "CHEESE TOAST",
        price: 6.00,
        image: "food9.jpeg",
        desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Officiis, iusto!"
    },
    {
        name: "FRUIT SALAD",
        price: 14.00,
        image: "food10.jpeg",
        desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Officiis, iusto!"
    },
    {
        name: "CHICKEN SHAWARMA",
        price: 20.00,
        image: "food11.jpeg",
        desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Officiis, iusto!"
    },
    {
        name: "MEGA CHEESE PIZZA",
        price: 30.00,
        image: "food12.jpeg",
        desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Officiis, iusto!"
    }
];


    
  