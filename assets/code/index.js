const roomDetails = {
    sora: {
        category: "KOST PUTRI · BANDUNG",
        title: "Sora House",
        location: "Bandung, dekat Universitas",
        description: "Ruang yang terang dan terasa tenang, cocok untuk beristirahat setelah hari yang panjang. Lokasinya dekat dengan area kampus dan kebutuhan sehari-hari.",
        price: "Rp1.250.000 / bulan",
        image: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1000&q=85",
        amenities: ["AC", "Kamar mandi dalam", "Wi-Fi", "Kasur & lemari"]
    },
    hinoki: {
        category: "KOST PUTRA · YOGYAKARTA",
        title: "Hinoki Room",
        location: "Yogyakarta, dekat pusat kota",
        description: "Pilihan sederhana dengan harga bersahabat. Kamar tertata rapi dan dekat dengan berbagai kebutuhan harian serta akses transportasi.",
        price: "Rp850.000 / bulan",
        image: "https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?auto=format&fit=crop&w=1000&q=85",
        amenities: ["AC", "Kamar mandi luar", "Wi-Fi", "Kasur & lemari"]
    },
    akari: {
        category: "KOST CAMPUR · JAKARTA",
        title: "Akari Living",
        location: "Jakarta Selatan, dekat MRT",
        description: "Hunian lapang dengan dapur mini dan ruang yang nyaman untuk beristirahat. Pilihan praktis bagi kamu yang ingin dekat dengan pusat aktivitas kota.",
        price: "Rp1.600.000 / bulan",
        image: "https://images.unsplash.com/photo-1617104678098-de229db51175?auto=format&fit=crop&w=1000&q=85",
        amenities: ["AC", "Kamar mandi dalam", "Dapur mini", "Wi-Fi"]
    }
};

const filterButtons = document.querySelectorAll(".filter-button");
const roomCards = document.querySelectorAll(".room-card");
const emptyState = document.querySelector(".empty-state");
const resultsLabel = document.querySelector("#results-label");
const searchForm = document.querySelector("#room-search-form");
const searchInput = document.querySelector("#room-search-input");
let activeCategory = "semua";
let searchTerm = "";

function updateRooms() {
    let visibleCount = 0;

    roomCards.forEach((card) => {
        const categoryMatches = activeCategory === "semua" || card.dataset.category === activeCategory;
        const searchMatches = card.textContent.toLocaleLowerCase("id").includes(searchTerm);
        const isVisible = categoryMatches && searchMatches;

        card.hidden = !isVisible;
        if (isVisible) visibleCount += 1;
    });

    emptyState.hidden = visibleCount > 0;
    resultsLabel.textContent = `Menampilkan ${visibleCount} ruang pilihan`;
}

filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
        activeCategory = button.dataset.filter;

        filterButtons.forEach((item) => {
            const isActive = item === button;
            item.classList.toggle("active", isActive);
            item.setAttribute("aria-pressed", String(isActive));
        });

        updateRooms();
    });
});

searchInput.addEventListener("input", () => {
    searchTerm = searchInput.value.trim().toLocaleLowerCase("id");
    updateRooms();
});

searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    searchTerm = searchInput.value.trim().toLocaleLowerCase("id");
    updateRooms();
    document.querySelector("#koleksi").scrollIntoView({ behavior: "smooth", block: "start" });
});

document.querySelectorAll(".favorite-button").forEach((button) => {
    button.addEventListener("click", () => {
        const isSaved = button.getAttribute("aria-pressed") !== "true";
        const roomName = button.closest(".room-card").querySelector("h3").textContent.trim();

        button.setAttribute("aria-pressed", String(isSaved));
        button.setAttribute("aria-label", `${isSaved ? "Hapus dari" : "Simpan ke"} favorit: ${roomName}`);
    });
});

const roomDialog = document.querySelector(".room-dialog");
const dialogImage = roomDialog.querySelector(".dialog-image");
const dialogTitle = roomDialog.querySelector("#dialog-title");
const dialogCategory = roomDialog.querySelector(".dialog-category");
const dialogLocation = roomDialog.querySelector(".dialog-location");
const dialogDescription = roomDialog.querySelector(".dialog-description");
const dialogPrice = roomDialog.querySelector(".dialog-price");
const dialogAmenities = roomDialog.querySelector(".dialog-amenities");

document.querySelectorAll(".room-detail-button").forEach((button) => {
    button.addEventListener("click", () => {
        const room = roomDetails[button.dataset.room];
        if (!room) return;

        dialogImage.src = room.image;
        dialogImage.alt = `Interior ${room.title}`;
        dialogTitle.textContent = room.title;
        dialogCategory.textContent = room.category;
        dialogLocation.textContent = room.location;
        dialogDescription.textContent = room.description;
        dialogPrice.textContent = room.price;
        dialogAmenities.replaceChildren(...room.amenities.map((amenity) => {
            const item = document.createElement("span");
            item.textContent = amenity;
            return item;
        }));

        roomDialog.showModal();
        document.body.classList.add("dialog-open");
    });
});

function closeRoomDialog() {
    roomDialog.close();
    document.body.classList.remove("dialog-open");
}

roomDialog.querySelector(".dialog-close").addEventListener("click", closeRoomDialog);
roomDialog.querySelector(".dialog-contact").addEventListener("click", closeRoomDialog);
roomDialog.addEventListener("click", (event) => {
    if (event.target === roomDialog) closeRoomDialog();
});
roomDialog.addEventListener("close", () => document.body.classList.remove("dialog-open"));

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") !== "true";
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Tutup menu" : "Buka menu");
    navLinks.classList.toggle("is-open", isOpen);
});

navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Buka menu");
        navLinks.classList.remove("is-open");
    });
});

document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => {
        document.querySelectorAll(".nav-link").forEach((item) => item.classList.remove("active"));
        link.classList.add("active");
    });
});

if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const revealElements = document.querySelectorAll(".philosophy-visual, .philosophy-copy, .room-card, .testimonial-copy, .contact-copy");
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.14 });

    revealElements.forEach((element) => {
        element.classList.add("js-reveal");
        revealObserver.observe(element);
    });
}
