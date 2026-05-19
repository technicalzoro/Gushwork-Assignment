const images = [
    "https://picsum.photos/800/500?1",
    "https://picsum.photos/800/500?2",
    "https://picsum.photos/800/500?3",
    "https://picsum.photos/800/500?4",
    "https://picsum.photos/800/500?5",
    "https://picsum.photos/800/500?6",
    "https://picsum.photos/800/500?7",
    "https://picsum.photos/800/500?8",
    "https://picsum.photos/800/500?9",
    "https://picsum.photos/800/500?10"
  ];
  
  let currentImage = 0;
  
  const mainImage = document.getElementById("mainProductImage");
  
  const leftBtn = document.querySelector(".left-arrow");
  const rightBtn = document.querySelector(".right-arrow");
  
  /* NEXT IMAGE */
  
  rightBtn.addEventListener("click", () => {
  
    currentImage++;
  
    if(currentImage >= images.length){
      currentImage = 0;
    }
  
    mainImage.src = images[currentImage];
  
  });
  
  /* PREVIOUS IMAGE */
  
  leftBtn.addEventListener("click", () => {
  
    currentImage--;
  
    if(currentImage < 0){
      currentImage = images.length - 1;
    }
  
    mainImage.src = images[currentImage];
  
  });
  
  /* THUMBNAIL CLICK */
  
  const thumbnails = document.querySelectorAll(".thumbnails img");
  
  thumbnails.forEach((thumb, index) => {
  
    thumb.addEventListener("click", () => {
  
      currentImage = index;
  
      mainImage.src = images[index];
  
    });
  
  });
  
  /* THUMBNAIL SCROLL */
  
  const thumbnailContainer = document.querySelector(".thumbnails");
  
  document.getElementById("thumbRight").addEventListener("click", () => {
  
    thumbnailContainer.scrollLeft += 200;
  
  });
  
  document.getElementById("thumbLeft").addEventListener("click", () => {
  
    thumbnailContainer.scrollLeft -= 200;
  
  });
  /* FAQ DROPDOWN */

const faqQuestions = document.querySelectorAll(".faq-question");

faqQuestions.forEach(question => {

  question.addEventListener("click", () => {

    const faqItem = question.parentElement;

    const faqAnswer = faqItem.querySelector(".faq-answer");

    const faqButton = faqItem.querySelector(".faq-toggle");

    /* CLOSE ALL */

    document.querySelectorAll(".faq-item").forEach(item => {

      if(item !== faqItem){

        item.classList.remove("active");

        item.querySelector(".faq-answer").style.maxHeight = null;

        item.querySelector(".faq-toggle").textContent = "▼";

      }

    });

    /* TOGGLE CURRENT */

    faqItem.classList.toggle("active");

    if(faqItem.classList.contains("active")){

      faqAnswer.style.maxHeight = faqAnswer.scrollHeight + "px";

      faqButton.textContent = "▲";

    } else {

      faqAnswer.style.maxHeight = null;

      faqButton.textContent = "▼";

    }

  });

});
/* INDUSTRIES CAROUSEL */

const industriesCarousel =
document.getElementById("industriesCarousel");

const industryNext =
document.getElementById("industryNext");

const industryPrev =
document.getElementById("industryPrev");

industryNext.addEventListener("click", () => {

  industriesCarousel.scrollLeft += 450;

});

industryPrev.addEventListener("click", () => {

  industriesCarousel.scrollLeft -= 450;

});
/* PROCESS DATA */

const processData = {

    raw: {
      title: "High-Grade Raw Material Selection",
  
      description:
      "Vacuum sizing tanks ensure precise outer diameter while internal pressure maintains perfect roundness and wall thickness uniformity.",
  
      points: [
        "PE100 grade material",
        "Optimal molecular weight distribution"
      ],
  
      images: [
        "https://picsum.photos/800/500?1",
        "https://picsum.photos/800/500?2",
        "https://picsum.photos/800/500?3"
      ]
    },
  
    extrusion: {
      title: "Advanced Extrusion Technology",
  
      description:
      "Precision extrusion systems ensure continuous high-quality pipe manufacturing with superior consistency.",
  
      points: [
        "Uniform wall thickness",
        "Automated temperature control"
      ],
  
      images: [
        "https://picsum.photos/800/500?4",
        "https://picsum.photos/800/500?5",
        "https://picsum.photos/800/500?6"
      ]
    },
  
    cooling: {
      title: "Efficient Cooling Systems",
  
      description:
      "Controlled cooling technology ensures dimensional stability and improved structural performance.",
  
      points: [
        "Rapid cooling chambers",
        "Enhanced durability"
      ],
  
      images: [
        "https://picsum.photos/800/500?7",
        "https://picsum.photos/800/500?8",
        "https://picsum.photos/800/500?9"
      ]
    },
  
    sizing: {
      title: "Precision Pipe Sizing",
  
      description:
      "Advanced calibration systems maintain accurate pipe dimensions and superior consistency.",
  
      points: [
        "Accurate diameter control",
        "Uniform sizing process"
      ],
  
      images: [
        "https://picsum.photos/800/500?10",
        "https://picsum.photos/800/500?11",
        "https://picsum.photos/800/500?12"
      ]
    },
  
    quality: {
      title: "Strict Quality Control",
  
      description:
      "Every pipe undergoes rigorous testing to ensure durability, strength and reliability.",
  
      points: [
        "Pressure testing",
        "Material inspection"
      ],
  
      images: [
        "https://picsum.photos/800/500?13",
        "https://picsum.photos/800/500?14",
        "https://picsum.photos/800/500?15"
      ]
    }
  
  };
  
  /* ELEMENTS */
  
  const tabs = document.querySelectorAll(".process-tab");
  
  const processTitle =
  document.getElementById("processTitle");
  
  const processDescription =
  document.getElementById("processDescription");
  
  const processList =
  document.getElementById("processList");
  
  const processImage =
  document.getElementById("processImage");
  
  const processPrev =
  document.getElementById("processPrev");
  
  const processNext =
  document.getElementById("processNext");
  
  /* STATE */
  
  let currentTab = "raw";
  
  let currentProcessImage = 0;
  
  /* UPDATE CONTENT */
  
  function updateProcessContent(){
  
    const data = processData[currentTab];
  
    processTitle.textContent = data.title;
  
    processDescription.textContent =
    data.description;
  
    processList.innerHTML = "";
  
    data.points.forEach(point => {
  
      const li = document.createElement("li");
  
      li.textContent = point;
  
      processList.appendChild(li);
  
    });
  
    processImage.style.opacity = 0;
  
    setTimeout(() => {
  
      processImage.src =
      data.images[currentProcessImage];
  
      processImage.style.opacity = 1;
  
    }, 150);
  
  }
  
  /* =========================
    TAB CLICK
    ======================= */
  
  tabs.forEach(tab => {
  
    tab.addEventListener("click", () => {
  
      tabs.forEach(btn =>
        btn.classList.remove("active")
      );
  
      tab.classList.add("active");
  
      currentTab = tab.dataset.tab;
  
      currentProcessImage = 0;
  
      updateProcessContent();
  
    });
  
  });
  
  /* NEXT IMAGE */
  
  processNext.addEventListener("click", () => {
  
    const data = processData[currentTab];
  
    currentProcessImage++;
  
    if(currentProcessImage >= data.images.length){
  
      currentProcessImage = 0;
  
    }
  
    updateProcessContent();
  
  });
  
  /* PREVIOUS IMAGE */
  
  processPrev.addEventListener("click", () => {
  
    const data = processData[currentTab];
  
    currentProcessImage--;
  
    if(currentProcessImage < 0){
  
      currentProcessImage =
      data.images.length - 1;
  
    }
  
    updateProcessContent();
  
  });
  
  /* INITIAL LOAD */
  
  updateProcessContent();

  /* =========================
    QUOTE POPUP
    ======================= */
  
document.addEventListener("DOMContentLoaded", () => {

  const quotePopup =
  document.getElementById("quotePopup");

  const openQuoteBtn =
  document.querySelector(".open-quote-popup");

  const closeQuoteBtn =
  document.querySelector(".close-quote-popup");

  /* SAFETY CHECK */

  if(
    !quotePopup ||
    !openQuoteBtn ||
    !closeQuoteBtn
  ){
    return;
  }

  /* OPEN */

  openQuoteBtn.addEventListener("click", () => {

    quotePopup.classList.add("active");

  });

  /* CLOSE */

  closeQuoteBtn.addEventListener("click", () => {

    quotePopup.classList.remove("active");

  });

  /* OUTSIDE CLICK */

  quotePopup.addEventListener("click", (e) => {

    if(
      e.target.classList.contains("quote-overlay")
    ){

      quotePopup.classList.remove("active");

    }

  });

});