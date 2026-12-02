import { Lesson } from '../types';

export const INITIAL_LESSONS: Lesson[] = [
  {
    id: 'lesson-1',
    title: 'İnformatikanın əsasları',
    level: 'Başlanğıc',
    durationMinutes: 8,
    xpReward: 50,
    diagramType: 'informatics',
    summary: 'İnformatika elmi, informasiya prosesləri və kompüterlə işin təməl prinsipləri.',
    sections: [
      {
        heading: 'İnformatika nədir?',
        text: 'İnformatika informasiyanın toplanması, saxlanması, emalı və ötürülməsi üsullarını öyrənən elmdir. "İnformasiya" və "avtomatika" sözlərinin birləşməsindən yaranıb.',
        example: 'Hava proqnozu sensorlarından alınan göstəricilərin kompüterdə hesablanıb telefonda göstərilməsi informasiya prosesidir.',
      },
      {
        heading: 'Əsas informasiya prosesləri',
        text: 'İnformasiya üzərində dörd əsas əməliyyat aparılır: qəbul etmə, saxlama, emal etmə və ötürmə.',
        example: 'Şagird müəllimi dinləyir (qəbul), qeydlər yazır (saxlama), məsələni həll edir (emal) və cavabı təqdim edir (ötürmə).',
      },
    ],
    keyPoints: [
      'İnformatika informasiya proseslərini avtomatlaşdırır.',
      'İnformasiya mətn, ədəd, qrafik, səs və video formasında olur.',
      'Ən kiçik ölçü vahidi bit, əsas ölçü vahidi baytdır (1 bayt = 8 bit).',
    ],
    practice: [
      {
        prompt: '1 bayt neçə bitə bərabərdir?',
        options: ['4 bit', '8 bit', '16 bit'],
        correctIndex: 1,
        feedback: 'Doğrudur! 1 bayt hər zaman 8 bitdən ibarətdir.',
      },
    ],
  },
  {
    id: 'lesson-2',
    title: 'Kompüterin hissələri',
    level: 'Başlanğıc',
    durationMinutes: 10,
    xpReward: 50,
    diagramType: 'hardware',
    summary: 'Giriş-çıxış qurğuları, prosessor, operativ yaddaş və anakartla tanışlıq.',
    sections: [
      {
        heading: 'Giriş və çıxış qurğuları',
        text: 'Giriş qurğuları (klaviatura, siçan, mikrofon, skaner) məlumatı kompüterə daxil edir. Çıxış qurğuları (monitor, printer, dinamik) nəticəni istifadəçiyə göstərir.',
        example: 'Klaviaturada yazdığınız mətn dərhal monitorda əks olunur.',
      },
      {
        heading: 'Sistem blokunun ürəyi: CPU və RAM',
        text: 'Prosessor (CPU) bütün hesablamaları icra edir. Operativ yaddaş (RAM) isə kompüter açıq olarkən işləyən proqramları sürətli şəkildə müvəqqəti saxlayır.',
        example: 'CPU aşpaz, RAM isə aşpazın üzərində işlədiyi masa kimidir; SSD/HDD isə ərzaqların saxlandığı soyuducudur.',
      },
    ],
    keyPoints: [
      'Klaviatura və siçan əsas giriş qurğularıdır.',
      'Monitor və printer əsas çıxış qurğularıdır.',
      'CPU kompüterin beyni, SSD/HDD isə daimi yaddaşıdır.',
    ],
    practice: [
      {
        prompt: 'Aşağıdakılardan hansı çıxış qurğusudur?',
        options: ['Mikrofon', 'Skaner', 'Printer'],
        correctIndex: 2,
        feedback: 'Əla! Printer məlumatı kağız üzərinə çıxaran qurğudur.',
      },
    ],
  },
  {
    id: 'lesson-3',
    title: 'Aparat və proqram təminatı',
    level: 'Başlanğıc',
    durationMinutes: 10,
    xpReward: 55,
    diagramType: 'software',
    summary: 'Hardware (aparat) və Software (proqram) arasındakı fərq və qarşılıqlı əlaqə.',
    sections: [
      {
        heading: 'Hardware (Aparat təminatı)',
        text: 'Kompüterin əllə toxuna bildiyimiz bütün fiziki hissələri aparat təminatıdır: anakart, monitor, klaviatura, prosessor, qida bloku.',
        example: 'Oyun oynayarkən tutduğunuz siçan və baxdığınız ekran aparat təminatıdır.',
      },
      {
        heading: 'Software (Proqram təminatı)',
        text: 'Kompüterə nə edəcəyini söyləyən əmrlər toplusudur. Sistem proqramları (Windows, Linux) və tətbiqi proqramlar (Word, brauzerlər, oyunlar) olaraq bölünür.',
        example: 'Veb brauzer proqramı olmadan internet səhifələrini açmaq mümkün deyil.',
      },
    ],
    keyPoints: [
      'Hardware fiziki hissələrdir, Software isə kod və proqramlardır.',
      'Biri digəri olmadan işləyə bilməz.',
      'Tətbiqi proqramlar istifadəçinin konkret tapşırıqlarını yerinə yetirir.',
    ],
    practice: [
      {
        prompt: 'Google Chrome hansı təminat növünə aiddir?',
        options: ['Aparat təminatı', 'Tətbiqi proqram təminatı', 'Giriş qurğusu'],
        correctIndex: 1,
        feedback: 'Tamamilə doğrudur! Chrome veb səhifələrə baxmaq üçün tətbiqi proqramdır.',
      },
    ],
  },
  {
    id: 'lesson-4',
    title: 'Əməliyyat sistemləri',
    level: 'İbtidai',
    durationMinutes: 10,
    xpReward: 60,
    diagramType: 'os',
    summary: 'Windows, macOS, Linux, Android və iOS əməliyyat sistemlərinin iş prinsipi.',
    sections: [
      {
        heading: 'Əməliyyat sistemi nə edir?',
        text: 'Əməliyyat sistemi (ƏS) istifadəçi ilə kompüterin aparat hissələri arasında körpü yaradır. Yaddaşı, faylları, prosessor vaxtını və bütün proqramları idarə edir.',
        example: 'Kompüteri işə saldıqda ilk yüklənən əsas proqram Windows, macOS və ya Linux olur.',
      },
      {
        heading: 'Məşhur əməliyyat sistemləri',
        text: 'Fərdi kompüterlərdə Windows, macOS və açıq mənbəli Linux; mobil cihazlarda isə Android və iOS geniş istifadə olunur.',
        example: 'Linux serverlərdə, bulud sistemlərində və proqramçılar arasında çox məşhurdur.',
      },
    ],
    keyPoints: [
      'ƏS olmadan digər tətbiqi proqramlar işləyə bilməz.',
      'Qrafik interfeys (GUI) pəncərələr və ikonlar vasitəsilə rahat idarəetmə verir.',
      'Android və iOS mobil əməliyyat sistemləridir.',
    ],
    practice: [
      {
        prompt: 'Aşağıdakılardan hansı əməliyyat sistemi DEYİL?',
        options: ['Linux', 'Microsoft Excel', 'macOS'],
        correctIndex: 1,
        feedback: 'Düzdür! Excel elektron cədvəl redaktorudur, əməliyyat sistemi deyil.',
      },
    ],
  },
  {
    id: 'lesson-5',
    title: 'Fayllar və qovluqlar',
    level: 'İbtidai',
    durationMinutes: 9,
    xpReward: 60,
    diagramType: 'files',
    summary: 'Fayl adları, genişlənmələr (.docx, .jpg, .mp3, .py) və qovluq ağacı.',
    sections: [
      {
        heading: 'Fayl və uzantı nədir?',
        text: 'Fayl diskdə adla saxlanılan məlumat vahididir. Fayl adından sonra gələn nöqtə və hərflər onun növünü (genişlənməsini) bildirir.',
        example: 'referat.docx (mətn), foto.png (şəkil), mahni.mp3 (səs), kod.py (Python).',
      },
      {
        heading: 'Qovluqlar (Folders)',
        text: 'Qovluqlar faylları səliqəli şəkildə qruplaşdırmaq üçün istifadə olunan bölmələrdir. Bir qovluğun içində alt qovluqlar yerləşdirilə bilər.',
        example: 'Məktəb -> 6-cı sinif -> İnformatika -> Dərs1.pdf',
      },
    ],
    keyPoints: [
      '.pdf, .docx sənəd; .jpg, .png şəkil; .mp4 video uzantısıdır.',
      'Eyni qovluqda eyni ad və eyni uzantılı iki fayl ola bilməz.',
      'Fayl yolu (Path) faylın diskdəki dəqiq ünvanını göstərir.',
    ],
    practice: [
      {
        prompt: '"sekil.png" faylı hansı növ məlumat saxlayır?',
        options: ['Audio səs', 'Qrafik şəkil', 'Cədvəl'],
        correctIndex: 1,
        feedback: 'Əla! .png genişlənməsi şəkil fayllarına aiddir.',
      },
    ],
  },
  {
    id: 'lesson-6',
    title: 'Microsoft Word',
    level: 'İbtidai',
    durationMinutes: 12,
    xpReward: 65,
    diagramType: 'word',
    summary: 'Mətn sənədlərinin yaradılması, şrift formatlanması və klaviatura qısayolları.',
    sections: [
      {
        heading: 'Mətn redaktoru ilə iş',
        text: 'Microsoft Word məktub, məqalə, hesabat və layihə sənədləri hazırlamaq üçün geniş istifadə olunan mətn redaktorudur.',
        example: 'Ctrl+B mətni qalın (Bold), Ctrl+I maili (Italic), Ctrl+U altıxətli edir.',
      },
      {
        heading: 'Ən vacib klaviatura qısayolları',
        text: 'Sürətli işləmək üçün qısayollar: Ctrl+C (kopyala), Ctrl+X (kəs), Ctrl+V (yapışdır), Ctrl+Z (geri qaytar), Ctrl+S (yadda saxla).',
        example: 'Səhvən abzas sildinizsə, dərhal Ctrl+Z basaraq geri qaytara bilərsiniz.',
      },
    ],
    keyPoints: [
      'Word sənədləri əsasən .docx formatında saxlanılır.',
      'Ctrl+C kopyalayır, Ctrl+X kəsir, Ctrl+V yapışdırır.',
      'Sənədə cədvəl, şəkil, səhifə nömrəsi və başlıq əlavə etmək olar.',
    ],
    practice: [
      {
        prompt: 'Sonuncu əməliyyatı geri qaytarmaq üçün hansı qısayoldan istifadə olunur?',
        options: ['Ctrl + S', 'Ctrl + Z', 'Ctrl + P'],
        correctIndex: 1,
        feedback: 'Doğrudur! Ctrl + Z (Undo) son əməliyyatı ləğv edir.',
      },
    ],
  },
  {
    id: 'lesson-7',
    title: 'Microsoft Excel',
    level: 'Orta',
    durationMinutes: 14,
    xpReward: 75,
    diagramType: 'excel',
    summary: 'Elektron cədvəllər, xanalar, =SUM, =AVERAGE funksiyaları və diaqramlar.',
    sections: [
      {
        heading: 'Sətir, sütun və xana',
        text: 'Excel-də sütunlar hərflərlə (A, B, C), sətirlər rəqəmlərlə (1, 2, 3) işarələnir. Onların kəsişməsi xana (məsələn, B4) adlanır.',
        example: 'A1 xanasında 10, A2 xanasında 20 varsa, A3 xanasına =A1+A2 yazsaq 30 alarıq.',
      },
      {
        heading: 'Əsas düsturlar və funksiyalar',
        text: 'Hər bir Excel düsturu "=" işarəsi ilə başlamalıdır. =SUM(A1:A5) cəmi, =AVERAGE(A1:A5) ədədi ortanı, =MAX(A1:A5) ən böyük ədədi tapır.',
        example: 'Qiymətlərin ortalamasını tapmaq üçün =AVERAGE(B2:B10) yazılır.',
      },
    ],
    keyPoints: [
      'Excel düsturları həmişə bərabərlik (=) işarəsi ilə başlayır.',
      '=SUM() cəmləmə, =MIN() minimum, =COUNT() sayma funksiyasıdır.',
      'Cədvəl verilənlərindən sütunlu və dairəvi diaqramlar qurmaq olar.',
    ],
    practice: [
      {
        prompt: 'Excel-də düstur hansı işarə ilə başlamalıdır?',
        options: ['#', '=', '@'],
        correctIndex: 1,
        feedback: 'Əla! Hər düstur "=" işarəsi ilə başlayır.',
      },
    ],
  },
  {
    id: 'lesson-8',
    title: 'Microsoft PowerPoint',
    level: 'İbtidai',
    durationMinutes: 10,
    xpReward: 65,
    diagramType: 'powerpoint',
    summary: 'Təqdimatların hazırlanması, slayd dizaynı, keçidlər və animasiyalar.',
    sections: [
      {
        heading: 'Təsirli slaydlar yaratmaq',
        text: 'PowerPoint layihə və dərsləri vizual təqdim etmək üçündür. Hər səhifə "slayd" adlanır. Slaydda qısa mətn, aydın başlıq və uyğun illüstrasiyalar olmalıdır.',
        example: 'F5 düyməsi təqdimatı ilk slayddan tam ekran başladır.',
      },
      {
        heading: 'Keçid (Transition) və Animasiya',
        text: 'Transition bir slayddan digərinə keçid effektidir. Animation isə slayd daxilindəki obyektlərin hərəkət effektidir.',
        example: 'Qrafik elementlərinin mərhələli görünməsi üçün Animation istifadə edilir.',
      },
    ],
    keyPoints: [
      'PowerPoint fayl uzantısı .pptx olur.',
      'Slaydlarda mətn sıxlığından qaçmaq üçün 6x6 qaydasından istifadə olunur.',
      'F5 təqdimatı işə salır, Esc isə tam ekrandan çıxır.',
    ],
    practice: [
      {
        prompt: 'PowerPoint-də təqdimatı tam ekran başlatmaq üçün hansı düymə basılır?',
        options: ['F1', 'F5', 'F12'],
        correctIndex: 1,
        feedback: 'Düzdür! F5 düyməsi Slayd Şousunu başladır.',
      },
    ],
  },
  {
    id: 'lesson-9',
    title: 'Alqoritmlər',
    level: 'Orta',
    durationMinutes: 13,
    xpReward: 80,
    diagramType: 'algorithm',
    summary: 'Alqoritmin xassələri və 3 əsas strukturu: xətti, budaqlanan, dövri.',
    sections: [
      {
        heading: 'Alqoritm nədir?',
        text: 'Alqoritm qarşıya qoyulmuş məqsədə çatmaq üçün addımların dəqiq və sonlu ardıcıllığıdır. Xassələri: müəyyənlik, kütləvilik, nəticəvilik və diskretlik.',
        example: 'Yemək resepti və ya bankomatdan pul çıxarma addımları alqoritmə nümunədir.',
      },
      {
        heading: 'Alqoritmin 3 növü',
        text: '1) Xətti: addımlar ardıcıl icra olunur. 2) Budaqlanan: şərtdən asılı olaraq yol seçilir. 3) Dövri: eyni əməliyyat şərt ödənənə qədər təkrarlanır.',
        example: 'Əgər yağış yağırsa -> çətir götür, əks halda -> eynək tax (Budaqlanan alqoritm).',
      },
    ],
    keyPoints: [
      'Alqoritm mütləq sonlu sayda addımda nəticə verməlidir.',
      'Budaqlanan alqoritmdə şərt yoxlanışı olur.',
      'Dövri alqoritm təkrarlanan əməliyyatları avtomatlaşdırır.',
    ],
    practice: [
      {
        prompt: '"Əgər bal >= 50 isə keçdin, əks halda qaldın" hansı alqoritm növüdür?',
        options: ['Xətti', 'Budaqlanan', 'Dövri'],
        correctIndex: 1,
        feedback: 'Əla! Şərtə görə iki yoldan biri seçildiyi üçün budaqlanan alqoritmdir.',
      },
    ],
  },
  {
    id: 'lesson-10',
    title: 'Blok-sxemlər',
    level: 'Orta',
    durationMinutes: 12,
    xpReward: 80,
    diagramType: 'flowchart',
    summary: 'Oval, düzbucaqlı, paraleloqram və romb fiqurları ilə alqoritmin qrafik təsviri.',
    sections: [
      {
        heading: 'Blok-sxem fiqurları',
        text: 'Blok-sxem alqoritmin vizual təsviridir: Oval (Başlanğıc/Son), Paraleloqram (Daxiletmə/Çıxarma), Düzbucaqlı (Hesablama/Proses), Romb (Şərt).',
        example: 'İki ədədin böyüyünü taparkən "A > B?" sualı romb fiqurunun içində yazılır.',
      },
      {
        heading: 'Axın oxları',
        text: 'Fiqurlar bir-birinə axın istiqamətini göstərən oxlarla birləşir. Rombdan həmişə iki çıxış oxu çıxır: "Hə" və "Yox".',
        example: 'Başla -> X daxil et -> X > 0? (Romb) -> Çap et -> Son.',
      },
    ],
    keyPoints: [
      'Oval — Başlanğıc və Son blokudur.',
      'Romb — Şərt yoxlama blokudur.',
      'Düzbucaqlı — Hesablama və mənimsətmə əməliyyatları üçündür.',
    ],
    practice: [
      {
        prompt: 'Blok-sxemdə şərt yoxlanışı hansı fiqurla göstərilir?',
        options: ['Oval', 'Düzbucaqlı', 'Romb'],
        correctIndex: 2,
        feedback: 'Doğrudur! Şərt həmişə romb fiqurunda yazılır.',
      },
    ],
  },
  {
    id: 'lesson-11',
    title: 'İkilik say sistemi',
    level: 'Orta',
    durationMinutes: 14,
    xpReward: 85,
    diagramType: 'binary',
    summary: 'Kompüterlərin dili: 0 və 1-lər, onluq ədədin ikiliyə və tərsinə çevrilməsi.',
    sections: [
      {
        heading: 'Niyə 0 və 1?',
        text: 'Kompüterin prosessoru milyonlarla elektron açardan (tranzistordan) ibarətdir. Elektrik siqnalı varsa 1 (Açıq), yoxdursa 0 (Qapalı) hesab olunur.',
        example: 'İkilik sistemdə yalnız iki rəqəm var: 0 və 1. Sistemin əsası 2-dir.',
      },
      {
        heading: 'Çevirmə qaydası',
        text: 'İkilikdən onluğa çevirmək üçün sağdan sola 2-nin qüvvətləri (1, 2, 4, 8, 16...) ilə vurub toplayırıq. Məsələn: 1011₂ = 1×8 + 0×4 + 1×2 + 1×1 = 11₁₀.',
        example: 'Onluq 13 ədədini 2-yə bölərək qalıqları tərsinə yazsaq: 1101₂ alarıq.',
      },
    ],
    keyPoints: [
      'İkilik sistemdə yalnız 0 və 1 rəqəmləri işlənir.',
      'Sağdan sola mərtəbə çəkiləri: 1, 2, 4, 8, 16, 32, 64, 128.',
      'Onluqdan ikiliyə keçid 2-yə bölmə və qalıqları sondan əvvələ yazmaqla edilir.',
    ],
    practice: [
      {
        prompt: 'İkilik 1010₂ ədədi onluq sistemdə neçədir?',
        options: ['8', '10', '12'],
        correctIndex: 1,
        feedback: 'Əla! 1×8 + 0×4 + 1×2 + 0×1 = 10.',
      },
    ],
  },
  {
    id: 'lesson-12',
    title: 'Say sistemləri',
    level: 'İrəli',
    durationMinutes: 15,
    xpReward: 90,
    diagramType: 'numbers',
    summary: 'Onluq (10), İkilik (2), Səkkizlik (8) və Onaltılıq (16) say sistemləri.',
    sections: [
      {
        heading: 'Onaltılıq (Hexadecimal) sistem',
        text: 'Onaltılıq sistemdə 0–9 rəqəmlərindən sonra 10–15 ədədləri A, B, C, D, E, F hərfləri ilə göstərilir: A=10, B=11, C=12, D=13, E=14, F=15.',
        example: 'Veb dizaynda #FF0000 qırmızı rəngi bildirir (FF = 255).',
      },
      {
        heading: 'Səkkizlik və qısa çevirmələr',
        text: 'Səkkizlik sistem (0–7) hər 3 bitə, onaltılıq sistem isə hər 4 bitə uyğun gəlir. Məsələn: 1111₂ = F₁₆ = 15₁₀.',
        example: '1A₁₆ = 1×16 + 10×1 = 26₁₀.',
      },
    ],
    keyPoints: [
      'Səkkizlik sistemdə ən böyük rəqəm 7-dir.',
      'Onaltılıq sistemdə F hərfi 15 qiymətinə bərabərdir.',
      '4 ikilik bit = 1 onaltılıq rəqəm.',
    ],
    practice: [
      {
        prompt: 'Onaltılıq say sistemində "C" hərfi neçəyə bərabərdir?',
        options: ['10', '12', '14'],
        correctIndex: 1,
        feedback: 'Düzdür! A=10, B=11, C=12.',
      },
    ],
  },
  {
    id: 'lesson-13',
    title: 'Verilənlər və informasiya',
    level: 'Başlanğıc',
    durationMinutes: 9,
    xpReward: 55,
    diagramType: 'data',
    summary: 'Xam verilənlər (Data), emal olunmuş informasiya və ölçü vahidləri.',
    sections: [
      {
        heading: 'Verilənlər və informasiya fərqi',
        text: 'Verilənlər (Data) hələ məna kəsb etməyən xam faktlardır (məsələn: "38, 39"). İnformasiya isə kontekst verilmiş və qərar qəbul etməyə yarayan məlumatdır ("Bu gün temperatur 38°C-dir").',
        example: 'İmtahan ballarının siyahısı data, sinfin orta balı və dərəcəsi informasiyadır.',
      },
      {
        heading: 'Ölçü vahidləri nərdivanı',
        text: '1 Bayt = 8 bit; 1 KB = 1024 Bayt; 1 MB = 1024 KB; 1 GB = 1024 MB; 1 TB = 1024 GB.',
        example: 'Adi MP3 mahnı təxminən 4 MB, HD film isə 2–4 GB yer tutur.',
      },
    ],
    keyPoints: [
      'Data xam faktlardır, informasiya isə emal edilmiş mənalı nəticədir.',
      '1 Kilobayt 1024 baytdır.',
      'Böyük ölçü vahidləri: MB, GB, TB, PB.',
    ],
    practice: [
      {
        prompt: 'Aşağıdakı ölçü vahidlərindən hansı ən böyükdür?',
        options: ['500 MB', '2 GB', '1000 KB'],
        correctIndex: 1,
        feedback: 'Doğrudur! 2 GB = 2048 MB olduğundan ən böyüyü budur.',
      },
    ],
  },
  {
    id: 'lesson-14',
    title: 'İnternet və kibertəhlükəsizlik',
    level: 'Orta',
    durationMinutes: 13,
    xpReward: 85,
    diagramType: 'cyber',
    summary: 'HTTP/HTTPS, güclü şifrələr, 2FA, fişinq hücumları və rəqəmsal gigiyena.',
    sections: [
      {
        heading: 'Təhlükəsiz bağlantı (HTTPS) və 2FA',
        text: 'Brauzerdə ünvan qarşısındakı kilid işarəsi və HTTPS məlumatların şifrələndiyini göstərir. İki faktorlu təsdiqləmə (2FA) paroldan əlavə təsdiq kodu ilə hesabı qoruyur.',
        example: 'Parolunuz "zuleykha123" yox, "Z#9kL!m2026@" kimi uzun və mürəkkəb olmalıdır.',
      },
      {
        heading: 'Fişinq (Phishing) təhlükəsi',
        text: 'Dələduzlar rəsmi bank və ya sosial şəbəkəyə bənzər saxta link göndərərək şifrənizi oğurlamağa çalışırlar. Həmişə domen adını yoxlayın.',
        example: '"instagram-support-free.xyz" saxta domendir, rəsmi domen "instagram.com"-dur.',
      },
    ],
    keyPoints: [
      'Şifrə ən azı 12 simvol, böyük/kiçik hərf, rəqəm və simvoldan ibarət olmalıdır.',
      'Şübhəli linklərə şifrə və ya bank kartı məlumatı daxil etməyin.',
      'İctimai Wi-Fi şəbəkələrində məxfi əməliyyatlar aparmayın.',
    ],
    practice: [
      {
        prompt: 'Saxta e-poçt və ya SMS vasitəsilə şifrə oğurlamağa çalışan hücum nə adlanır?',
        options: ['Renderinq', 'Fişinq (Phishing)', 'Defraqmentasiya'],
        correctIndex: 1,
        feedback: 'Əla! Fişinq istifadəçini aldadaraq məxfi məlumat əldə etmə üsuludur.',
      },
    ],
  },
  {
    id: 'lesson-15',
    title: 'Proqramlaşdırmanın əsasları',
    level: 'İrəli',
    durationMinutes: 14,
    xpReward: 95,
    diagramType: 'programming',
    summary: 'Dəyişənlər, verilənlər tipləri, şərt operatorları, dövrlər və funksiyalar.',
    sections: [
      {
        heading: 'Dəyişənlər və verilən tipləri',
        text: 'Dəyişən kompüter yaddaşında məlumat saxlayan adlandırılmış qutudur. Əsas tiplər: tam ədəd (int), onluq ədəd (float), mətn (string), məntiqi (boolean: True/False).',
        example: 'ad = "Züleyxa" (String), yas = 15 (Integer), aktiv = True (Boolean).',
      },
      {
        heading: 'Şərtlər, dövrlər və funksiyalar',
        text: 'if/else şərtə görə qərar verir. for/while dövrləri əməliyyatı təkrarlayır. Funksiyalar isə təkrar istifadə olunan kod bloklarıdır.',
        example: 'Kompilyator kodu bütövlükdə, interpretator isə sətir-sətir maşın dilinə çevirir.',
      },
    ],
    keyPoints: [
      'Dəyişən adları rəqəmlə başlaya bilməz və boşluq saxlamır.',
      'Boolean tipi yalnız True (Doğru) və ya False (Yanlış) olur.',
      'Funksiyalar kodu səliqəli və təkrarolunmaz saxlayır.',
    ],
    practice: [
      {
        prompt: '"Salam" mətni hansı verilən tipinə aiddir?',
        options: ['Integer', 'Boolean', 'String'],
        correctIndex: 2,
        feedback: 'Düzdür! Dırnaq içindəki mətn ifadələri String adlanır.',
      },
    ],
  },
  {
    id: 'lesson-16',
    title: 'Python proqramlaşdırma',
    level: 'İrəli',
    durationMinutes: 16,
    xpReward: 100,
    diagramType: 'python',
    summary: 'Python sintaksisi, print(), input(), if/else və for dövrləri ilə praktiki kod.',
    sections: [
      {
        heading: 'İlk Python proqramı',
        text: 'Python sadə və oxunaqlı sintaksisə malikdir. Ekrana çıxarmaq üçün print(), istifadəçidən məlumat almaq üçün input() istifadə olunur. Python-da boşluqlar (indentation) blokları ayırır.',
        example: 'ad = input("Adın nədir? ")\nprint("Salam,", ad)',
      },
      {
        heading: 'Dövr və siyahılar (List)',
        text: 'Siyahılar birdən çox elementi saxlayır: qiymetler = [90, 85, 100]. for i in range(5): 0-dan 4-ə qədər 5 dəfə təkrar edir.',
        example: 'for x in [1, 2, 3]:\n    print(x * 2)  # Çıxış: 2, 4, 6',
      },
    ],
    keyPoints: [
      'print("Salam") ekrana mətn yazdırır.',
      '== bərabərliyi yoxlayır, = isə qiymət mənimsədir.',
      'range(5) 0, 1, 2, 3, 4 ardıcıllığını yaradır.',
    ],
    practice: [
      {
        prompt: 'Python-da "for i in range(3):" dövrü neçə dəfə icra olunur?',
        options: ['2 dəfə', '3 dəfə', '4 dəfə'],
        correctIndex: 1,
        feedback: 'Əla! i = 0, 1, 2 qiymətləri ilə cəmi 3 dəfə işləyir.',
      },
    ],
  },
  {
    id: 'lesson-17',
    title: 'HTML və CSS',
    level: 'Ekspert',
    durationMinutes: 16,
    xpReward: 110,
    diagramType: 'web',
    summary: 'Veb səhifələrin strukturu (HTML teqləri) və vizual üslubları (CSS).',
    sections: [
      {
        heading: 'HTML — Vebin strukturu',
        text: 'HTML (HyperText Markup Language) teqlərdən istifadə edərək veb səhifənin strukturunu qurur: <h1> başlıq, <p> abzas, <a href="..."> keçid, <img src="..."> şəkil.',
        example: '<h1>Xoş gəlmisiniz</h1>\n<p>Bu mənim ilk veb səhifəmdir.</p>',
      },
      {
        heading: 'CSS — Rənglər və düzülüş',
        text: 'CSS (Cascading Style Sheets) HTML elementlərinə rəng, şrift, daxili/xarici boşluq (padding/margin) və Flexbox/Grid düzülüşü verir.',
        example: 'h1 { color: #7c3aed; font-size: 32px; }',
      },
    ],
    keyPoints: [
      'HTML struktur, CSS dizayn, JavaScript isə interaktivlik üçündür.',
      '<a> teqi hiperkeçid (link) yaratmaq üçün istifadə edilir.',
      'CSS-də Flexbox elementləri səliqəli sıraya düzməyi asanlaşdırır.',
    ],
    practice: [
      {
        prompt: 'HTML-də ən böyük əsas başlıq teqi hansıdır?',
        options: ['<h6>', '<p>', '<h1>'],
        correctIndex: 2,
        feedback: 'Tamamilə doğrudur! <h1> ən yüksək səviyyəli başlıq teqidir.',
      },
    ],
  },
  {
    id: 'lesson-18',
    title: 'Süni intellekt',
    level: 'Ekspert',
    durationMinutes: 15,
    xpReward: 120,
    diagramType: 'ai',
    summary: 'Maşın öyrənməsi (ML), neyron şəbəkələri, dil modelləri və AI etikası.',
    sections: [
      {
        heading: 'Süni intellekt necə öyrənir?',
        text: 'Ənənəvi proqramda qaydaları insan yazır. Maşın Öyrənməsində (Machine Learning) isə kompüterə minlərlə nümunə verilir və o, qanunauyğunluqları özü öyrənir.',
        example: 'Minlərlə pişik və it şəkli görən model yeni şəkildə heyvanı ayırd edə bilir.',
      },
      {
        heading: 'Dil modelləri və məsuliyyətli istifadə',
        text: 'Müasir dil modelləri kontekstə görə cavab yaradır, lakin bəzən səhv edə bilər (hallüsinasiya). Faktları yoxlamaq və məxfi məlumatları paylaşmamaq vacibdir.',
        example: 'Süni intellekt öyrənmə köməkçisidir, lakin tənqidi düşünməni əvəz etmir.',
      },
    ],
    keyPoints: [
      'Machine Learning süni intellektin əsas alt sahəsidir.',
      'Neyron şəbəkələri insan beynindəki neyronların iş prinsipindən ilhamlanıb.',
      'AI-dən etik, təhlükəsiz və məsuliyyətli istifadə etmək vacibdir.',
    ],
    practice: [
      {
        prompt: 'Kompüterin nümunə məlumatlardan özünün öyrənməsi nə adlanır?',
        options: ['Maşın öyrənməsi (Machine Learning)', 'Formatlama', 'Kompilyasiya'],
        correctIndex: 0,
        feedback: 'Əla! Maşın öyrənməsi AI sistemlərinin verilənlərdən öyrənmə metodudur.',
      },
    ],
  },
];
