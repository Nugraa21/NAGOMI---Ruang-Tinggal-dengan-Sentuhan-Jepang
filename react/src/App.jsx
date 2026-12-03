import { useEffect, useMemo, useState } from "react";
import rooms, { filters } from "./data/rooms.js";

function App() {
    const [search, setSearch] = useState("");
    const [activeFilter, setActiveFilter] = useState("semua");
    const [favorites, setFavorites] = useState(() => new Set());
    const [selectedRoom, setSelectedRoom] = useState(null);

    const visibleRooms = useMemo(() => {
        const query = search.trim().toLocaleLowerCase("id");

        return rooms.filter((room) => {
            const matchesFilter = activeFilter === "semua" || room.type === activeFilter;
            const searchableText = [
                room.label,
                room.title,
                room.location,
                ...room.amenities
            ].join(" ").toLocaleLowerCase("id");

            return matchesFilter && searchableText.includes(query);
        });
    }, [activeFilter, search]);

    useEffect(() => {
        if (!selectedRoom) return undefined;

        const previousOverflow = document.body.style.overflow;
        const handleKeyDown = (event) => {
            if (event.key === "Escape") setSelectedRoom(null);
        };

        document.body.style.overflow = "hidden";
        window.addEventListener("keydown", handleKeyDown);

        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [selectedRoom]);

    function toggleFavorite(roomId) {
        setFavorites((currentFavorites) => {
            const nextFavorites = new Set(currentFavorites);
            if (nextFavorites.has(roomId)) nextFavorites.delete(roomId);
            else nextFavorites.add(roomId);
            return nextFavorites;
        });
    }

    return (
        <div className="react-app">
            <header className="react-header">
                <div className="page-container header-content">
                    <a className="react-brand" href="#beranda" aria-label="NAGOMI, ke beranda">
                        <span className="brand-seal" aria-hidden="true">和</span>
                        <span className="brand-copy">NAGOMI<small lang="ja">暮らしに、和みを。</small></span>
                    </a>
                    <nav className="react-nav" aria-label="Navigasi utama">
                        <a href="#beranda">Beranda</a>
                        <a href="#tentang">Tentang</a>
                        <a href="#koleksi">Pilihan ruang</a>
                    </nav>
                    <a className="header-cta" href="#koleksi">Jelajahi ruang <span aria-hidden="true">↗</span></a>
                </div>
            </header>

            <main>
                <section className="react-hero" id="beranda">
                    <div className="page-container hero-layout">
                        <div className="hero-copy">
                            <p className="react-eyebrow">A CALMER WAY TO LIVE</p>
                            <p className="hero-japanese" lang="ja">暮らしに、余白を。</p>
                            <h1>Ruang untuk pulang.<br /><span>Ruang untuk tumbuh.</span></h1>
                            <p className="hero-description">
                                Temukan hunian yang menenangkan di tengah kesibukan. Ruang sederhana untuk hari-hari yang lebih berarti.
                            </p>
                            <a className="primary-button" href="#koleksi">Temukan ruang <span aria-hidden="true">↗</span></a>
                            <p className="welcome-note"><span lang="ja">おかえりなさい</span> — Selamat pulang.</p>
                        </div>
                        <div className="hero-image-wrap">
                            <img
                                className="hero-image"
                                src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1400&q=85"
                                alt="Ruang tinggal bernuansa hangat dan terang"
                            />
                            <div className="hero-image-caption"><span lang="ja">和</span> Ruang yang terasa seperti rumah</div>
                        </div>
                    </div>
                </section>

                <section className="intro-strip" id="tentang">
                    <div className="page-container intro-content">
                        <span className="intro-mark" lang="ja" aria-hidden="true">心</span>
                        <div><strong>Tempat tinggal, dengan lebih tenang.</strong><p>Inspirasi Jepang untuk ruang sederhana dan keseharian yang nyaman.</p></div>
                        <span className="intro-note" lang="ja">心地よい毎日を。</span>
                    </div>
                </section>

                <section className="room-section" id="koleksi">
                    <div className="page-container">
                        <div className="section-heading">
                            <div>
                                <p className="react-eyebrow">THE NAGOMI COLLECTION</p>
                                <p className="section-japanese" lang="ja">あなたに合う場所を。</p>
                                <h2>Temukan ruang<br /><span>yang terasa milikmu.</span></h2>
                            </div>
                            <p className="section-intro">Lihat pilihan hunian contoh dan gunakan pencarian untuk menemukan ruang yang sesuai.</p>
                        </div>

                        <label className="search-field">
                            <span className="search-icon" aria-hidden="true">⌕</span>
                            <input
                                type="search"
                                value={search}
                                onChange={(event) => setSearch(event.target.value)}
                                placeholder="Cari nama ruang, lokasi, atau fasilitas..."
                                aria-label="Cari kamar"
                            />
                        </label>

                        <div className="filter-row" role="group" aria-label="Filter tipe hunian">
                            {filters.map((filter) => (
                                <button
                                    className={`filter-chip${activeFilter === filter.value ? " is-active" : ""}`}
                                    key={filter.value}
                                    type="button"
                                    aria-pressed={activeFilter === filter.value}
                                    onClick={() => setActiveFilter(filter.value)}
                                >
                                    {filter.label}
                                </button>
                            ))}
                            <span className="result-count" aria-live="polite">
                                {visibleRooms.length} ruang pilihan
                            </span>
                        </div>

                        {visibleRooms.length > 0 ? (
                            <div className="room-grid">
                                {visibleRooms.map((room) => {
                                    const isFavorite = favorites.has(room.id);

                                    return (
                                        <article className="room-card" key={room.id}>
                                            <div className="room-photo-wrap">
                                                <img className="room-photo" src={room.image} alt={room.alt} loading="lazy" />
                                                <button
                                                    className={`favorite-button${isFavorite ? " is-favorite" : ""}`}
                                                    type="button"
                                                    aria-label={`${isFavorite ? "Hapus" : "Simpan"} ${room.title} ${isFavorite ? "dari" : "ke"} favorit`}
                                                    aria-pressed={isFavorite}
                                                    onClick={() => toggleFavorite(room.id)}
                                                >
                                                    <svg viewBox="0 0 24 24" aria-hidden="true">
                                                        <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
                                                    </svg>
                                                </button>
                                            </div>
                                            <div className="room-card-content">
                                                <div className="room-meta"><span>{room.label}</span><span>{room.rating} / 5</span></div>
                                                <h3>{room.title} <span lang="ja">{room.kanji}</span></h3>
                                                <p className="room-location">{room.location}</p>
                                                <div className="amenity-list">
                                                    {room.amenities.map((amenity) => <span key={amenity}>{amenity}</span>)}
                                                </div>
                                                <div className="room-card-footer">
                                                    <p><strong>{room.price}</strong><span> / bulan</span></p>
                                                    <button className="details-button" type="button" onClick={() => setSelectedRoom(room)}>
                                                        Lihat detail <span aria-hidden="true">↗</span>
                                                    </button>
                                                </div>
                                            </div>
                                        </article>
                                    );
                                })}
                            </div>
                        ) : (
                            <p className="empty-message" role="status">Tidak ada ruang yang cocok. Coba pencarian atau filter lain.</p>
                        )}
                        <p className="sample-note">Harga, lokasi, rating, dan fasilitas di halaman ini hanya data ilustrasi.</p>
                    </div>
                </section>
            </main>

            <footer className="react-footer">
                <div className="page-container footer-content">
                    <a className="react-brand" href="#beranda">
                        <span className="brand-seal" aria-hidden="true">和</span>
                        <span className="brand-copy">NAGOMI<small lang="ja">暮らしに、和みを。</small></span>
                    </a>
                    <span>© 2026 NAGOMI · Dibuat oleh <a href="https://nugra21.web.app" target="_blank" rel="noopener noreferrer">Nugra21</a></span>
                </div>
            </footer>

            {selectedRoom && (
                <div
                    className="modal-backdrop"
                    role="presentation"
                    onMouseDown={(event) => {
                        if (event.target === event.currentTarget) setSelectedRoom(null);
                    }}
                >
                    <section className="room-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
                        <button className="modal-close" type="button" autoFocus aria-label="Tutup detail" onClick={() => setSelectedRoom(null)}>×</button>
                        <img src={selectedRoom.image} alt={selectedRoom.alt} />
                        <div className="modal-content">
                            <p className="react-eyebrow">{selectedRoom.label}</p>
                            <h2 id="modal-title">{selectedRoom.title} <span lang="ja">{selectedRoom.kanji}</span></h2>
                            <p>{selectedRoom.location}</p>
                            <p>{selectedRoom.description}</p>
                            <div className="amenity-list">
                                {selectedRoom.amenities.map((amenity) => <span key={amenity}>{amenity}</span>)}
                            </div>
                            <strong className="modal-price">{selectedRoom.price} <span>/ bulan</span></strong>
                            <p className="sample-note">Informasi ini hanya contoh untuk demo UI.</p>
                        </div>
                    </section>
                </div>
            )}
        </div>
    );
}

export default App;
