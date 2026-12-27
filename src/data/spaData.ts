import heroSpaImg from '../assets/images/hero_spa_sanctuary_1798336593926.jpg';
import bodyMassageImg from '../assets/images/service_body_massage_1798336595947.jpg';
import massageLulurImg from '../assets/images/service_massage_lulur_1798336596225.jpg';
import totokWajahImg from '../assets/images/service_totok_wajah_1798336596917.jpg';
import deepTissueImg from '../assets/images/service_deep_tissue_1798336597453.jpg';
import swedishMassageImg from '../assets/images/service_swedish_massage_1798336597642.jpg';

export type TherapistPreference = 'Bebas' | 'Terapis Wanita' | 'Terapis Pria';

export interface SpaService {
  id: string;
  number: string;
  name: string;
  tagline: string;
  shortDescription: string;
  fullDescription: string;
  focusArea: string;
  pressureLevel: string;
  highlights: string[];
  ritualSteps: string[];
  image: string;
  imageAlt: string;
  featured?: boolean;
}

export interface AdvantageItem {
  number: string;
  title: string;
  description: string;
}

export interface BookingStep {
  number: string;
  title: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const BRAND_CONFIG = {
  name: 'HandTouch',
  fullName: 'HandTouch Massage & Spa',
  displayPhone: '0818-0942-7819',
  rawPhone: '081809427819',
  hoursLabel: 'Buka 24 Jam',
  serviceModeLabel: 'Khusus Panggilan (Outcall)',
  audienceLabel: 'Untuk Pria & Wanita',
  heroImage: heroSpaImg,
  heroImageAlt:
    'Ruang spa tenang dengan tempat tidur linen putih, handuk gulung bersih, lilin hangat, dan aksen dinding hijau hutan alami',
} as const;

export const SPA_SERVICES: SpaService[] = [
  {
    id: 'body-massage',
    number: '01',
    name: 'Body Massage',
    tagline: 'Relaksasi menyeluruh untuk tubuh dan pikiran',
    shortDescription:
      'Pijatan seluruh tubuh dengan teknik tradisional dan minyak aromaterapi hangat untuk meredakan pegal, memperbaiki sirkulasi, dan mengembalikan kebugaran.',
    fullDescription:
      'Sesi Body Massage dirancang untuk Anda yang lelah setelah aktivitas padat maupun perjalanan panjang. Terapis profesional kami menggunakan kombinasi tekanan lembut hingga sedang di sepanjang punggung, bahu, lengan, hingga kaki agar tubuh kembali ringan dan tidur lebih nyenyak.',
    focusArea: 'Seluruh Tubuh',
    pressureLevel: 'Lembut – Sedang',
    highlights: [
      'Membantu melancarkan peredaran darah ke seluruh tubuh',
      'Meredakan rasa pegal, lelah, dan ketegangan ringan',
      'Menggunakan minyak pijat aromaterapi pilihan yang nyaman di kulit',
      'Cocok untuk pria maupun wanita di rumah, hotel, atau apartemen',
    ],
    ritualSteps: [
      'Konsultasi singkat area tubuh yang paling terasa pegal',
      'Pemanasan otot dengan usapan lembut aromaterapi',
      'Pijatan terarah dari punggung, bahu, kaki, hingga kepala',
      'Penutup relaksasi dan peregangan ringan agar tubuh segar',
    ],
    image: bodyMassageImg,
    imageAlt:
      'Terapis profesional melakukan sesi body massage relaksasi dengan minyak aromaterapi hangat pada punggung klien',
    featured: true,
  },
  {
    id: 'massage-lulur',
    number: '02',
    name: 'Massage Lulur',
    tagline: 'Perawatan pijat berpadu scrub tradisional Nusantara',
    shortDescription:
      'Kombinasi pijat relaksasi tubuh dilanjutkan pengaplikasian lulur alami untuk mengangkat sel kulit mati sehingga kulit terasa lebih halus dan cerah.',
    fullDescription:
      'Terinspirasi dari perawatan keraton Nusantara, Massage Lulur menggabungkan manfaat relaksasi otot dengan perawatan kehalusan kulit. Butiran lulur lembut membantu membersihkan kotoran yang menempel sekaligus menjaga kelembapan alami kulit Anda.',
    focusArea: 'Kulit & Seluruh Tubuh',
    pressureLevel: 'Lembut – Sedang',
    highlights: [
      'Membantu mengangkat sel kulit mati dan daki secara lembut',
      'Menjadikan kulit terasa lebih halus, bersih, dan harum alami',
      'Menggabungkan pijatan relaksasi agar tubuh sekaligus bugar',
      'Sangat cocok untuk perawatan rutin pribadi atau menjelang acara penting',
    ],
    ritualSteps: [
      'Pijat relaksasi seluruh tubuh dengan minyak pilihan',
      'Pengolesan lulur alami secara merata di kulit',
      'Gosokan halus untuk membersihkan dan mencerahkan permukaan kulit',
      'Pembersihan sisa lulur dan penyegaran akhir',
    ],
    image: massageLulurImg,
    imageAlt:
      'Wadah keramik berisi lulur tradisional kunyit dan cendana di atas nampan kayu jati bersama handuk putih dan bunga kamboja',
  },
  {
    id: 'massage-totok-wajah',
    number: '03',
    name: 'Massage Totok Wajah',
    tagline: 'Akupresur titik wajah untuk kesegaran alami',
    shortDescription:
      'Penekanan terukur pada titik-titik akupresur wajah, pelipis, dan leher guna mengurangi ketegangan mata, meredakan stres, serta menyegarkan tampilan wajah.',
    fullDescription:
      'Massage Totok Wajah berfokus pada titik saraf lembut di sekitar dahi, pelipis, pipi, rahang, hingga tengkuk. Perawatan ini sangat ideal bagi Anda yang sering menatap layar, kurang tidur, atau kerap mengalami kepala terasa berat.',
    focusArea: 'Wajah, Pelipis & Leher',
    pressureLevel: 'Lembut Terukur',
    highlights: [
      'Membantu mengurangi rasa tegang pada area mata, dahi, dan rahang',
      'Mendukung kelancaran aliran darah di sekitar wajah',
      'Memberi efek rileks dan tampilan wajah tampak lebih segar',
      'Sangat pas dipadukan bersama layanan Body Massage atau Swedish',
    ],
    ritualSteps: [
      'Persiapan wajah dan relaksasi awal di area bahu atas',
      'Penekanan lembut pada titik akupresur dahi, pelipis, dan sekitar mata',
      'Pijatan halus dari pipi ke arah pelipis untuk rasa segar',
      'Relaksasi akhir di bagian kepala dan leher belakang',
    ],
    image: totokWajahImg,
    imageAlt:
      'Terapis berpengalaman memberikan pijatan totok wajah akupresur yang menenangkan pada area dahi dan pelipis klien',
  },
  {
    id: 'deep-tissue-massage',
    number: '04',
    name: 'Deep Tissue Massage',
    tagline: 'Pemulihan intensif untuk otot kaku dan tegang',
    shortDescription:
      'Teknik pijat bertekanan lebih dalam yang menargetkan lapisan otot bawah dan simpul pegal membandel akibat olahraga berat, duduk lama, atau kerja fisik.',
    fullDescription:
      'Deep Tissue Massage cocok bagi Anda yang membutuhkan tekanan tegas dan terfokus. Terapis kami bekerja dengan ritme terkendali menggunakan telapak tangan dan lengan bawah untuk mengurai kekakuan kronis di bahu, leher, punggung bawah, serta betis.',
    focusArea: 'Punggung, Bahu & Otot Dalam',
    pressureLevel: 'Sedang – Kuat',
    highlights: [
      'Membantu mengurai simpul otot kaku dan pegal menahun',
      'Mendukung pemulihan tubuh setelah olahraga atau perjalanan jauh',
      'Mengurangi rasa kaku pada bahu, leher, dan pinggang',
      'Intensitas tekanan selalu disesuaikan kenyamanan Anda',
    ],
    ritualSteps: [
      'Diskusi singkat titik kekakuan otot dan batas kenyamanan tekanan',
      'Pemanasan bertahap agar lapisan otot siap menerima tekanan dalam',
      'Tekanan perlahan dan fokus pada area simpul ketegangan',
      'Pelemasan akhir untuk membantu mobilitas tubuh kembali nyaman',
    ],
    image: deepTissueImg,
    imageAlt:
      'Terapis profesional menerapkan teknik deep tissue massage terfokus pada bahu dan punggung atas klien',
  },
  {
    id: 'swedish-massage',
    number: '05',
    name: 'Swedish Massage',
    tagline: 'Aliran pijatan lembut dan berirama khas Eropa',
    shortDescription:
      'Usapan panjang, ritmis, dan mengalir lembut untuk menenangkan sistem saraf, mengurangi kecemasan, dan menciptakan kualitas istirahat yang maksimal.',
    fullDescription:
      'Swedish Massage dikenal sebagai salah satu teknik relaksasi paling menenangkan. Melalui kombinasi usapan panjang yang halus, remasan ringan, dan ritme konsisten, perawatan ini membantu Anda melepaskan stres harian tanpa rasa nyeri berlebih.',
    focusArea: 'Seluruh Tubuh & Saraf',
    pressureLevel: 'Halus – Sedang',
    highlights: [
      'Menghadirkan efek relaksasi mendalam dan mengurangi ketegangan pikiran',
      'Ritme usapan panjang nyaman untuk pemula maupun sesi malam hari',
      'Membantu memperbaiki kualitas tidur dan mengembalikan ketenangan',
      'Ideal dilakukan langsung di ruang pribadi Anda tanpa keluar rumah',
    ],
    ritualSteps: [
      'Penyesuaian suasana tenang dan pemilihan minyak pijat lembut',
      'Usapan panjang berirama di seluruh punggung dan tungkai',
      'Teknik remasan halus untuk melenturkan ketegangan permukaan otot',
      'Pendinginan lembut agar Anda langsung siap beristirahat nyenyak',
    ],
    image: swedishMassageImg,
    imageAlt:
      'Suasana spa hangat dengan sinar matahari lembut saat terapis melakukan pijatan swedish massage berirama halus',
  },
];

export const ADVANTAGES: AdvantageItem[] = [
  {
    number: '01',
    title: 'Terapis Profesional Pria & Wanita',
    description:
      'Ditangani tenaga berpengalaman yang ramah, sopan, terlatih, dan siap disesuaikan dengan preferensi gender Anda.',
  },
  {
    number: '02',
    title: 'Buka 24 Jam Setiap Hari',
    description:
      'Melayani permintaan pijat pagi, siang, malam, hingga dini hari — kapan pun tubuh Anda membutuhkan istirahat segera.',
  },
  {
    number: '03',
    title: 'Khusus Panggilan ke Lokasi Anda',
    description:
      'Tidak perlu macet atau keluar rumah. Terapis datang langsung ke rumah, apartemen, kos, atau kamar hotel Anda.',
  },
  {
    number: '04',
    title: 'Pemesanan Cepat Langsung WhatsApp',
    description:
      'Tanpa registrasi rumit dan tanpa daftar harga yang membingungkan. Pilih layanan, lalu konsultasikan langsung via WhatsApp.',
  },
];

export const BOOKING_STEPS: BookingStep[] = [
  {
    number: '01',
    title: 'Pilih Layanan Perawatan',
    description:
      'Tentukan jenis pijat yang sesuai kebutuhan Anda, mulai dari Body Massage hingga Swedish Massage.',
  },
  {
    number: '02',
    title: 'Kirim Detail via WhatsApp',
    description:
      'Tekan tombol pesan WhatsApp untuk memilih terapis pria atau wanita serta menginformasikan lokasi panggilan.',
  },
  {
    number: '03',
    title: 'Terapis Datang ke Lokasi',
    description:
      'Tim kami mengonfirmasi ketersediaan dan estimasi waktu tiba, lalu Anda cukup bersantai menunggu di tempat.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'outcall-only',
    question: 'Apakah HandTouch menerima kedatangan langsung ke tempat (walk-in)?',
    answer:
      'Tidak. Layanan kami khusus panggilan (outcall). Terapis kami datang langsung ke rumah, apartemen, atau hotel Anda agar privasi dan kenyamanan istirahat lebih terjaga.',
  },
  {
    id: 'hours',
    question: 'Jam berapa saja layanan pijat bisa dipesan?',
    answer:
      'HandTouch Massage & Spa buka 24 jam penuh setiap hari, termasuk akhir pekan dan hari libur. Silakan hubungi WhatsApp 0818-0942-7819 untuk pengecekan jadwal terapis terdekat.',
  },
  {
    id: 'therapist-gender',
    question: 'Bisakah saya memilih terapis pria atau wanita?',
    answer:
      'Tentu saja. Layanan kami terbuka untuk pria dan wanita, serta Anda bebas memilih preferensi terapis wanita, terapis pria, atau yang tersedia paling cepat.',
  },
  {
    id: 'pricing-info',
    question: 'Bagaimana cara mengetahui informasi biaya dan durasi sesi?',
    answer:
      'Kami tidak mencantumkan tarif di website agar informasi biaya dan durasi yang diterima selalu sesuai layanan serta jarak lokasi Anda. Cukup hubungi langsung melalui WhatsApp resmi kami.',
  },
];
