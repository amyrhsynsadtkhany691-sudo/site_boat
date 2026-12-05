const setText = (parent, selector, text) => {
  const el = parent.querySelector(selector);
  if (el) el.textContent = text;
};


// باز و بسته کردن هدر

const header = document.getElementById("toggle_header");

document.getElementById("btn_close_header").addEventListener("click", () => {
  header.classList.remove("is-open");
});

document.getElementById("btn_open_header").addEventListener("click", () => {
  header.classList.add("is-open");
});



// پنل جستجو


const searchForm = document.querySelector(".search");

const setSearchopen = (open) => {
  searchForm.classList.toggle("is-open", open);

  // در موبایل وقتی پنل بازه اسکرول صفحه قفل می‌شود
  const isMobile = innerWidth < 760;
  document.body.style.overflow = open && isMobile ? "hidden" : "";
};

document.querySelector(".search__open").addEventListener("click", () => {
  setSearchopen(true);
});

document.querySelector(".search__filter").addEventListener("click", () => {
  setSearchopen(!searchForm.classList.contains("is-open"));
});

document.querySelector(".sheet__close")?.addEventListener("click", () => {
  setSearchopen(false);
});



// placeholder responsive


const mobileQuery = matchMedia("(max-width: 759px)");

const updatePlaceholder = () => {
  const input = document.querySelector(".field--search input");
  input.placeholder = mobileQuery.matches ? "Search For Boats" : "All Boats";
};

mobileQuery.addEventListener("change", updatePlaceholder);
updatePlaceholder();


// ****

document.querySelectorAll(".toggle, .seg").forEach((group) => {
  group.addEventListener("click", (e) => {
    const button = e.target.closest("button");

    const wasActive = button.classList.contains("is-on");

    group.querySelectorAll("button").forEach((btn) => {
      btn.classList.remove("is-on");
    });

    const canTurnOff = group.classList.contains("seg");
    if (!(wasActive && canTurnOff)) {
      button.classList.add("is-on");
    }
  });
});


// show input ranges

const popups = document.querySelectorAll(".rf, .cat");

const setPopupOpen = (popup, open) => {
  popup.classList.toggle("is-open", open);
  popup.querySelector("button[aria-expanded]").setAttribute("aria-expanded", open);
};

const closeAll = (except) => {
  popups.forEach((popup) => {
    if (popup !== except) setPopupOpen(popup, false);
  });
};

popups.forEach((popup) => {
  const trigger = popup.querySelector(".rf__trigger, .cat__trigger");

  trigger?.addEventListener("click", (e) => {
    e.stopPropagation();
    closeAll(popup);
    setPopupOpen(popup, !popup.classList.contains("is-open"));
  });
});


document.addEventListener("click", (e) => {
  if (!e.target.closest(".rf, .cat")) closeAll();
});




// sliders search

const formatters = {
  year: (v) => v,
  length: (v) => `${v} ft`,
  price: (v) => "$" + Number(v).toLocaleString("en-US"),
};

document.querySelectorAll(".rf").forEach((rf) => {
  const lo = rf.querySelector(".lo");
  const hi = rf.querySelector(".hi");
  if (!lo || !hi) return;

  const min = Number(rf.dataset.min);
  const max = Number(rf.dataset.max);
  const format = formatters[rf.dataset.kind] || ((v) => v);

  const render = () => {
    const a = Number(lo.value);
    const b = Number(hi.value);

    const summary = a === min && b === max ? "All" : `${format(a)} – ${format(b)}`;

    setText(rf, ".rf__val", summary);
    setText(rf, ".rf__mval", summary);
    setText(rf, ".e-lo", a === min ? "Min" : format(a));
    setText(rf, ".e-hi", b === max ? "Max" : format(b));
  };
// برای اینکه بیشتر از عدد اینپوت دیگری نشود
  lo.addEventListener("input", () => {
    if (Number(lo.value) > Number(hi.value)) lo.value = hi.value;
    render();
  });

  hi.addEventListener("input", () => {
    if (Number(hi.value) < Number(lo.value)) hi.value = lo.value;
    render();
  });
});


// لیست دسته‌بندی

document.querySelectorAll(".cat").forEach((category) => {
  category.querySelector("ul").addEventListener("click", (e) => {
    const button = e.target.closest("button");

    category.querySelectorAll("button").forEach((btn) => {
      btn.classList.remove("is-on");
    });
    button.classList.add("is-on");

    setText(category, ".cat__val", button.textContent);
    closeAll();
  });
});


// slider comment

const track = document.querySelector(".reviews__track");
const gap_x = 15;

const scrollReviews = (direction) => {
  const review = track.querySelector(".review");

  track.scrollBy({
    left: direction * (review.offsetWidth + gap_x),
    behavior: "smooth",
  });
};

if (track) {
  document.querySelector("#Next").addEventListener("click", () => scrollReviews(1));
  document.querySelector("#Previous").addEventListener("click", () => scrollReviews(-1));
}