let body = document.querySelector("body");

let toggleSettings = document.querySelector(".toggle-settings");
let settingsIcon = document.querySelector(".toggle-settings i");
let settingBox = document.querySelector(".settings-box");

toggleSettings.addEventListener("click", () => {
  settingBox.classList.toggle("active-settings-box");
  settingsIcon.classList.toggle("fa-spin");
  toggleSettings.setAttribute("aria-expanded", settingBox.classList.contains("active-settings-box"));
});

let colorsList = document.querySelectorAll(".colors-list li");

let appalledColor = localStorage.getItem("selectedColor");

if (appalledColor) {
  document.documentElement.style.setProperty("--main-color", appalledColor);
}
colorsList.forEach((color) => {
  color.classList.toggle("active-color", color.dataset.color.toLowerCase() === (appalledColor || "#ff9800").toLowerCase());
});

colorsList.forEach((color) => {
  color.onclick = function (e) {
    let colorValue = e.target.dataset.color;
    e.target.parentElement
      .querySelectorAll(".colors-list .active-color")
      .forEach((activeColor) => {
        activeColor.classList.remove("active-color");
      });
    localStorage.setItem("selectedColor", colorValue);

    let appalledColor = localStorage.getItem("selectedColor");

    document.documentElement.style.setProperty("--main-color", appalledColor);

    e.target.classList.add("active-color");
  };
});

let heroSection = document.querySelector(".hero");
let backgroundInterval;
let backgroundOption = true;
let backgroundItem = localStorage.getItem("backGround_option");
let btnRandomImages = document.querySelectorAll(".random-backgrounds span");
let images = [
  "images/back1.jpg",
  "images/back2.jpg",
  "images/back3.jpg",
  "images/back4.jpg",
  "images/back5.jpg",
];

if (backgroundItem !== null) {
  btnRandomImages.forEach((e) => {
    e.classList.remove("active");
  });
  if (backgroundItem === "true") {
    document.querySelector(".yes").classList.add("active");
  } else {
    document.querySelector(".no").classList.add("active");
  }

  if (backgroundItem === "true") {
    backgroundOption = true;
  } else {
    backgroundOption = false;
  }
}

let randomImageInterval = function () {
  clearInterval(backgroundInterval);
  if (backgroundOption) {
    backgroundInterval = setInterval(() => {
      let randomIndex = Math.floor(Math.random() * images.length);
      heroSection.style.backgroundImage = `url("${images[randomIndex]}")`;
    }, 5000);
  }
};

randomImageInterval();

btnRandomImages.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    let randomValue = e.target.dataset.background;

    btnRandomImages.forEach((activeBtn) => {
      activeBtn.classList.remove("active");
    });

    localStorage.setItem("imagesIsRandom", randomValue);

    if (randomValue === "yes") {
      backgroundOption = true;
      randomImageInterval();
      localStorage.setItem("backGround_option", backgroundOption);
    } else {
      backgroundOption = false;
      clearInterval(backgroundInterval);
      localStorage.setItem("backGround_option", false);
    }

    e.target.classList.add("active");
  });
});


let typed = new Typed(".nikname", {
  strings: ["I'm front-end-developer", "Omar Hamada"],
  typeSpeed: 50,
  backSpeed: 80,
  loop: true,
  showCursor: true,
  fadeOut: false,
});

// Gallery Section
let allImages = document.querySelectorAll(".our-gallery .imgs div img");

allImages.forEach((img) => {
  img.addEventListener("click", (e) => {
    let imgSrc = e.target.src;

    let parentDiv = document.createElement("div");
    parentDiv.classList = "parent-image-popup";
    let content = document.createElement("div");
    content.classList = "content";
    let close = document.createElement("span");
    close.classList = "close";
    let childImage = document.createElement("img");
    childImage.classList = "child-img";

    let overlay = document.createElement("div");
    overlay.classList = "popup-overlay";

    close.textContent = "X";
    childImage.src = imgSrc;

    close.addEventListener("click", () => {
      parentDiv.remove();
      overlay.remove();
      document.removeEventListener("keydown", closeOnEscape);
    });

    const closeOnEscape = (event) => {
      if (event.key === "Escape") close.click();
    };
    overlay.addEventListener("click", () => close.click());
    document.addEventListener("keydown", closeOnEscape);

    content.append(close, childImage);
    parentDiv.append(content);
    body.append(parentDiv, overlay);
  });
});


let btn = document.querySelector(".btn-top");
let allProgressSkills = document.querySelectorAll(".skills .skills_box .skill_progress span");



window.onscroll = function () {

  // scroll to top
  if (scrollY >= 1177) {
    btn.style.display = "block";
  } else {
    btn.style.display = "none";
  }


  // skills progress
  const skillsSection = document.querySelector(".skills");
  if (skillsSection && skillsSection.getBoundingClientRect().top < window.innerHeight * 0.85) {

  allProgressSkills.forEach(prog => {
    prog.style.width = prog.dataset.progress
  })
}


};

btn.onclick = function () {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
};




let bulletsOption = document.querySelectorAll(
  ".option-box .bullets-option span ",
);
let bullets = document.querySelector(".nav-bullets");

let showOrHideBullets = localStorage.getItem("dataDisplay");


if (showOrHideBullets == "hide") {
      bullets.style.display = "none";
      document.querySelector(".option-box .bullets-option .no").classList.add("active")
           document.querySelector(".option-box .bullets-option .yes").classList.remove("active")
    } else {
      bullets.style.display = "block";
       document.querySelector(".option-box .bullets-option .yes").classList.add("active")
    }
  

bulletsOption.forEach((spa) => {
  spa.onclick = function (e) {
    e.target.parentElement
      .querySelectorAll(".option-box .bullets-option .active")
      .forEach((activeBullet) => {
        activeBullet.classList.remove("active");
      });
    e.target.classList.add("active");
    let dataDisplay = e.target.dataset.display;
    localStorage.setItem("dataDisplay", dataDisplay);
     
    if ( dataDisplay == "hide") {
      bullets.style.display = "none";
    } else {
      bullets.style.display = "block";
    }
  };
});


let allBullets = document.querySelectorAll(".nav-bullets .bullet");

allBullets.forEach((bul) =>{
  bul.onclick = function(){
    document.querySelector(bul.dataset.section).scrollIntoView({
        behavior: "smooth",
      });
  }
})




let resetButton = document.querySelector(".reset-settings")

resetButton.onclick = function(){
  localStorage.clear()
  location.reload()
}


