const rooms = [
    {
        id: "sora",
        type: "putri",
        label: "KOST PUTRI · BANDUNG",
        title: "Sora House",
        kanji: "空",
        location: "Bandung, dekat Universitas",
        price: "Rp1.250.000",
        rating: "4.9",
        image: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=900&q=85",
        alt: "Kamar Sora dengan suasana terang dan nyaman",
        amenities: ["AC", "Kamar mandi dalam", "Wi-Fi"],
        description: "Ruang terang dan tenang untuk beristirahat setelah hari yang panjang, dekat kampus dan kebutuhan sehari-hari."
    },
    {
        id: "hinoki",
        type: "putra",
        label: "KOST PUTRA · YOGYAKARTA",
        title: "Hinoki Room",
        kanji: "檜",
        location: "Yogyakarta, dekat pusat kota",
        price: "Rp850.000",
        rating: "4.8",
        image: "https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?auto=format&fit=crop&w=900&q=85",
        alt: "Hinoki Room dengan desain bersih dan minimalis",
        amenities: ["AC", "Kamar mandi luar", "Wi-Fi"],
        description: "Kamar tertata rapi dengan harga contoh yang bersahabat, dekat kebutuhan harian dan akses transportasi."
    },
    {
        id: "akari",
        type: "campur",
        label: "KOST CAMPUR · JAKARTA",
        title: "Akari Living",
        kanji: "灯",
        location: "Jakarta Selatan, dekat MRT",
        price: "Rp1.600.000",
        rating: "5.0",
        image: "https://images.unsplash.com/photo-1617104678098-de229db51175?auto=format&fit=crop&w=900&q=85",
        alt: "Akari Living dengan ruang lapang dan pencahayaan lembut",
        amenities: ["AC", "Kamar mandi dalam", "Dapur mini"],
        description: "Hunian lapang dengan dapur mini dan ruang nyaman untuk beristirahat, dekat pusat aktivitas kota."
    }
];

export const filters = [
    { value: "semua", label: "Semua ruang" },
    { value: "putri", label: "Kost putri" },
    { value: "putra", label: "Kost putra" },
    { value: "campur", label: "Kost campur" }
];

export default rooms;
