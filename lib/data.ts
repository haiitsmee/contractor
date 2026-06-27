import { Service, Portfolio, Testimonial } from '@/types';

export const services: Service[] = [
  {
    slug: 'bangun-rumah-baru',
    title: 'Bangun Rumah Baru',
    category_label: 'Konstruksi',
    short_description: 'Mewujudkan hunian dari nol dengan perencanaan matang dan struktur kokoh.',
    long_description: 'Layanan bangun rumah baru dari Razen Construction mencakup seluruh proses dari perencanaan hingga serah terima kunci. Kami memastikan setiap detail struktural sesuai dengan standar keamanan dan estetika modern. Dengan pengalaman puluhan proyek di Yogyakarta, kami siap mewujudkan rumah impian Anda.',
    image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=1200&auto=format&fit=crop',
    features: [
      'Perencanaan dan desain arsitektur 3D',
      'Konstruksi dengan material SNI',
      'Manajemen proyek profesional',
      'Garansi struktural 10 tahun',
      'Laporan progres mingguan'
    ],
    testimonial_text: 'Proses pembangunan rumah saya sangat lancar. Tim Razen sangat profesional dan hasilnya melebihi ekspektasi.',
    testimonial_author: 'Bpk. Hendra, Sleman'
  },
  {
    slug: 'renovasi-perbaikan',
    title: 'Renovasi & Perbaikan',
    category_label: 'Renovasi',
    short_description: 'Penyegaran tampilan rumah lama dan penambahan lantai dengan hasil presisi.',
    long_description: 'Renovasi rumah membutuhkan keahlian khusus untuk memadukan struktur lama dengan elemen baru. Razen Construction menawarkan layanan renovasi total hingga perbaikan sebagian dengan tetap menjaga kualitas dan estetika bangunan. Kami juga membantu pengurusan izin renovasi jika diperlukan.',
    image: 'https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?q=80&w=1200&auto=format&fit=crop',
    features: [
      'Renovasi total atau sebagian',
      'Penambahan lantai/ruang',
      'Perbaikan struktur atap dan fondasi',
      'Perubahan tata letak ruangan',
      'Pembaruan instalasi listrik dan plumbing'
    ],
    testimonial_text: 'Rumah saya yang dulu kumuh sekarang jadi modern. Razen berhasil mengubah ruang sempit menjadi luas dan terang.',
    testimonial_author: 'Ibu Maria, Kotagede'
  },
  {
    slug: 'interior-kitchen-set',
    title: 'Interior & Kitchen Set',
    category_label: 'Desain Interior',
    short_description: 'Transformasi ruang dalam rumah dengan furnitur kustom yang fungsional.',
    long_description: 'Kami menciptakan ruang interior yang estetis dan fungsional dengan furnitur custom-made. Dari kitchen set minimalis hingga lemari dinding modern, setiap detail dirancang untuk memaksimalkan kenyamanan Anda. Kami menggunakan material berkualitas tinggi yang tahan lama.',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1200&auto=format&fit=crop',
    features: [
      'Desain interior 3D',
      'Pembuatan kitchen set custom',
      'Lemari dan rak built-in',
      'Konsultasi tata cahaya dan warna',
      'Instalasi profesional'
    ],
    testimonial_text: 'Kitchen set baru saya sangat indah dan fungsional. Desainnya pas dengan konsep rumah modern minimalis saya.',
    testimonial_author: 'Bpk. Rizky, Bantul'
  },
  {
    slug: 'arsitektur-rab',
    title: 'Arsitektur & RAB',
    category_label: 'Konsultasi',
    short_description: 'Layanan desain 3D dan perhitungan anggaran biaya yang transparan.',
    long_description: 'Layanan arsitektur dari Razen Construction mencakup desain 3D yang detail dan perhitungan Rencana Anggaran Biaya (RAB) yang transparan. Kami membantu Anda mewujudkan konsep bangunan dengan visualisasi realistis dan perencanaan biaya yang akurat, sehingga proyek berjalan sesuai budget.',
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1200&auto=format&fit=crop',
    features: [
      'Desain arsitektur dan 3D rendering',
      'Perhitungan RAB detail dan transparan',
      'Konsultasi tata ruang dan zoning',
      'Bantuan pengurusan IMB',
      'Supervisi konstruksi'
    ],
    testimonial_text: 'Konsultasi arsitektur dengan Razen sangat membantu. Saya jadi punya gambaran jelas rumah saya sebelum dibangun.',
    testimonial_author: 'Ibu Dewi, Kota Yogyakarta'
  }
];

export const portfolios: Portfolio[] = [
  {
    slug: 'villa-modern-minimalis-kaliurang',
    title: 'Villa Modern Minimalis Kaliurang',
    category: 'Residensial',
    description: 'Hunian yang mengedepankan konsep open-space dengan pemanfaatan cahaya alami maksimal di kaki Gunung Merapi.',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200',
    location: 'Sleman, Yogyakarta',
    year: '2025',
    client_name: 'Bpk. Hendra Kurniawan',
    specifications: ['Luas Tanah: 350m2', 'Luas Bangunan: 280m2', '3 Kamar Tidur', 'Kolam Renang Pribadi'],
    gallery: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1200',
      'https://images.unsplash.com/photo-1600566752355-35792bedbbb9?q=80&w=1200',
    ],
  },
  {
    slug: 'kafe-industrial-gejayan',
    title: 'Kafe Industrial Gejayan',
    category: 'Komersial',
    description: 'Transformasi bangunan lama menjadi ruang komersial modern dengan sentuhan material ekspos dan struktur baja.',
    image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=1200',
    location: 'Depok, Sleman',
    year: '2024',
    client_name: 'Adarma Group',
    specifications: ['Lantai: 2 Lantai', 'Konsep: Industrial Modern', 'Kapasitas: 80 Orang', 'Outdoor Area'],
    gallery: [
      'https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=1200',
      'https://images.unsplash.com/photo-1559925393-8be0ec4767c8?q=80&w=1200',
      'https://images.unsplash.com/photo-1534433843939-14a601562b8a?q=80&w=1200',
    ],
  },
  {
    slug: 'renovasi-rumah-kolonial-kotabaru',
    title: 'Renovasi Rumah Kolonial Kotabaru',
    category: 'Renovasi',
    description: 'Restorasi fasad dan interior bangunan cagar budaya tanpa menghilangkan nilai historis peninggalan era kolonial.',
    image: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?q=80&w=1200',
    location: 'Gondokusuman, Yogyakarta',
    year: '2024',
    client_name: 'Ibu Maria Sn.',
    specifications: ['Perbaikan Struktur Atap', 'Pengecatan Heritage', 'Restorasi Kusen Jati Lama'],
    gallery: [
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?q=80&w=1200',
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1200',
      'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?q=80&w=1200',
    ],
  },
  {
    slug: 'interior-apartemen-studio-malioboro',
    title: 'Interior Apartemen Studio Malioboro',
    category: 'Interior',
    description: 'Pemanfaatan ruang terbatas menjadi hunian fungsional dengan furnitur kustom berkonsep Smart Living.',
    image: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?q=80&w=1200',
    location: 'Danurejan, Yogyakarta',
    year: '2025',
    client_name: 'Bpk. Rizky',
    specifications: ['Custom Kitchen Set', 'Hidden Storage System', 'Lighting Ambience Control'],
    gallery: [
      'https://images.unsplash.com/photo-1556911220-bff31c812dba?q=80&w=1200',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=1200',
      'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?q=80&w=1200',
    ],
  },
  {
    slug: 'kost-eksklusif-condongcatur',
    title: 'Kost Eksklusif Condongcatur',
    category: 'Residensial',
    description: 'Pembangunan gedung hunian sewa 3 lantai dengan standar kenyamanan tinggi dan sirkulasi udara alami yang optimal.',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1200',
    location: 'Depok, Sleman',
    year: '2023',
    client_name: 'CV. Jaya Makmur',
    specifications: ['20 Kamar Ensuite', 'Area Parkir Basement', 'Sistem Solar Panel Rooftop'],
    gallery: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1200',
      'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?q=80&w=1200',
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=1200',
    ],
  },
  {
    slug: 'boutique-hotel-prawirotaman',
    title: 'Boutique Hotel Prawirotaman',
    category: 'Komersial',
    description: 'Desain arsitektur kontemporer yang memadukan unsur kemewahan hotel dengan kearifan lokal kawasan Prawirotaman.',
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1200',
    location: 'Mergansan, Yogyakarta',
    year: '2025',
    client_name: 'PT. Inap Jogja',
    specifications: ['12 Kamar Deluxe', 'Infinity Pool Rooftop', 'Lobby Terbuka (Open Air)'],
    gallery: [
      'https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1200',
      'https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=1200',
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1200',
    ],
  },
  {
    slug: 'gudang-logistik-sedayu',
    title: 'Gudang Logistik Sedayu',
    category: 'Komersial',
    description: 'Konstruksi baja bentang lebar yang dirancang khusus untuk efisiensi distribusi dan penyimpanan logistik alat berat.',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1200',
    location: 'Sedayu, Bantul',
    year: '2024',
    client_name: 'Bpk. Gunawan',
    specifications: ['Struktur Baja WF', 'Lantai Beton Heavy Duty', 'Sistem Fire Hydrant'],
    gallery: [
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1200',
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1200',
      'https://images.unsplash.com/photo-1590674116401-df0c4a3d660c?q=80&w=1200',
    ],
  },
  {
    slug: 'kantor-creative-agency-seturan',
    title: 'Kantor Creative Agency Seturan',
    category: 'Interior',
    description: 'Ruang kerja kolaboratif yang didesain untuk meningkatkan kreativitas tim dengan pencahayaan alami dan area santai.',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1200',
    location: 'Sleman, Yogyakarta',
    year: '2024',
    client_name: 'Pixel Media',
    specifications: ['Open Space Workspace', 'Ruang Meeting Akustik', 'Bar & Pantry Area'],
    gallery: [
      'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1200',
      'https://images.unsplash.com/photo-1497366811353-6870744d04b2?q=80&w=1200',
      'https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=1200',
    ],
  },
];

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Klien Razen',
    avatar: '/avatars/default.jpg',
    text: 'Hasil kerja yang sangat rapi dan transparan dalam anggaran.',
  },
  {
    id: 2,
    name: 'Klien Razen',
    avatar: '/avatars/default.jpg',
    text: 'Hasil kerja yang sangat rapi dan transparan dalam anggaran.',
  },
  {
    id: 3,
    name: 'Klien Razen',
    avatar: '/avatars/default.jpg',
    text: 'Hasil kerja yang sangat rapi dan transparan dalam anggaran.',
  },
  {
    id: 4,
    name: 'Klien Razen',
    avatar: '/avatars/default.jpg',
    text: 'Hasil kerja yang sangat rapi dan transparan dalam anggaran.',
  },
];