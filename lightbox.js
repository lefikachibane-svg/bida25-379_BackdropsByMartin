(function () {
  var lightbox = document.createElement("div");
  lightbox.id = "image-lightbox";
  lightbox.className = "lightbox";
  lightbox.setAttribute("aria-hidden", "true");

  var backdrop = document.createElement("button");
  backdrop.type = "button";
  backdrop.className = "lightbox-backdrop";
  backdrop.setAttribute("aria-label", "Close image");

  var closeBtn = document.createElement("button");
  closeBtn.type = "button";
  closeBtn.className = "lightbox-close";
  closeBtn.setAttribute("aria-label", "Close image");
  closeBtn.innerHTML = "&times;";

  var img = document.createElement("img");
  img.className = "lightbox-img";
  img.alt = "";

  lightbox.appendChild(backdrop);
  lightbox.appendChild(closeBtn);
  lightbox.appendChild(img);
  document.body.appendChild(lightbox);

  function openLightbox(source, altText) {
    img.src = source;
    img.alt = altText || "";
    lightbox.classList.add("lightbox--open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lightbox.classList.remove("lightbox--open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    img.removeAttribute("src");
  }

  function bindTriggers(selector) {
    document.querySelectorAll(selector).forEach(function (trigger) {
      trigger.style.cursor = "pointer";
      trigger.setAttribute("title", "Click to view full size");

      trigger.addEventListener("click", function () {
        var source = trigger.getAttribute("src") || trigger.dataset.fullSrc;
        if (source) {
          openLightbox(source, trigger.getAttribute("alt"));
        }
      });

      trigger.addEventListener("keydown", function (event) {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          trigger.click();
        }
      });

      if (trigger.tagName === "IMG") {
        trigger.setAttribute("tabindex", "0");
        trigger.setAttribute("role", "button");
      }
    });
  }

  backdrop.addEventListener("click", closeLightbox);
  closeBtn.addEventListener("click", closeLightbox);

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && lightbox.classList.contains("lightbox--open")) {
      closeLightbox();
    }
  });

  bindTriggers(".service-image img");
  bindTriggers("img[data-lightbox]");
})();
