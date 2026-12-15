// =====================================================================
//  İÇERİK DOSYASI – siteyi buradan düzenleyin.
//  Eğitim, deneyim ve yetkinlikler Berkay'ın verdiği bilgilerle dolduruldu.
//  Projeler GitHub depolarından alındı. "todo: true" işaretli alanlar sarı
//  "düzenlenecek" rozetiyle görünür (şu an yok).
// =====================================================================

export const profil = {
  ad: 'Berkay Özdemir',
  unvan: 'Bilgisayar Mühendisi',
  konum: 'Mersin, Türkiye',
  email: 'berkay.oz3321@gmail.com',
  linkedin: 'https://www.linkedin.com/in/berkay-%C3%B6zdemir-7332b2248/',
  github: 'https://github.com/berkayozdmr21',
  // Hero'da sırayla yazılan ifadeler
  yazilar: ['Yapay Zekâ geliştiriyorum.', 'Grafik sınıflandırma üzerine tez yazıyorum.', 'React · ASP.NET · FastAPI ile ürün çıkarıyorum.', 'Flutter ve Unity ile deneyimler tasarlıyorum.'],
  kisaBio: 'Bilgisayar Mühendisi | Yapay Zekâ & Yazılım Geliştirme | Python · React · Flutter · ASP.NET | Yüksek lisans @ İSTE',
};

export const hakkimda = {
  todo: false,
  paragraflar: [
    'Ben Berkay; Mersin merkezli bir bilgisayar mühendisiyim. Yapay zekâ ve yazılım geliştirme alanında çalışıyor, fikirleri uçtan uca çalışan ürünlere dönüştürmeyi seviyorum.',
    'İskenderun Teknik Üniversitesi (İSTE) Bilgisayar Mühendisliği lisansını tamamladım; şimdi aynı üniversitede yapay zekâ ve veri analitiği odaklı yüksek lisans yapıyorum. Tezim DeepGraphNet kapsamında 7 farklı grafik türünün otomatik sınıflandırmasına odaklanıyor: Python, PyTorch, ResNet-101 ve InceptionV3 ile çalışıyorum.',
    'Görüntü işleme ve bot tespitinden React/Flutter arayüzlerine, ASP.NET API entegrasyonlarından Unity ile VR tabanlı dijital ikiz çalışmalarına kadar geniş bir alanda üretiyorum.',
  ],
  sayaclar: [
    { etiket: 'GitHub deposu', deger: 35, ek: '+' },
    { etiket: 'Staj / iş deneyimi', deger: 4, ek: '' },
    { etiket: 'Grafik türü (tez)', deger: 7, ek: '' },
    { etiket: 'Araç & teknoloji', deger: 25, ek: '+' },
  ],
  egitim: [
    { kurum: 'İskenderun Teknik Üniversitesi (İSTE) – Yüksek Lisans', bolum: 'Bilgisayar Mühendisliği · Yapay zekâ ve veri analitiği odaklı', yil: '2026 – Devam ediyor' },
    { kurum: 'İskenderun Teknik Üniversitesi (İSTE) – Lisans', bolum: 'Bilgisayar Mühendisliği', yil: '2021 – 2025' },
    { kurum: 'Tez / Araştırma: DeepGraphNet', bolum: '7 farklı grafik türünün otomatik sınıflandırması · Python, PyTorch, ResNet-101, InceptionV3', yil: 'Yüksek lisans tezi' },
  ],
};

export const deneyim = [
  { sirket: 'Eterna Teknoloji', pozisyon: 'Yazılım Geliştirme', tarih: 'Haziran 2026 – Devam ediyor', aciklama: 'Görüntü işleme, bot tespiti, yapay zekâ destekli ses işleme ve Laravel uygulamaları üzerine çalışıyorum.', teknolojiler: ['Görüntü İşleme', 'Bot Tespiti', 'AI Ses İşleme', 'Laravel'] },
  { sirket: 'Software Persona', pozisyon: 'Yazılım Stajyeri', tarih: 'Mart – Nisan 2026', aciklama: 'React ve Flutter arayüzleri geliştirdim, Figma tasarımlarını koda döktüm ve ASP.NET API entegrasyonları yaptım.', teknolojiler: ['React', 'Flutter', 'Figma', 'ASP.NET'] },
  { sirket: 'İSTE-XR2 Lab', pozisyon: 'Proje Geliştirici', tarih: 'Nisan – Temmuz 2025', aciklama: 'Unity ile VR tabanlı dijital ikiz ve XR çalışmaları geliştirdim.', teknolojiler: ['Unity', 'C#', 'VR', 'Dijital İkiz'] },
  { sirket: 'COMPORT Yazılım ve Sanayi Ticaret A.Ş.', pozisyon: 'Yazılım Stajyeri', tarih: 'Temmuz 2024', aciklama: 'Kurumsal yazılım geliştirme süreçlerini ve takım çalışmasını yakından deneyimledim.', teknolojiler: ['Kurumsal Geliştirme', 'Takım Çalışması'] },
];

// Yörüngede dönen teknolojiler (kısaltma + renk). İlk 5'i iç halka, kalanı dış halka; ilk 8'i seviye çubuğunda görünür.
// "seviye" değerleri görsel gösterim içindir; kendi düzeyine göre güncelleyebilirsin.
export const teknolojiler = [
  { ad: 'Python', kisa: 'Py', renk: '#ffd43b', seviye: 92 },
  { ad: 'PyTorch', kisa: 'Pt', renk: '#ff6f3c', seviye: 82 },
  { ad: 'React', kisa: 'Re', renk: '#61dafb', seviye: 88 },
  { ad: 'ASP.NET', kisa: '.N', renk: '#a78bfa', seviye: 82 },
  { ad: 'Flutter', kisa: 'Fl', renk: '#38bdf8', seviye: 80 },
  { ad: 'TypeScript', kisa: 'TS', renk: '#3b82f6', seviye: 80 },
  { ad: 'FastAPI', kisa: 'Fa', renk: '#2dd4bf', seviye: 84 },
  { ad: 'Unity', kisa: 'Un', renk: '#e5e7eb', seviye: 75 },
  { ad: 'OpenCV', kisa: 'Cv', renk: '#4ade80', seviye: 80 },
  { ad: 'YOLOv8', kisa: 'Yo', renk: '#f0abfc', seviye: 78 },
  { ad: 'EasyOCR', kisa: 'Oc', renk: '#fdba74', seviye: 72 },
  { ad: 'JavaScript', kisa: 'JS', renk: '#facc15', seviye: 88 },
  { ad: 'Laravel', kisa: 'Lv', renk: '#f87171', seviye: 72 },
  { ad: 'C#', kisa: 'C#', renk: '#9b6bff', seviye: 82 },
  { ad: 'Three.js', kisa: '3D', renk: '#f472b6', seviye: 74 },
  { ad: 'PostgreSQL', kisa: 'Pg', renk: '#93c5fd', seviye: 74 },
  { ad: 'Blender', kisa: 'Bl', renk: '#fb923c', seviye: 65 },
  { ad: 'Figma', kisa: 'Fg', renk: '#c084fc', seviye: 72 },
  { ad: 'GSAP', kisa: 'Gs', renk: '#86efac', seviye: 72 },
];

// Çalışma alanları – her biri mini animasyonlu sahneyle gösterilir (sahne anahtarı: ai | web | mobil | backend | 3d)
export const alanlar = [
  { sahne: 'ai', baslik: 'Yapay Zekâ & Veri Bilimi', metin: 'PyTorch ile derin öğrenme (ResNet-101, InceptionV3), OpenCV/YOLOv8 ile görüntü işleme ve bot tespiti, EasyOCR ile metin tanıma; Google Colab\'da deneyler.', etiketler: ['Python', 'PyTorch', 'OpenCV', 'YOLOv8', 'EasyOCR', 'Colab'] },
  { sahne: 'web', baslik: 'Web Geliştirme', metin: 'React, TypeScript ve Vite ile modern, animasyonlu arayüzler; FastAPI, ASP.NET ve Laravel ile güçlü servisler.', etiketler: ['React', 'TypeScript', 'Vite', 'FastAPI', 'ASP.NET', 'Laravel'] },
  { sahne: 'mobil', baslik: 'Mobil Uygulama', metin: 'Flutter ve Dart ile mobil arayüzler; Figma tasarımlarını piksel hassasiyetinde koda dökme.', etiketler: ['Flutter', 'Dart', 'Figma'] },
  { sahne: 'backend', baslik: 'Backend & Veritabanı', metin: 'REST API\'ler, PostgreSQL / SQL ve Temporal ile iş akışı yönetimi; Git ve GitHub ile sürüm kontrolü.', etiketler: ['REST API', 'PostgreSQL', 'SQL', 'Temporal', 'Git'] },
  { sahne: '3d', baslik: '3D, Oyun & XR', metin: 'Unity ile VR tabanlı dijital ikiz ve XR çalışmaları; Blender, Three.js ve GSAP ile etkileşimli 3D deneyimler.', etiketler: ['Unity', 'C#', 'Blender', 'Three.js', 'GSAP'] },
];

// Terminalde "yazılıyor" efektiyle gösterilen kod
export const terminalSatirlari = [
  '$ pip install torch torchvision opencv-python',
  '$ python train.py --model resnet101 --classes 7',
  '> const berkay = {',
  '>   rol: "Bilgisayar Mühendisi",',
  '>   tez: "DeepGraphNet",',
  '>   araclar: ["PyTorch", "React", "Flutter", "Unity"],',
  '>   motto: () => "Fikir → Ürün 🚀"',
  '> };',
  '$ git push origin main  ✔ yayında',
];

// Projeler – GitHub depolarından (açıklamalar depo açıklamalarından Türkçeye çevrilmiştir)
const gh = (ad) => `https://github.com/berkayozdmr21/${ad}`;
export const projeler = [
  { ad: 'archspace', aciklama: '3D ev tasarım stüdyosu.', teknolojiler: ['React', 'Three.js', 'FastAPI'], kategori: '3D', url: gh('archspace'), one: true },
  { ad: 'framelab', aciklama: 'Tarayıcıda çalışan video düzenleme stüdyosu.', teknolojiler: ['React', 'ASP.NET Core', 'FFmpeg'], kategori: 'Web', url: gh('framelab'), one: true },
  { ad: 'vaultsync', aciklama: 'Sürümlü dosya yedekleme platformu: .NET ajanı ve React paneli.', teknolojiler: ['C#', '.NET', 'React'], kategori: 'Web', url: gh('vaultsync'), one: true },
  { ad: 'contextpilot', aciklama: 'Kodlama ajanları için yerel öncelikli bağlam hazırlama aracı.', teknolojiler: ['Python', 'CLI', 'AI Agent'], kategori: 'Yapay Zekâ', url: gh('contextpilot'), one: true },
  { ad: 'tracelens', aciklama: 'Yerel ortam sapma (drift) tanılama: Python CLI, ASP.NET API ve React.', teknolojiler: ['Python', 'ASP.NET', 'React', 'TypeScript'], kategori: 'Araç', url: gh('tracelens'), one: true },
  { ad: 'stageflow', aciklama: 'Festival operasyon platformu.', teknolojiler: ['Next.js', 'Expo', 'NestJS', 'PostgreSQL'], kategori: 'Web', url: gh('stageflow'), one: true },
  { ad: 'kaynak-ai', aciklama: 'PDF araştırma asistanı: sayfa atıflı yanıtlar.', teknolojiler: ['FastAPI', 'TF-IDF', 'Python'], kategori: 'Yapay Zekâ', url: gh('kaynak-ai') },
  { ad: 'yorum-radar', aciklama: 'Türkçe duygu analizi paneli; API anahtarı gerektirmez.', teknolojiler: ['React', 'FastAPI', 'NLP'], kategori: 'Yapay Zekâ', url: gh('yorum-radar') },
  { ad: 'incident-pilot', aciklama: 'Gözlemlenebilir mikroservis olay laboratuvarı.', teknolojiler: ['React', 'FastAPI'], kategori: 'Web', url: gh('incident-pilot') },
  { ad: 'drive-studio', aciklama: '3D otomobil tasarım stüdyosu.', teknolojiler: ['React', 'Three.js', 'FastAPI'], kategori: '3D', url: gh('drive-studio') },
  { ad: 'orbit-explorer', aciklama: '3D güneş sistemi ve görev planlayıcı.', teknolojiler: ['React', 'Three.js', 'GSAP', 'FastAPI'], kategori: '3D', url: gh('orbit-explorer') },
  { ad: 'flowforge', aciklama: 'Görsel otomasyon stüdyosu: TypeScript editör, PostgreSQL, Temporal.', teknolojiler: ['TypeScript', 'PostgreSQL', 'Temporal'], kategori: 'Araç', url: gh('flowforge') },
  { ad: 'localboard', aciklama: 'Yerel öncelikli masaüstü çalışma alanı.', teknolojiler: ['Tauri', 'React', 'TypeScript', 'Rust'], kategori: 'Araç', url: gh('localboard') },
  { ad: 'Conference-Management-Platform', aciklama: 'Akademik konferans yönetim platformu.', teknolojiler: ['React', 'ASP.NET Core', 'MySQL'], kategori: 'Web', url: gh('Conference-Management-Platform') },
  { ad: 'lagom-architecture', aciklama: 'Mimarlık firması için portfolyo ve proje yönetim sitesi.', teknolojiler: ['JavaScript', 'Node.js'], kategori: 'Web', url: gh('lagom-architecture') },
  { ad: 'NesneTanima', aciklama: 'Görüntülerde nesne tanıma çalışması.', teknolojiler: ['Python'], kategori: 'Yapay Zekâ', url: gh('NesneTanima') },
  { ad: 'otopark-otomasyonu', aciklama: 'Otopark otomasyonu dönem projesi.', teknolojiler: ['C#'], kategori: 'Masaüstü', url: gh('otopark-otomasyonu') },
];
export const kategoriler = ['Hepsi', 'Yapay Zekâ', 'Web', '3D', 'Araç', 'Masaüstü'];

// Kayan yazı (marquee)
export const marquee = ['PYTHON', 'PYTORCH', 'OPENCV', 'YOLOV8', 'REACT', 'ASP.NET', 'FASTAPI', 'FLUTTER', 'UNITY', 'THREE.JS', 'TYPESCRIPT', 'POSTGRESQL'];
