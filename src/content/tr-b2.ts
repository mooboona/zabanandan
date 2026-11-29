// Turkish content — B2 path (orta-ileri seviye). Appended to tr.ts via spreads; A1/A2/B1 untouched.
// Dialogues continue B1 with tr-dlg-08..09; culture notes continue with tr-cul-06..07.
import type { CultureNote, LevelExam, Lesson, Module, StructuredDialogue, VocabEntry } from "@/lib/content/types";

export const b2Vocab: VocabEntry[] = [
  // m0 — گذار به B2: واژگان روایت
  { id: "tr-b2-w001", term: "oysaki", meaningFa: "حال آنکه؛ با آنکه (خلاف تصور)", pronunciation: "اویساکی", pos: "conj", level: "B2", topic: "story", example: { text: "Sanıyordum ki sınav çok zor; oysaki kolaydı.", fa: "فکر می‌کردم امتحان خیلی سخت است؛ حال آنکه آسان بود." }, noteFa: "حرف ربط تضاد است: جمله‌ی بعدش خلاف انتظار گوینده را می‌آورد؛ شکل کوتاه oysa هم رایج است." },
  { id: "tr-b2-w002", term: "yolculuk", meaningFa: "سفر؛ راهپیمایی", pronunciation: "یولجولوک", pos: "n", level: "B2", topic: "story", example: { text: "Uzun bir tren yolculuğundan sonra eve vardım.", fa: "بعد از یک سفر قطار طولانی به خانه رسیدم." }, noteFa: "معادل رسمی‌ترِ seyahat؛ ترکیب‌ها: tren yolculuğu (سفر قطاری)، uçak yolculuğu (سفر پروازی)." },
  { id: "tr-b2-w003", term: "hatırlatmak", meaningFa: "به یاد آوردن؛ یادآوری کردن", pronunciation: "حاتِرلاتماک", pos: "v", level: "B2", topic: "story", example: { text: "Bu şarkı bana eskileri hatırlatıyor.", fa: "این آهنگ قدیمی‌ها را به یادم می‌آورد." }, noteFa: "X'i Y'ye hatırlatmak: چیز X را به یاد Y می‌اندازد؛ خودِ فاعل یادش بیاید hatırlamak است." },

  // m0-l1 — پس‌زمینه‌ی روایت
  { id: "tr-b2-w004", term: "aniden", meaningFa: "ناگهان؛ یک‌باره", pronunciation: "انیدِن", pos: "adv", level: "B2", topic: "narrative", example: { text: "Kapı aniden açıldı ve herkes sustu.", fa: "در یک‌باره باز شد و همه ساکت شدند." }, synonyms: ["birden"], noteFa: "در وسط روایت، رویدادِ ناگهانی را معرفی می‌کند؛ -iyordu پس‌زمینه + aniden … -di الگوی کلاسیک است." },
  { id: "tr-b2-w005", term: "gökyüzü", meaningFa: "آسمان (گنبد آسمان)", pronunciation: "گوکیوزو", pos: "n", level: "B2", topic: "narrative", example: { text: "Gökyüzü kararıyordu; yağmur yaklaşıyordu.", fa: "آسمان تاریک می‌شد؛ باران نزدیک می‌شد." }, noteFa: "gök (آسمان) + yüz (رو): «روی آسمان»؛ در پس‌زمینه‌های روایت پرکاربرد است." },
  { id: "tr-b2-w006", term: "sonradan", meaningFa: "بعداً؛ بعدها", pronunciation: "سونرادان", pos: "adv", level: "B2", topic: "narrative", example: { text: "Sonradan anladım ki yanlış kişiyi aramışım.", fa: "بعدها فهمیدم اشتباهی فرد دیگری را صدا زده بودم." }, noteFa: "برای چیزی که بعد از واقعه معلوم شد؛ با -mış خوب هم‌نشین است: sonradan … -mış." },

  // m0-l2 — پیوند روایت
  { id: "tr-b2-w007", term: "bir gün", meaningFa: "روزی؛ روزی از روزها", pronunciation: "بیر گون", pos: "adv", level: "B2", topic: "story", example: { text: "Bir gün eski evimize döndük.", fa: "روزی به خانه‌ی قدیمی‌مان برگشتیم." }, noteFa: "شروع یک رویداد معین در گذشته؛ «روزی روزگاری» فارسی، در ترکی bir zamanlar است." },
  { id: "tr-b2-w008", term: "derken", meaningFa: "در همین گیرودار؛ ناگهان", pronunciation: "دِرکِن", pos: "adv", level: "B2", topic: "story", example: { text: "Çorba pişiriyordum, derken elektrikler gitti.", fa: "آشپزی می‌کردم، در همین گیرودار برق‌ها رفت." }, noteFa: "همیشه وسط روایت می‌آید و پیچش داستان را معرفی می‌کند؛ جای خالی آن را tam … -yorken هم می‌گیرد." },
  { id: "tr-b2-w009", term: "bu arada", meaningFa: "در این میان؛ ضمناً؛ راستی", pronunciation: "بو آرادا", pos: "adv", level: "B2", topic: "story", example: { text: "Bu arada sana bir haber vermem lazım.", fa: "ضمناً باید یک خبر به تو بدهم." }, noteFa: "از موضوع اصلی کنار می‌زند و نکته‌ای کناری می‌گوید؛ در مکالمه معادل «راستی»." },

  // m1 — توانایی و احتمال در گذشته
  { id: "tr-b2-w010", term: "imkânsız", meaningFa: "غیرممکن", pronunciation: "ایمکانسِز", pos: "adj", level: "B2", topic: "past", example: { text: "Bu koşullarda zamanında bitirmek imkânsızdı.", fa: "در این شرایط به‌موقع تمام کردن غیرممکن بود." }, antonyms: ["mümkün"], noteFa: "imkân (B1) + -sız؛ با جمله‌های گذشته پرکاربرد است: imkânsızdı (غیرممکن بود)." },
  { id: "tr-b2-w011", term: "fırsat", meaningFa: "فرصت؛ امکان", pronunciation: "فِرصات", pos: "n", level: "B2", topic: "past", example: { text: "Gençken çok fırsatım vardı ama değerini bilmedim.", fa: "جوانی فرصت‌های زیادی داشتم اما قدرشان را ندانستم." }, noteFa: "X'e fırsat vermek (فرصت دادن)، fırsatı kaçırmak (فرصت را از دست دادن) — دو الگوی کلیدی." },
  { id: "tr-b2-w012", term: "kaçırmak", meaningFa: "از دست دادن (قطار، فرصت، خبر)", pronunciation: "کاچِرماک", pos: "v", level: "B2", topic: "past", example: { text: "Son treni kaçırdım; evde kaldım.", fa: "آخرین قطار را از دست دادم؛ خانه ماندم." }, noteFa: "مفعولش ملکی می‌گیرد: otobüsü/treni/fırsatı kaçırmak؛ «قطار را از دست دادن» نه «قطار دیر شد» (train gecikti)." },

  // m1-l1 — استنتاج گذشته
  { id: "tr-b2-w013", term: "şüpheli", meaningFa: "مشکوک؛ مظنون", pronunciation: "شوهِلی", pos: "adj", level: "B2", topic: "guessing", example: { text: "Polis iki şüpheliyi gözaltına aldı.", fa: "پلیس دو مظنون را بازداشت کرد." }, noteFa: "هم صفت است (şüpheli bir durum — وضعیت مشکوک) هم اسم: şüpheliler (مظنون‌ها)." },
  { id: "tr-b2-w014", term: "kanıt", meaningFa: "دلیل؛ مدرک", pronunciation: "کنیت", pos: "n", level: "B2", topic: "guessing", example: { text: "Polis masada önemli bir kanıt buldu.", fa: "پلیس روی میز مدرک مهمی پیدا کرد." }, noteFa: "kanıt bulmak (مدرک پیدا کردن)؛ در ماوول‌های استدلال هم می‌بینید: kanıt olarak (به‌عنوان مدرک)." },
  { id: "tr-b2-w015", term: "tanıdık", meaningFa: "آشنا (به چشم آشنایی)", pronunciation: "تانِدِک", pos: "adj", level: "B2", topic: "guessing", example: { text: "Bu yüz bana çok tanıdık geldi.", fa: "این چهره برایم خیلی آشنا آمد." }, noteFa: "از tanımak (شناختن) ساخته شده؛ tanıdık bir yüz (چهره‌ی آشنا)، tanıdık gelmek (آشنا به‌نظر رسیدن)." },

  // m1-l2 — قیدهای گمان
  { id: "tr-b2-w016", term: "herhalde", meaningFa: "حتماً؛ احتمالاً (گمانِ قوی)", pronunciation: "هِرحَلده", pos: "adv", level: "B2", topic: "guessing", example: { text: "Telefona cevap vermiyor; herhalde uyuyor.", fa: "جواب تلفن نمی‌دهد؛ حتماً خواب است." }, noteFa: "گمان قوی بر پایه‌ی نشانه‌ها؛ در گذشته هم می‌آید: Herhalde unuttu. با kesinlikle (قطعاً) اشتباه نگیرید." },
  { id: "tr-b2-w017", term: "galiba", meaningFa: "به‌گمانم؛ ظاهراً", pronunciation: "گالِیبا", pos: "adv", level: "B2", topic: "guessing", example: { text: "Galiba toplantıya katılmadı; yorgundu.", fa: "ظاهراً در جلسه شرکت نکرد؛ خسته بود." }, synonyms: ["herhalde"], noteFa: "گفتاری‌تر از herhalde و گمانِ کم‌اطمینان‌تر می‌دهد: Galiba yarın gelir (شاید بیاید)." },
  { id: "tr-b2-w018", term: "tahmin", meaningFa: "حدس؛ پیش‌بینی", pronunciation: "تحمین", pos: "n", level: "B2", topic: "guessing", example: { text: "Tahminimce sınav zor olacak.", fa: "به حدسم امتحان سخت خواهد بود." }, related: ["tahmin etmek"], noteFa: "دو الگوی رایج: tahminimce (به حدس من) و tahminime göre (بر اساس حدس من)." },

  // m2 — شرط‌های گذشته و حسرت
  { id: "tr-b2-w019", term: "pişman", meaningFa: "پشیمان", pronunciation: "پیشمان", pos: "adj", level: "B2", topic: "regret", example: { text: "Kararımdan çok pişmanım.", fa: "از تصمیمم خیلی پشیمانم." }, related: ["pişmanlık"], noteFa: "X'ten pişman olmak: از X پشیمان بودن؛ مفعولش پسوند -den می‌گیرد." },
  { id: "tr-b2-w020", term: "aksine", meaningFa: "برخلاف آن؛ بر عکس", pronunciation: "اکسینه", pos: "conj", level: "B2", topic: "regret", example: { text: "Sanıldığı gibi kolay değildi; aksine, her aşama bir sorun çıktı.", fa: "طبق تصور آسان نبود؛ برعکس، هر مرحله یک دردسر بیرون آمد." }, noteFa: "بعد از جمله‌ی منفی می‌آید و روایت را برمی‌گرداند؛ در استدلال هم همین کار را می‌کند." },
  { id: "tr-b2-w021", term: "boşa", meaningFa: "بیهوده؛ بی‌فایده", pronunciation: "بوشا", pos: "adv", level: "B2", topic: "regret", example: { text: "Bütün o emek boşa gitti.", fa: "تمام آن زحمت هدر رفت." }, related: ["boşa çıkarmak"], noteFa: "boşa gitmek (هدر رفتن) و boşa çıkarmak (بی‌اثر کردن) — دو ترکیب پرکاربرد جملات حسرت." },

  // m2-l1 — کنرفکت‌فکت
  { id: "tr-b2-w022", term: "meslek", meaningFa: "حرفه؛ شغلِ تخصصی", pronunciation: "مِسلَک", pos: "n", level: "B2", topic: "work", example: { text: "Öğretmenlik çok değerli bir meslektir.", fa: "معلمی حرفه‌ای ارزشمند است." }, noteFa: "meslek ≠ iş: meslek حرفه‌ی بلندمدت است، iş کار روزمره؛ meslek sahibi olmak (حرفه‌دار بودن)." },
  { id: "tr-b2-w023", term: "kariyer", meaningFa: "مسیر شغلی؛ کاریه", pronunciation: "کارییر", pos: "n", level: "B2", topic: "work", example: { text: "Kariyerini değiştirmek için otuz yaşında okula döndü.", fa: "برای تغییر مسیر شغلی، در سی سالگی به مدرسه برگشت." }, noteFa: "واژه‌ی قرضی از فرانسوی؛ kariyer yapmak (مسیر شغلی داشتن)، kariyer planı (برنامه‌ی شغلی)." },
  { id: "tr-b2-w024", term: "hayal kırıklığı", meaningFa: "ناکامی؛ مأیوسی", pronunciation: "هایال کِرِکلِغی", pos: "n", level: "B2", topic: "emotion", example: { text: "Sonuç herkes için büyük bir hayal kırıklığıydı.", fa: "نتیجه برای همه یک ناکامی بزرگ بود." }, related: ["hayal"], noteFa: "hayal (رؤیا) + kırıklığı (شکستگی)؛ فعلش: hayal kırıklığına uğramak (ناکام شدن)." },

  // m2-l2 — آرزوها
  { id: "tr-b2-w025", term: "keşke", meaningFa: "کاش", pronunciation: "کِشکِ", pos: "interj", level: "B2", topic: "wishes", example: { text: "Keşke biraz daha uzun kalsaydık.", fa: "کاش کمی بیشتر می‌ماندیم." }, noteFa: "بعد از keşke همیشه کیپِ شرط می‌آید: keşke gelse (کاش بیاید)، keşke gelseydi (کاش می‌آمد)." },
  { id: "tr-b2-w026", term: "arzu", meaningFa: "آرزو؛ خواسته", pronunciation: "آرزو", pos: "n", level: "B2", topic: "wishes", example: { text: "Bütün arzuları gerçek olmadı.", fa: "همه‌ی آرزوهایش برآورده نشد." }, noteFa: "شکل رسمی‌ترِ istek؛ arzu etmek (آرزو کردن)، arzuya göre (به دلخواه)." },
  { id: "tr-b2-w027", term: "pişmanlık", meaningFa: "پشیمانی", pronunciation: "پیشمانلِک", pos: "n", level: "B2", topic: "wishes", example: { text: "Ayrılma kararına çok pişmanlık duydum.", fa: "به تصمیم جدایی خیلی پشیمانی کشیدم." }, related: ["pişman"], noteFa: "pişmanlık duymak (پشیمانی حس‌کردن) و pişmanlık getirmek (پشیمانی به‌بارآوردن)." },

  // m3 — مجهول: فعل‌های خبری
  { id: "tr-b2-w028", term: "imzalamak", meaningFa: "امضا کردن", pronunciation: "ایمزالاماک", pos: "v", level: "B2", topic: "process", example: { text: "Sözleşmeyi iki taraf da imzaladı.", fa: "هر دو طرف قرارداد را امضا کردند." }, related: ["imza"], noteFa: "imza atmak هم رایج است؛ مجهولش کلیدی است: sözleşme imzalandı (قرارداد امضا شد)." },
  { id: "tr-b2-w029", term: "kurmak", meaningFa: "بنا نهادن؛ تأسیس کردن؛ راه‌اندازی کردن", pronunciation: "کورماک", pos: "v", level: "B2", topic: "process", example: { text: "Babam 1998'de küçük bir fabrika kurdu.", fa: "پدرم در ۱۹۹۸ کارخانه‌ی کوچکی راه‌اندازی کرد." }, noteFa: "مجهولش در اخبار مدام است: şirket 2010'da kuruldu (شرکت در ۲۰۱۰ تأسیس شد)." },
  { id: "tr-b2-w030", term: "tasarlamak", meaningFa: "طراحی کردن", pronunciation: "تاسارلاماک", pos: "v", level: "B2", topic: "process", example: { text: "Bu bina genç bir mimar tarafından tasarlandı.", fa: "این ساختمان توسط معمار جوانی طراحی شد." }, related: ["tasarım"], noteFa: "tasarım (طراحی)؛ tasarım yarışması (مسابقه‌ی طراحی) — مثال سالم از مجهول با tarafından." },

  // m3-l1 — زبان خبر
  { id: "tr-b2-w031", term: "açıklamak", meaningFa: "اعلام کردن؛ توضیح دادن", pronunciation: "آچِکلاماک", pos: "v", level: "B2", topic: "news", example: { text: "Belediye, yeni projeyi dün açıkladı.", fa: "شهرداری پروژه‌ی جدید را دیروز اعلام کرد." }, noteFa: "در اخبار معمولاً مجهول می‌آید: açıklandı (اعلام شد)، açıklanıyor (در حال اعلام شدن)." },
  { id: "tr-b2-w032", term: "onaylamak", meaningFa: "تأیید کردن", pronunciation: "اونایلاماک", pos: "v", level: "B2", topic: "news", example: { text: "Parlamento, yeni yasayı dün onayladı.", fa: "پارلمان قانون جدید را دیروز تأیید کرد." }, antonyms: ["reddetmek"], noteFa: "X'i onaylamak؛ مجهولِ پرتکرار اخبار: onaylandı (تأیید شد)." },
  { id: "tr-b2-w033", term: "ertelemek", meaningFa: "به تعویق انداختن؛ موکول کردن", pronunciation: "اِرتِلِمَک", pos: "v", level: "B2", topic: "news", example: { text: "Etkinlik hava koşulları nedeniyle ertelendi.", fa: "رویداد به دلیل شرایط جوی به تعویق افتاد." }, noteFa: "ertelemek (X را عقب انداختن — متعدی) ≠ gecikmek (خودش دیر شد — لازم)؛ ertelendi (عقب افتاد)." },

  // m3-l2 — علت و مجهول
  { id: "tr-b2-w034", term: "yasaklamak", meaningFa: "ممنوع کردن", pronunciation: "یاساکلاماک", pos: "v", level: "B2", topic: "news", example: { text: "Şehir merkezinde sigara içmek yasaklandı.", fa: "کشیدن سیگار در مرکز شهر ممنوع شد." }, noteFa: "yasak (ممنوعیت)؛ «ممنوع بودن» را yasak olmak هم می‌گوید: burada park yasak." },
  { id: "tr-b2-w035", term: "engellemek", meaningFa: "مانع شدن؛ سد کردن", pronunciation: "اِنگِلِمَک", pos: "v", level: "B2", topic: "news", example: { text: "Kaza, trafiği saatlerce engelledi.", fa: "تصادف ساعت‌ها تردد را مسدود کرد." }, noteFa: "engel (مانع)؛ X'e engel olmak (مانع X شدن) لازم است، engellemek متعدی است: trafiği engellemek." },
  { id: "tr-b2-w036", term: "yenilemek", meaningFa: "نوسازی کردن؛ تازه کردن", pronunciation: "یِنیلِمَک", pos: "v", level: "B2", topic: "process", example: { text: "Eski köprü yenilendi ve trafiğe açıldı.", fa: "پل قدیمی نوسازی شد و به تردد باز شد." }, related: ["yeni"], noteFa: "yenilemek (X را نو کردن) ≠ yenilmek (باخوردن!) — تکیه و کانتکست مهم است." },

  // m4 — گفتار نقل‌شده
  { id: "tr-b2-w037", term: "açıklama", meaningFa: "بیانیه؛ توضیحِ رسمی", pronunciation: "آچِکلاما", pos: "n", level: "B2", topic: "reporting", example: { text: "Şirket basınla kısa bir açıklama yaptı.", fa: "شرکت با مطبوعات بیانیه‌ی کوتاهی داد." }, related: ["açıklamak"], noteFa: "açıklama yapmak (بیانیه دادن) — کالیب ثابت مکاتبات و مطبوعات." },
  { id: "tr-b2-w038", term: "iddia", meaningFa: "ادعا", pronunciation: "ایدیا", pos: "n", level: "B2", topic: "reporting", example: { text: "Bu iddianın hiçbir kanıtı yok.", fa: "این ادعا هیچ مدارکی ندارد." }, related: ["iddia etmek"], noteFa: "iddia etmek (ادعا کردن)؛ iddiaya göre (به ادعای…) — در نقلِ حرف‌های تأییدنشده." },
  { id: "tr-b2-w039", term: "uyarmak", meaningFa: "هشدار دادن", pronunciation: "اویارماک", pos: "v", level: "B2", topic: "reporting", example: { text: "Meteoroloji, sakinleri sağanak hakkında uyardı.", fa: "سازمان هواشناسی ساکنان را درباره‌ی رگبار باران هشدار داد." }, related: ["uyarı"], noteFa: "X'i Y hakkında uyarmak؛ uyarı (هشدار) — tehlike uyarısı (هشدار خطر)." },

  // m4-l1 — دستورهای نقل‌شده
  { id: "tr-b2-w040", term: "emir", meaningFa: "دستور؛ فرمان", pronunciation: "امیر", pos: "n", level: "B2", topic: "reporting", example: { text: "Patron tüm dokümanların arşivlenmesini emretti.", fa: "مدیر امر کرد همه‌ی مدارک بایگانی شوند." }, related: ["emir vermek"], noteFa: "emir vermek (دستور دادن)، emretmek رسمی‌تر؛ گرامر هم دارد: emir cümlesi (جمله‌ی امری)." },
  { id: "tr-b2-w041", term: "rica etmek", meaningFa: "از سر خواهش درخواست کردن", pronunciation: "رِجا اِتمَک", pos: "phrase", level: "B2", topic: "reporting", example: { text: "Müşterilerimizden gürültü yapmamalarını rica ediyoruz.", fa: "از مشتریان‌مان خواهش می‌کنیم سر و صدا نکنند." }, noteFa: "X'ten Y yapmasını rica etmek — مؤدبانه‌تر از istemek؛ rica ederim (خواهش می‌کنم) را از A1 می‌شناسید." },
  { id: "tr-b2-w042", term: "öneri", meaningFa: "پیشنهاد", pronunciation: "اونِری", pos: "n", level: "B2", topic: "reporting", example: { text: "Komisyon üç maddelik bir öneri sundu.", fa: "کمیسیون پیشنهاد سه‌مادی تقدیم کرد." }, synonyms: ["tavsiye"], related: ["önermek"], noteFa: "öneri sunmak / getirmek (پیشنهاد تقدیم کردن)؛ önermek (پیشنهاد دادن) → öneri." },

  // m4-l2 — شایعه و منبع
  { id: "tr-b2-w043", term: "dedikodu", meaningFa: "غیبت؛ حرف‌وحرف‌درباره‌ی دیگران", pronunciation: "دِدیکودو", pos: "n", level: "B2", topic: "gossip", example: { text: "Ofiste dedikodu çok hızlı yayılır.", fa: "در دفتر غیبت خیلی سریع پخش می‌شود." }, noteFa: "X hakkında dedikodu yapmak: از X پشت‌سر حرف زدن؛ yayılmak (پخش شدن) با آن هم‌نشین است." },
  { id: "tr-b2-w044", term: "söylenti", meaningFa: "شایعه", pronunciation: "سویلِنتی", pos: "n", level: "B2", topic: "gossip", example: { text: "Şirketin satılacağına dair bir söylenti dolaşıyor.", fa: "شایعه‌ای مبنی بر فروش شرکت در گردش است." }, synonyms: ["dedikodu"], noteFa: "منبعش نامعلوم است؛ الگوی «…a dair bir söylenti dolaşıyor» در اخبار پرشایعه مدام می‌آید." },
  { id: "tr-b2-w045", term: "kaynak", meaningFa: "منبع", pronunciation: "کایناک", pos: "n", level: "B2", topic: "gossip", example: { text: "Haberin kaynağı açıklanmadı.", fa: "منبع خبر اعلام نشد." }, related: ["kaynak olmak"], noteFa: "X'e kaynak olmak (منبع X بودن)؛ haber kaynakları (منابع خبری) — در نقل‌قول‌های خبری." },

  // m5 — پیوند و استدلال
  { id: "tr-b2-w046", term: "her ne kadar", meaningFa: "هرچند؛ اگرچه", pronunciation: "هِر نِه کادار", pos: "conj", level: "B2", topic: "discourse", example: { text: "Her ne kadar yorgun olsa da toplantıya katıldı.", fa: "هرچند خسته بود، در جلسه شرکت کرد." }, noteFa: "الگوی ثابت: her ne kadar + -se/-sa + da؛ شکل رسمی gerçi… ama است." },
  { id: "tr-b2-w047", term: "bu nedenle", meaningFa: "به همین دلیل", pronunciation: "بو نِدِنله", pos: "adv", level: "B2", topic: "discourse", example: { text: "Trafik çok yoğundu; bu nedenle yolda kaldık.", fa: "ترافیک خیلی سنگین بود؛ به همین دلیل در راه ماندیم." }, noteFa: "شکل نوشتاریِ bu yüzden (B1)؛ در پاراگراف استدلالی bu nedenle را ترجیح دهید." },
  { id: "tr-b2-w048", term: "tartışma", meaningFa: "بحث؛ مناقشه", pronunciation: "تارتِشما", pos: "n", level: "B2", topic: "discourse", example: { text: "Toplantıda uzun bir tartışma çıktı.", fa: "در جلسه بحث طولانی درگرفت." }, related: ["tartışmak"], noteFa: "tartışmalı bir konu (موضوع بحث‌برانگیز) — در رسانه‌ها واژه‌ی کلیدی است." },

  // m5-l1 — توالی و تضاد
  { id: "tr-b2-w049", term: "ilerlemek", meaningFa: "پیشرفت کردن؛ جلو رفتن", pronunciation: "ایلِرلِمَک", pos: "v", level: "B2", topic: "progression", example: { text: "Proje her hafta daha hızlı ilerliyor.", fa: "پروژه هر هفته سریع‌تر جلو می‌رود." }, antonyms: ["gerilemek"], noteFa: "با -dikçe هم‌نشین است: ilerledikçe (هرچه پیش بروید) — الگوی رشد را نشان می‌دهد." },
  { id: "tr-b2-w050", term: "kısmen", meaningFa: "تا حدی؛ جزئاً", pronunciation: "کِسمِن", pos: "adv", level: "B2", topic: "discourse", example: { text: "Karar kısmen doğru, kısmen riskli.", fa: "تصمیم تا حدی درست و تا حدی پرخطر است." }, noteFa: "واژه‌ی نوشتاری؛ در گفتار به‌جایش biraz / az çok می‌آید." },
  { id: "tr-b2-w051", term: "tam tersine", meaningFa: "کاملاً برعکس", pronunciation: "تام تِرسینه", pos: "adv", level: "B2", topic: "discourse", example: { text: "Sanıldığı gibi zor değil; tam tersine, çok akıcı.", fa: "طبق تصور سخت نیست؛ کاملاً برعکس، خیلی روان است." }, noteFa: "نسخه‌ی قوی‌تر aksine است؛ وقتی می‌خواهید کل تصور را رد کنید به‌کارش ببرید." },

  // m5-l2 — اسکلت پاراگراف
  { id: "tr-b2-w052", term: "öncelikle", meaningFa: "اول از همه", pronunciation: "اونجِلیکله", pos: "adv", level: "B2", topic: "writing", example: { text: "Öncelikle gündemin maddelerini gözden geçirelim.", fa: "اول از همه ماده‌های دستور کار را مرور کنیم." }, noteFa: "کالیب ترتیب استدلال: öncelikle → ardından/sonra → sonuç olarak." },
  { id: "tr-b2-w053", term: "özetlemek", meaningFa: "خلاصه کردن", pronunciation: "اوزِتلِمَک", pos: "v", level: "B2", topic: "writing", example: { text: "Yazar fikrini tek cümlede özetledi.", fa: "نویسنده فکرش را در یک جمله خلاصه کرد." }, related: ["özet"], noteFa: "özetlemek gerekirse (خلاصه اینکه) — کالیب جمع‌بندی پاراگراف؛ özet واژه‌ی B1 است." },
  { id: "tr-b2-w054", term: "kanıtlamak", meaningFa: "اثبات کردن", pronunciation: "کنیتلاماک", pos: "v", level: "B2", topic: "writing", example: { text: "Bu tablo iddiayı kanıtlıyor.", fa: "این نمودار ادعا را اثبات می‌کند." }, related: ["kanıt"], noteFa: "X'i kanıtlamak؛ مجهول: kanıtlandı (اثبات شد) — در kompozisyon برای پشتیبانی از تز." },

  // m6 — رسانه
  { id: "tr-b2-w055", term: "haber", meaningFa: "خبر", pronunciation: "حابر", pos: "n", level: "B2", topic: "news", example: { text: "Son dakika haberi bütün televizyonlarda.", fa: "خبر «لحظه‌آخر» در همه‌ی تلویزیون‌ها است." }, noteFa: "haber vermek (خبر دادن)؛ haberde denildi ki… (در خبر گفته شده که…) — دروازه‌ی نقل‌قول خبری." },
  { id: "tr-b2-w056", term: "manşet", meaningFa: "تیتر یک؛ خبر اصلی", pronunciation: "مانشت", pos: "n", level: "B2", topic: "news", example: { text: "Bugünün manşeti yine iklim değişikliği.", fa: "تیتر یک امروز باز هم تغییرات اقلیمی است." }, noteFa: "manşet yapmak (تیتر یک شدن)؛ ana manşet = خبر اول برنامه‌ی خبری." },
  { id: "tr-b2-w057", term: "anket", meaningFa: "نظرسنجی؛ پرسش‌نامه", pronunciation: "انکِت", pos: "n", level: "B2", topic: "news", example: { text: "Bir ankete göre gençlerin yarısı çevrimiçi haber okuyor.", fa: "طبق یک نظرسنجی، نیمی از جوان‌ها خبر را آنلاین می‌خوانند." }, noteFa: "anket yapmak / ankete göre (طبق نظرسنجی) — آمار باوری را به جمله اضافه می‌کند." },

  // m6-l1 — محیط زیست
  { id: "tr-b2-w058", term: "iklim değişikliği", meaningFa: "تغییرات اقلیمی", pronunciation: "اِکلیم دِایشِکلِغی", pos: "n", level: "B2", topic: "environment", example: { text: "İklim değişikliği tarımı da etkiliyor.", fa: "تغییرات اقلیمی کشاورزی را هم تحت تأثیر قرار می‌دهد." }, noteFa: "ترکیب اسمی است نه فعل: iklim + değişiklik + -i؛ تلفظ‌شده‌اش küresel ısınma (گرمایش جهانی) هم‌دوره است." },
  { id: "tr-b2-w059", term: "geri dönüşüm", meaningFa: "بازیافت", pronunciation: "گِری دونوشوم", pos: "n", level: "B2", topic: "environment", example: { text: "Cam şişeler geri dönüşüm kutusuna atılmalı.", fa: "بطری‌های شیشه‌ای باید در سطل بازیافت ریخته شوند." }, noteFa: "geri dönüşüm kutusu (سطل بازیافت)؛ geri dönüşümlü (بازیافتی) — در جمله‌های مجهول راحت می‌نشیند." },
  { id: "tr-b2-w060", term: "yenilenebilir", meaningFa: "تجدیدپذیر", pronunciation: "یِنیلِنِبیلیر", pos: "adj", level: "B2", topic: "environment", example: { text: "Yenilenebilir enerji yatırımı artıyor.", fa: "سرمایه‌گذاری در انرژی تجدیدپذیر در حال افزایش است." }, noteFa: "از yenilemek + -lenebilir (قابل نوسازی)؛ yenilenebilir enerji = خورشید، باد، آب." },

  // m6-l2 — نظر و مناظره
  { id: "tr-b2-w061", term: "katkı", meaningFa: "کمک؛ مشارکت؛ سهم", pronunciation: "کاتکی", pos: "n", level: "B2", topic: "opinions", example: { text: "Herkes bu projeye katkıda bulunabilir.", fa: "همه می‌توانند در این پروژه مشارکت کنند." }, noteFa: "X'e katkıda bulunmak / katkı sağlamak — دو الگوی رسمیِ «مشارکت داشتن»." },
  { id: "tr-b2-w062", term: "sorumlu", meaningFa: "مسئول؛ پاسخگو", pronunciation: "سوروملو", pos: "adj", level: "B2", topic: "opinions", example: { text: "Çevre için hepimiz sorumluyuz.", fa: "برای محیط‌زیست همه‌ی ما مسئولیم." }, related: ["sorumluluk"], noteFa: "X'ten sorumlu olmak: مسئول X بودن؛ در مناظره برای تقسیم مسئولیت به‌کار می‌رود." },
  { id: "tr-b2-w063", term: "etkilemek", meaningFa: "تأثیر گذاشتن", pronunciation: "اِتکیلِمَک", pos: "v", level: "B2", topic: "opinions", example: { text: "Fiyat artışı tüketiciyi doğrudan etkiler.", fa: "افزایش قیمت مستقیماً بر مصرف‌کننده تأثیر می‌گذارد." }, related: ["etki"], noteFa: "X'i etkilemek (بر X تأثیر گذاشتن)؛ تأثیر پذیرفتن فعل دیگر است: etkilenmek." },

  // m7 — دنیای کار
  { id: "tr-b2-w064", term: "ön yazı", meaningFa: "نامه‌ی پیشگفتار درخواست (cover letter)", pronunciation: "اون یازی", pos: "n", level: "B2", topic: "work", example: { text: "Ön yazıda neden bu pozisyona uygun olduğumu anlattım.", fa: "در نامه‌ی پیشگفتار گفتم چرا برای این پست مناسبم." }, noteFa: "با özgeçmiş (رزومه‌ی B1) جفت است: یکی سابقه را می‌گوید، دیگری انگیزه را." },
  { id: "tr-b2-w065", term: "pozisyon", meaningFa: "پست؛ موقعیت شغلی", pronunciation: "پوزیسیون", pos: "n", level: "B2", topic: "work", example: { text: "İlgili pozisyona bu e-postayla başvuruyorum.", fa: "با این ایمیل برای پست مربوطه درخواست می‌دهم." }, noteFa: "pozisyon açığı (پست خالی)؛ الگوی ثابت: X pozisyonuna başvurmak (برای پست X درخواست دادن)." },
  { id: "tr-b2-w066", term: "işveren", meaningFa: "کارفرما", pronunciation: "ایشوِرن", pos: "n", level: "B2", topic: "work", example: { text: "İşveren, deneyimden çok istikrar arıyor.", fa: "کارفرما بیش از تجربه، ثبات می‌خواهد." }, noteFa: "iş + veren (کاردهنده)؛ در برابرش çalışan (کارمند) و iş arayan (جوینده‌ی کار)." },

  // m7-l1 — مصاحبه‌ی پیشرفته
  { id: "tr-b2-w067", term: "güçlü yön", meaningFa: "نقطه‌قوت", pronunciation: "گوجلو یون", pos: "n", level: "B2", topic: "work", example: { text: "En büyük güçlü yönüm, krizde sakin kalmaktır.", fa: "بزرگ‌ترین نقطه‌قوت من، آرام ماندن در بحران است." }, noteFa: "yön (بُعد/سمت)؛ قرینه‌اش zayıf yön (نقطه‌ضعف) — پرسش ثابت مصاحبه‌ها." },
  { id: "tr-b2-w068", term: "referans", meaningFa: "معرف؛ ارجاع", pronunciation: "رِفِرانس", pos: "n", level: "B2", topic: "work", example: { text: "İki referansım başvuru formunda yer alıyor.", fa: "دو معرف من در فرم درخواست آمده‌اند." }, noteFa: "referans vermek (معرفی‌نامه دادن)؛ در نوشتار دانشگاهی هم «ارجاع» می‌دهد." },
  { id: "tr-b2-w069", term: "terfi", meaningFa: "ارتقا؛ ترقی", pronunciation: "تِرفی", pos: "n", level: "B2", topic: "work", example: { text: "İki yılda ekip liderliğine terfi etti.", fa: "در دو سال به رهبری تیم ارتقا یافت." }, related: ["terfi etmek"], noteFa: "terfi etmek (ارتقا یافتن) ≠ terfi ettirmek (ارتقا دادن) — پسوند اشتغالی را در نوشتن رعایت کنید." },

  // m7-l2 — جلسه
  { id: "tr-b2-w070", term: "gündem", meaningFa: "دستور کار جلسه؛ موضوع روز", pronunciation: "گوندِم", pos: "n", level: "B2", topic: "meetings", example: { text: "Toplantının gündemini sabah e-postayla gönderdim.", fa: "دستور کار جلسه را صبح با ایمیل فرستادم." }, noteFa: "gündem maddesi (ماده‌ی دستور کار)؛ gündem dışı (خارج از دستور کار) — دو ترکیب ثابت جلسه‌ها." },
  { id: "tr-b2-w071", term: "sorumluluk", meaningFa: "مسئولیت", pronunciation: "سوروملولوک", pos: "n", level: "B2", topic: "meetings", example: { text: "Projede maliyet sorumluluğunu üstlendim.", fa: "در پروژه مسئولیت هزینه‌ها را بر عهده گرفتم." }, related: ["sorumlu"], noteFa: "sorumluluk üstlenmek (مسئولیت بر عهده گرفتن) — در صورت‌جلسه‌ها و قراردادها پرکاربرد." },
  { id: "tr-b2-w072", term: "uzlaşma", meaningFa: "توافق؛ سازش", pronunciation: "اوزلاشما", pos: "n", level: "B2", topic: "meetings", example: { text: "Uzun tartışmadan sonra iki taraf uzlaşmaya vardı.", fa: "بعد از بحث طولانی دو طرف به توافق رسیدند." }, related: ["uzlaşmak"], noteFa: "uzlaşmak (توافق کردن) → uzlaşma؛ uzlaşmaya varmak / uzlaşma sağlamak — کالیب‌های نتیجه‌ی جلسه." },

  // m8 — ادبیات و هنر
  { id: "tr-b2-w073", term: "karakter", meaningFa: "شخصیت (داستان)؛ کاراکتر", pronunciation: "کاراکتر", pos: "n", level: "B2", topic: "literature", example: { text: "Romanın ana karakteri yaşlı bir balıkçı.", fa: "شخصیت اصلی رمان ماهیگیر پیری است." }, noteFa: "ana karakter (شخصیت اصلی)؛ karakter gelişimi (رشد شخصیت) — دو واژه‌ی ثابت نقد." },
  { id: "tr-b2-w074", term: "olay örgüsü", meaningFa: "پیرنگ داستان؛ خط رویدادها", pronunciation: "اولای اورگوسو", pos: "n", level: "B2", topic: "literature", example: { text: "Olay örgüsü iki dönem arasında gidip geliyor.", fa: "پیرنگ داستان میان دو دوره رفت‌وبرگشت دارد." }, noteFa: "olay (رویداد) + örgü (بافت) + پسوند ملکی — واژه‌ی اختصاصی نقد ادبی برای «plot»." },
  { id: "tr-b2-w075", term: "yazar", meaningFa: "نویسنده", pronunciation: "یازار", pos: "n", level: "B2", topic: "literature", example: { text: "Yazar, sade bir dille kasaba hayatını anlatıyor.", fa: "نویسنده با زبانی ساده زندگی شهرستانی را روایت می‌کند." }, related: ["yazmak"], noteFa: "yazar ≠ yazıcı (پرینتر!) — غلط رایج زبان‌آموزان؛ yazıcı از yazdır (چاپ‌کردن) می‌آید." },

  // m8-l1 — نقد فیلم
  { id: "tr-b2-w076", term: "senaryo", meaningFa: "فیلمنامه", pronunciation: "سِناریو", pos: "n", level: "B2", topic: "cinema", example: { text: "Senaryo gerçek bir olaydan esinlenmiştir.", fa: "فیلمنامه از واقعه‌ای واقعی الهام گرفته است." }, noteFa: "senaryo yazmak (فیلمنامه نوشتن)؛ senarist = فیلمنامه‌نویس؛ esinlenmek پسوند -den می‌گیرد." },
  { id: "tr-b2-w077", term: "yönetmen", meaningFa: "کارگردان", pronunciation: "یونیتمِن", pos: "n", level: "B2", topic: "cinema", example: { text: "Yönetmen, kasaba hayatını kamerasıyla şiire çevirdi.", fa: "کارگردان زندگی شهرستانی را با دوربین به شعر تبدیل کرد." }, noteFa: "yönetmen (کارگردان) ≠ görüntü yönetmeni (فیلمبردار) — دو نقش متفاوت؛ yönetmek (هدایت کردن) → yönetmen." },
  { id: "tr-b2-w078", term: "uyarlama", meaningFa: "اقتباس", pronunciation: "اویارلاما", pos: "n", level: "B2", topic: "cinema", example: { text: "Kitabın sinema uyarlaması 2022'de vizyona girdi.", fa: "اقتباس سینمایی کتاب در ۲۰۲۲ اکران شد." }, related: ["uyarlamak"], noteFa: "X'ten uyarlama (اقتباس از X)؛ vizyona girmek (اکران شدن) — دو واژه‌ی ثابت نقد سینما." },

  // m8-l2 — ستایش و نقد
  { id: "tr-b2-w079", term: "bayılmak", meaningFa: "شیفته شدن؛ عاشق چیزی شدن", pronunciation: "بایِلماک", pos: "v", level: "B2", topic: "criticism", example: { text: "Konserdeki performanslarına bayıldım.", fa: "از اجراهایشان در کنسرت شیفته شدم." }, noteFa: "X'e bayılmak: X را خیلی دوست داشتن (غیررسمی و قوی)؛ شکل رسمی‌تر hayran olmak است." },
  { id: "tr-b2-w080", term: "eleştiri", meaningFa: "نقد؛ انتقاد", pronunciation: "اِلِشتیری", pos: "n", level: "B2", topic: "criticism", example: { text: "Eleştiri yazısı hem övgüyü hem eksikleri listeliyor.", fa: "نوشته‌ی نقد هم ستایش‌ها هم کمبودها را فهرست می‌کند." }, related: ["eleştirmek"], noteFa: "eleştirmek (نقد کردن) → eleştiri (نقد) → eleştirmen (منتقد) — سه‌گانه‌ی واژه‌سازی." },
  { id: "tr-b2-w081", term: "övgü", meaningFa: "ستایش", pronunciation: "اوفگو", pos: "n", level: "B2", topic: "criticism", example: { text: "Kitap hakkındaki övgüler gazetelerde yayımlandı.", fa: "ستایش‌های درباره‌ی کتاب در روزنامه‌ها منتشر شد." }, antonyms: ["eleştiri"], related: ["övmek"], noteFa: "övmek (ستودن) → övgü؛ övgü dolu bir yazı (نوشته‌ی پرستایش)." },

  // m9 — kompozisyon و ارائه
  { id: "tr-b2-w082", term: "kompozisyon", meaningFa: "انشا؛ مقاله‌ی استدلالی", pronunciation: "کومپوزیسیون", pos: "n", level: "B2", topic: "essay", example: { text: "Kompozisyonda tezini ilk paragrafta açıkladı.", fa: "در انشایش تز را در پاراگراف اول توضیح داد." }, noteFa: "در مدرسه‌های ترکی kompozisyon yazmak همان تمرین essay است؛ tez (تز) و argüman هم‌خانه‌هایش‌اند." },
  { id: "tr-b2-w083", term: "paragraf", meaningFa: "پاراگراف", pronunciation: "پاراگراف", pos: "n", level: "B2", topic: "essay", example: { text: "Her paragraf tek bir fikri geliştirir.", fa: "هر پاراگراف یک فکر را می‌پروراند." }, noteFa: "giriş paragrafı (پاراگراف مقدمه)، sonuç paragrafı (پاراگراف نتیجه) — اسکلت kompozisyon." },
  { id: "tr-b2-w084", term: "akademik", meaningFa: "آکادمیک؛ دانشگاهی", pronunciation: "آکادِمیک", pos: "adj", level: "B2", topic: "essay", example: { text: "Akademik yazıda kanaat yerine kanıt gerekir.", fa: "در نوشتار دانشگاهی به‌جای نظر شخصی، مدارک لازم است." }, noteFa: "akademik dil (زبان دانشگاهی)؛ با resmî (رسمی اداری) یکی نیست — این درخواست‌های کاری است." },
  { id: "tr-b2-w085", term: "sunum", meaningFa: "ارائه؛ سمینار", pronunciation: "سونوم", pos: "n", level: "B2", topic: "presentation", example: { text: "Sunumun sonunda sorulara geçtik.", fa: "در پایان ارائه به سؤال‌ها رفتیم." }, related: ["sunmak"], noteFa: "sunum yapmak (ارائه دادن)؛ sunucu (ارائه‌دهنده) — از sunmak (تقدیم کردن) می‌آید." },
  { id: "tr-b2-w086", term: "slayt", meaningFa: "اسلاید", pronunciation: "اسلایت", pos: "n", level: "B2", topic: "presentation", example: { text: "Slaytlarda çok yazı varsa dinleyici yorulur.", fa: "اگر در اسلایدها متن زیادی باشد مخاطب خسته می‌شود." }, noteFa: "در ترکی slayt نوشته و «şlayt» خوانده می‌شود؛ slayt gösterisi (نمایش اسلاید)." },
  { id: "tr-b2-w087", term: "dinleyici", meaningFa: "شنونده؛ مخاطب", pronunciation: "دینلی‌ییجی", pos: "n", level: "B2", topic: "presentation", example: { text: "Dinleyicileri göz temasıyla canlı tutun.", fa: "مخاطبان را با تماس چشمی زنده نگه دارید." }, noteFa: "dinleyici (شنونده) ≠ izleyici (بیننده‌ی تصویر)؛ در ارائه‌ی شفاهی کلمه‌ی درست dinleyici است." },

  // m9-l2 — کاپستون
  { id: "tr-b2-w088", term: "deneme", meaningFa: "جستار؛ مقاله‌ی آزاد", pronunciation: "دِنِمه", pos: "n", level: "B2", topic: "essay", example: { text: "Yazarın denemeleri gazetelerde dizi yazı oldu.", fa: "جستارهای نویسنده در روزنامه‌ها سری مقاله شد." }, related: ["denemek"], noteFa: "deneme yazısı (مقاله‌ی آزاد)؛ با deneme sınavı (آزمون آزمایشی) اشتباه نگیرید — همان بن، دو معنا." },
  { id: "tr-b2-w089", term: "öte yandan", meaningFa: "از سوی دیگر", pronunciation: "اوتِ یاندان", pos: "adv", level: "B2", topic: "essay", example: { text: "Bir yandan iş hızlandı; öte yandan işe alım durdu.", fa: "از یک سو کار شتاب گرفت؛ از سوی دیگر استخدام متوقف شد." }, noteFa: "الگوی مقابله‌ی ثابت: bir yandan… öte yandan… — ستون فقرات پاراگراف‌های سنجشگر." },
  { id: "tr-b2-w090", term: "değerli", meaningFa: "ارزشمند؛ عزیز", pronunciation: "دِئِرلی", pos: "adj", level: "B2", topic: "essay", example: { text: "Sizin kanaatiniz bizim için çok değerli.", fa: "نظر شما برای ما خیلی ارزشمند است." }, noteFa: "değer (ارزش) → değerli؛ در خطاب‌ها هم هست: değerli okur (خواننده‌ی عزیز)." },
];

export const b2Modules: Module[] = [
  { id: "tr-b2-m0", level: "B2", title: { fa: "گذار به B2: مرور روایت", en: "Crossing into B2: narrative review" }, descriptionFa: "نقطه‌ی شروع B2: نقشه‌ی ده‌ماژولی مسیر، مرور عمیق دو گذشته‌ی روایی (-di و -miş)، پس‌زمینه‌ی استمراری (-iyordu و شکل رسمی‌اش)، پیونددهنده‌های قصه و نخستین درس تلفظ پیشرفته: نرم‌شدن واک‌ها.", lessonIds: ["tr-b2-m0-l0", "tr-b2-m0-l1", "tr-b2-m0-l2"] },
  { id: "tr-b2-m1", level: "B2", title: { fa: "توانایی و احتمال در گذشته", en: "Past ability and probability" }, descriptionFa: "موتور حدس‌زدن: -ebilirdi برای «می‌توانست ولی نشد»، -mış olmalı برای «حتماً کرده است» و قیدهای گمان (herhalde، galiba، tahmin) برای بازسازی گذشته از روی نشانه‌ها.", lessonIds: ["tr-b2-m1-l0", "tr-b2-m1-l1", "tr-b2-m1-l2"] },
  { id: "tr-b2-m2", level: "B2", title: { fa: "شرط‌های گذشته: olsaydı… olurdu", en: "Past conditionals: olsaydı… olurdu" }, descriptionFa: "دنیای «اگر» در گذشته: حسرت با -saydı → -ardı، کنرفکت‌فکت با -mış olsaydı و آرزوهای keşke؛ سنگ‌بنای جمله‌های فرضی پیشرفته.", lessonIds: ["tr-b2-m2-l0", "tr-b2-m2-l1", "tr-b2-m2-l2"] },
  { id: "tr-b2-m3", level: "B2", title: { fa: "مجهول: edilgen çatı", en: "The passive voice" }, descriptionFa: "زبانِ «کار انجام شد»: مجهول با -Il- در زمان‌های مختلف، سبک خبرِ بی‌فاعل و بیان علت با nedeniyle؛ دروازه‌ی ورود به خواندن اخبار واقعی.", lessonIds: ["tr-b2-m3-l0", "tr-b2-m3-l1", "tr-b2-m3-l2"] },
  { id: "tr-b2-m4", level: "B2", title: { fa: "گفتار نقل‌شده: aktarma", en: "Reported speech" }, descriptionFa: "از «او گفت» تا شایعه: نقل مستقیم با dedi ki و diye، دستورهای نقل‌شده با -mAsI و عالمِ -mış شاهدی برای حرف‌های تأییدنشده.", lessonIds: ["tr-b2-m4-l0", "tr-b2-m4-l1", "tr-b2-m4-l2"] },
  { id: "tr-b2-m5", level: "B2", title: { fa: "پیوند و استدلال: bağlaçlar", en: "Connectors and argumentation" }, descriptionFa: "اسکلت استدلال: bununla birlikte، her ne kadar، توالی با -dikçe و قالب پاراگراف استدلالی؛ جمله‌های شما از این به بعد حجت‌دار می‌شوند.", lessonIds: ["tr-b2-m5-l0", "tr-b2-m5-l1", "tr-b2-m5-l2"] },
  { id: "tr-b2-m6", level: "B2", title: { fa: "رسانه و محیط زیست", en: "Media and the environment" }, descriptionFa: "ترکیه‌ی واقعی: واژگان خبر (haber، manşet، anket)، مسائل محیط‌زیستی (iklim değişikliği، geri dönüşüm) و مرز و بومِ نظر دادن و مناظره.", lessonIds: ["tr-b2-m6-l0", "tr-b2-m6-l1", "tr-b2-m6-l2"] },
  { id: "tr-b2-m7", level: "B2", title: { fa: "دنیای کار: CV ve mülakat", en: "The world of work: CV and interviews" }, descriptionFa: "حرفه‌ای‌ها حرفه‌ای حرف می‌زنند: ön yazı و pozisyon، مصاحبه‌ی پیشرفته (güçlü yön، referans، terfi) و زبان جلسه‌ها (gündem، uzlaşma).", lessonIds: ["tr-b2-m7-l0", "tr-b2-m7-l1", "tr-b2-m7-l2"] },
  { id: "tr-b2-m8", level: "B2", title: { fa: "ادبیات و هنر: incelemeler", en: "Literature and art: reviews" }, descriptionFa: "نقد بنویسید: واژگان نقد کتاب و فیلم (olay örgüsü، senaryo، uyarlama)، ابزار ستایش و عیب‌گیری و درس دوم تلفظ: تکیه (vurgu).", lessonIds: ["tr-b2-m8-l0", "tr-b2-m8-l1", "tr-b2-m8-l2"] },
  { id: "tr-b2-m9", level: "B2", title: { fa: "پایان‌نامه‌ی B2: kompozisyon ve sunum", en: "The B2 finale: composition and presentation" }, descriptionFa: "کاپستون: ساختار kompozisyon استدلالی (giriş/gövde/sonuç)، زبان ارائه‌ی شفاهی و نوشتار نهایی آزاد؛ امضای پایانی مسیر B2.", lessonIds: ["tr-b2-m9-l0", "tr-b2-m9-l1", "tr-b2-m9-l2"] },
];

export const b2Lessons: Lesson[] = [
  {
    id: "tr-b2-m0-l0",
    level: "B2",
    module: "tr-b2-m0",
    title: { fa: "نقشه‌ی B2: مرور دو گذشته‌ی روایی", en: "The B2 map: reviewing the two narrative pasts" },
    objectivesFa: ["نقشه‌ی ده‌ماژولی B2 را می‌شناسید و هدف هر ماژول را می‌دانید", "تفاوت شاهدی -di و -miş را در جملات ترکیبی مرور و کنترل می‌کنید", "در یک روایت کوتاه، رویدادِ دیده‌شده و خبرِ شنیده‌شده را بی‌خطا کنار هم می‌آورید"],
    estMinutes: 15,
    vocabIds: ["tr-b2-w001", "tr-b2-w002", "tr-b2-w003"],
    elements: [
      {
        kind: "explain",
        titleFa: "از B1 به B2 چه می‌بریم؟",
        bodyFa: "در B1 روایت را با -di و -miş شروع کردید؛ در B2 همین دو گذشته، ابزار دقیقِ «شاهدی» می‌شوند: -di یعنی خودتان دیده یا تجربه کرده‌اید، -miş یعنی شنیده‌اید یا از نشانه‌ها استنتاج کرده‌اید. در روایت‌های B2 معمولاً هر دو کنار هم می‌آیند: خط اصلی داستان با -di، و حاشیه‌ها و خبرها با -miş. علاوه بر آن، ده ماژول پیش‌رو این‌ها را می‌سازند: احتمال و توانایی گذشته، شرط‌های گذشته، مجهول، نقل‌قول، استدلال، رسانه و محیط‌زیست، دنیای کار، نقد هنری و در پایان kompozisyon.",
      },
      {
        kind: "explain",
        titleFa: "دو گذشته در یک روایت",
        bodyFa: "قاعده‌ی طلایی: درباره‌ی چیزی که خودتان شاهدش بوده‌اید -di بگویید؛ درباره‌ی چیزی که از زبان دیگران یا از ردپاها فهمیده‌اید -miş. حرف ربط oysaki برای چرخش خلاف انتظار و hatırlatmak برای یادآوری‌ها در این روایت‌ها زیاد می‌بینید.",
        examples: [
          { text: "Dün akşam konseri kendim izledim; harikaydı.", fa: "دیشب کنسرت را خودم دیدم؛ فوق‌العاده بود." },
          { text: "Yapımcının da katıldığını duydum; herkes onu arıyormuş.", fa: "شنیدم تهیه‌کننده هم آمده بود؛ همه دنبالش بودند (گفته‌اند)." },
          { text: "Sanıyordum ki sınav çok zor; oysaki kolaydı.", fa: "فکر می‌کردم امتحان خیلی سخت است؛ حال آنکه آسان بود." },
          { text: "Bu şarkı bana o geceyi hatırlatıyor.", fa: "این آهنگ آن شب را به یادم می‌آورد." },
        ],
        notesFa: ["-miş فقط «گذشته» نیست؛ بار اصلی‌اش «منبعِ خبر» است: خبرِ شنیده یا استنتاج‌شده."],
      },
      {
        kind: "tip",
        textFa: "در B2 به‌جای «چه زمانی؟» این سؤال را بپرسید: «از کجا می‌دانم؟» — جواب این سؤال، بین -di و -miş انتخاب می‌کند.",
      },
      { kind: "exercise", exercise: { kind: "fill_blank", id: "tr-b2-e001", skill: "grammar", promptFa: "جای خالی را پر کنید: «دیشب کنسرت را خودم دیدم؛ فوق‌العاده بود.»", sentence: "Dün akşam konseri kendim izledim; harika ___ (olmak).", accepted: ["oldu"], hintFa: "خودتان شاهد بودید — پسوند مشاهده.", explanationFa: "رویدادی که خودتان تجربه کرده‌اید با -di گفته می‌شود: olmak → oldu." } },
      { kind: "exercise", exercise: { kind: "multiple_choice", id: "tr-b2-e002", skill: "grammar", promptFa: "این خبر را از همسایه‌تان شنیده‌اید، نه خودتان دیده‌اید. کدام جمله درست است؟", question: "Ayşe geçen ay evini ___.", options: ["satmış", "sattı", "satıyor", "satmıştı"], answerIndex: 0, explanationFa: "خبرِ شنیده‌شده با -miş می‌آید: satmış؛ -di فقط وقتی خودتان واقعه را دیده باشید." } },
      { kind: "exercise", exercise: { kind: "word_order", id: "tr-b2-e003", skill: "grammar", promptFa: "واژه‌ها را مرتب کنید تا معنای «ماشین ایستاده بود (ظاهراً) و راننده پیاده شده بود» را بدهد.", taskFa: "ماشین ایستاده بود (ظاهراً) و راننده پیاده شده بود", words: ["Otomobil", "durmuş,", "şoför", "inmiş", "."], answer: "Otomobil durmuş, şoför inmiş.", explanationFa: "صحنه‌ای که خودتان ندیده‌اید و از روی تصویر یا گزارش فهمیده‌اید، با -miş روایت می‌شود." } },
    ],
  },
  {
    id: "tr-b2-m0-l1",
    level: "B2",
    module: "tr-b2-m0",
    title: { fa: "پس‌زمینه‌ی روایت: -iyordu و -maktaydı", en: "Narrative background: -iyordu and -maktaydı" },
    objectivesFa: ["-iyordu را به‌عنوان پس‌زمینه‌ی روایت و -di را به‌عنوان رویداد ناگهانی کنترل می‌کنید", "شکل رسمی‌نویسی -maktaydı را می‌سازید و جایگاهش را در متن اداری/تاریخی می‌شناسید", "رویداد ناگهانی را با aniden و ساخت -iyorken به پس‌زمینه می‌چسبانید"],
    estMinutes: 15,
    vocabIds: ["tr-b2-w004", "tr-b2-w005", "tr-b2-w006"],
    elements: [
      {
        kind: "explain",
        titleFa: "پس‌زمینه و رویداد: دو لایه‌ی داستان",
        bodyFa: "هر روایت دو لایه دارد: پس‌زمینه (کارها و حالت‌هایی که در جریان بودند) با -iyordu، و رویدادهای برنده‌ی داستان با -di. رویداد ناگهانی معمولاً پس‌زمینه را قطع می‌کند؛ با aniden یا ساخت -iyorken این قطع را برجسته کنید. شکل رسمیِ همان پس‌زمینه -maktaydı است: در گزارش‌های اداری، متن‌های تاریخی و روزنامه‌های رسمی به‌جای -iyordu می‌نشیند.",
        examples: [
          { text: "Çocuklar parkta oynuyorlardı; gökyüzü kararıyordu.", fa: "بچه‌ها در پارک بازی می‌کردند؛ آسمان تاریک می‌شد." },
          { text: "Tam çorba kaynıyorken telefon çaldı.", fa: "درست وقتی سوپ جوش می‌آمد، تلفن زنگ زد." },
          { text: "Kapı aniden açıldı ve herkes sustu.", fa: "در یک‌باره باز شد و همه ساکت شدند." },
          { text: "Saat onda proje ekibi hâlâ çalışmaktaydı.", fa: "ساعت ده هنوز تیم پروژه در حال کار بود (نوشتاری)." },
        ],
        notesFa: ["-maktaydı فقط شکلِ نوشتاری و رسمی است؛ در گفتار همان -iyordu را بگویید.", "هماهنگی واک‌ها: çalışmaktaydı، üretmekteydi، yapmaktaydı — پسوند -maktA + idi."],
      },
      {
        kind: "dialogue",
        titleFa: "خاطره‌ی خانه‌ی قدیمی",
        situationFa: "دو دوست قدیمی از یک شب در خانه‌ی قدیمی می‌گویند؛ لایه‌ی پس‌زمینه و رویداد را در گفت‌وگو می‌بینید.",
        lines: [
          { speaker: "Deniz", text: "O gece hepimiz balkonda oturuyorduk, hatırlıyor musun?", fa: "آن شب همه‌مان روی بالکن نشسته بودیم، یادت هست؟" },
          { speaker: "Elif", text: "Nasıl unutayım; gökyüzü kararıyordu, rüzgâr artıyordu.", fa: "چطور یادم برود؛ آسمان تاریک می‌شد، باد زیاد می‌شد." },
          { speaker: "Deniz", text: "Sonradan anladım ki fırtına geliyormuş.", fa: "بعدها فهمیدم طوفان در راه بوده (گفته‌اند)." },
          { speaker: "Elif", text: "Tam çay kaynıyorken kapı aniden açıldı!", fa: "درست وقتی چای جوش می‌آمد، در یک‌باره باز شد!" },
        ],
      },
      { kind: "exercise", exercise: { kind: "fill_blank", id: "tr-b2-e004", skill: "grammar", promptFa: "جای خالی را با شکل رسمی‌نویسی پر کنید: «در اواخر دهه‌ی ۹۰ این کارخانه شبانه‌روز تولید می‌کرد.» (üretmek)", sentence: "1990'ların sonunda bu fabrika gece gündüz ___ (üretmek).", accepted: ["üretmekteydi", "üretmekte idi"], hintFa: "شکل رسمیِ گذشته‌ی استمراری — پسوند -makta + idi.", explanationFa: "پس‌زمینه‌ی نوشتاری با -maktaydı ساخته می‌شود: üret + makta + ydi → üretmakteydi؛ در گفتار üretiyordu." } },
      { kind: "exercise", exercise: { kind: "multiple_choice", id: "tr-b2-e005", skill: "grammar", promptFa: "کدام جمله برای یک گزارش اداری (نوشتار رسمی) مناسب‌تر است؟", options: ["Toplantı üç saat sürmekteydi.", "Toplantı üç saat sürüyordu.", "Toplantı üç saat sürer.", "Toplantı üç saat sürmüştür."], answerIndex: 0, explanationFa: "-maktaydı شکل رسمی‌نویسی پس‌زمینه است؛ -iyordu شکل گفتاری همان معناست." } },
      { kind: "exercise", exercise: { kind: "error_detection", id: "tr-b2-e006", skill: "grammar", promptFa: "کدام تکه‌ی جمله غلط است؟ («ساعت سه ما کار می‌کردیم و مدیر جلسه‌ی رسمی داشت.»)", sentence: "Saat üçte biz çalışıyor ve patron toplantı yapmaktaydı.", options: ["Saat üçte", "biz", "çalışıyor", "yapmaktaydı"], answerIndex: 2, correction: "çalışıyorduk", correctedSentence: "Saat üçte biz çalışıyorduk ve patron toplantı yapmaktaydı.", explanationFa: "پس‌زمینه باید با پسوند شخص کامل بیاید: çalışıyor → çalışıyorduk؛ شکل ناقص در روایت غلط است." } },
    ],
  },
  {
    id: "tr-b2-m0-l2",
    level: "B2",
    module: "tr-b2-m0",
    title: { fa: "پیوند روایت و تلفظ: نرم‌شدن واک‌ها", en: "Narrative connectors and consonant softening" },
    objectivesFa: ["bir gün، derken، bu arada و sonunda را در جای درست قصه به‌کار می‌برید", "قانون ünlü yumuşaması (p→b، t→d، k→ğ، ç→c) را در پسوندها به‌درستی اعمال می‌کنید", "قصه‌ای چهارجمله‌ای با پیونددهنده‌ها می‌نویسید"],
    estMinutes: 15,
    vocabIds: ["tr-b2-w007", "tr-b2-w008", "tr-b2-w009"],
    elements: [
      {
        kind: "explain",
        titleFa: "مهره‌های پیوند قصه",
        bodyFa: "در B1 با önce/sonra خط زمان را کشیدید؛ در B2 قصه‌ها پیچ‌وتاب دارند: bir gün رویدادِ معین را باز می‌کند، derken وسط صحنه پیچش می‌آورد، bu arada به نکته‌ی کناری می‌پرد و sonunda انتظار را می‌بندد. ترتیب پیشنهادی یک قصه: bir gün … (شروع) → پس‌زمینه با -iyordu → derken … (پیچش) → sonunda … (پایان).",
        examples: [
          { text: "Bir gün yolda eski bir arkadaşımla karşılaştım.", fa: "روزی در راه با یک دوست قدیمی برخورد کردم." },
          { text: "Hikâyeyi anlatıyordu, derken telefonu çaldı.", fa: "قصه را تعریف می‌کرد، در همین گیرودار تلفنش زنگ خورد." },
          { text: "Bu arada sana bir haber vermem lazım.", fa: "ضمناً باید یک خبر به تو بدهم." },
          { text: "Sonunda bütün sorular çözüldü.", fa: "در نهایت همه‌ی سؤال‌ها حل شد." },
        ],
      },
      {
        kind: "pronunciation",
        titleFa: "ünlü yumuşaması: نرم‌شدن واک‌ها",
        items: [
          { term: "kitap → kitabı", guidanceFa: "پس از واکه، p به b نرم می‌شود: kitap + ı → kitabı؛ صدای «پ» به «ب» می‌چرخد." },
          { term: "kanat → kanadı", guidanceFa: "t بین دو واکه به d می‌شود: kanat + ı → kanadı (بال پرنده)." },
          { term: "ağaç → ağacı", guidanceFa: "ç پس از واکه به c می‌شود: ağaç + ı → ağacı (درختش)." },
          { term: "sokak → sokağı", guidanceFa: "k آخرِ واژه پس از واکه به ğ می‌شود: sokağın (خیابانت)؛ فقط در وسط و پایان واژه، نه در آغازش." },
        ],
      },
      {
        kind: "tip",
        textFa: "نرم‌شدن فقط وقتی اتفاق می‌افتد که پسوند با واکه شروع شود و واژه با واکه تمام شود: kitapçta؟ نه — kitapçıda (p در برابر k واک‌دار می‌ماند). قصه بنویسید و در هر پسوند صدای آخرِ واژه را چک کنید.",
      },
      { kind: "exercise", exercise: { kind: "word_order", id: "tr-b2-e007", skill: "grammar", promptFa: "واژه‌ها را مرتب کنید تا معنای «روزی در راه با یک دوست قدیمی برخورد کردم» را بدهد.", taskFa: "روزی در راه با یک دوست قدیمی برخورد کردم", words: ["Bir", "gün", "yolda", "eski", "bir", "arkadaşımla", "karşılaştım", "."], answer: "Bir gün yolda eski bir arkadaşımla karşılaştım.", explanationFa: "bir gün در آغاز جمله روایت را باز می‌کند؛ arkadaşımla = arkadaş + ım + la (با دوستم)." } },
      { kind: "exercise", exercise: { kind: "fill_blank", id: "tr-b2-e008", skill: "grammar", promptFa: "جای خالی را پر کنید: «قصه را تعریف می‌کرد، در همین گیرودار تلفنش زنگ خورد.»", sentence: "Hikâyeyi anlatıyordu; ___ telefonu çaldı.", accepted: ["derken"], hintFa: "پیچشِ ناگهانی وسط صحنه.", explanationFa: "derken همیشه بعد از جمله‌ی پس‌زمینه می‌آید و رویدادِ قطع‌کننده را معرفی می‌کند." } },
      { kind: "exercise", exercise: { kind: "translation", id: "tr-b2-e009", skill: "grammar", promptFa: "این جمله را به ترکی ترجمه کنید: «داشتم کتاب می‌خواندم، در همین گیرودار برق‌ها رفت.»", direction: "from_fa", source: "داشتم کتاب می‌خواندم، در همین گیرودار برق‌ها رفت.", accepted: ["Kitap okuyordum, derken elektrikler kesildi.", "Kitap okuyordum ki elektrikler kesildi."], explanationFa: "پس‌زمینه با -iyordu و پیچش با derken یا -dA ki؛ elektrikler kesilmek اصطلاحِ «برق رفتن» است." } },
    ],
  },
  {
    id: "tr-b2-m1-l0",
    level: "B2",
    module: "tr-b2-m1",
    title: { fa: "می‌توانست ولی نشد: -ebilirdi", en: "Could have: -ebilirdi" },
    objectivesFa: ["ساخت -ebilirdi را برای «می‌توانست» در گذشته می‌سازید و واک‌هارمونی آن را کنترل می‌کنید", "تفاوت -ebilirdi و -abiliyordu را در معنا تشخیص می‌دهید", "با fırsat و kaçırmak جمله‌های حسرت‌آمیز می‌سازید"],
    estMinutes: 15,
    vocabIds: ["tr-b2-w010", "tr-b2-w011", "tr-b2-w012"],
    elements: [
      {
        kind: "explain",
        titleFa: "دو لایه در یک واژه: -ebil + -irdi",
        bodyFa: "-ebilirdi ترکیب دو پسوند است: -ebil (توانایی) + -ir (شکل شرطی/حال) + -di (گذشته). نتیجه دو معنا می‌دهد: «می‌توانست و انجام داد» یا «می‌توانست ولی نکرد» — کانتکست تصمیم می‌گیرد. در برابر، -abiliyordu فقط تواناییِ مستمرِ گذشته را می‌گوید: «آن روزها می‌توانستم». برای حسرت («می‌توانست ولی نشد») -ebilirdi واژه‌ی B2 است.",
        examples: [
          { text: "O gün seni arayabilirdim ama unuttum.", fa: "آن روز می‌توانستم به تو زنگ بزنم ولی یادم رفت." },
          { text: "Yolda buz vardı; bir kaza olabilirdi.", fa: "روی راه یخ بود؛ می‌توانست تصادفی رخ دهد." },
          { text: "Çocukken her gün denize girebiliyordum.", fa: "در بچگی هر روز می‌توانستم به دریا بروم (توانایی مستمر)." },
          { text: "Son treni kaçırdım; erken çıkmış olsaydım yetişebilirdim.", fa: "آخرین قطار را از دست دادم؛ اگر زودتر خارج شده بودم می‌توانستم به آن برسم." },
        ],
        notesFa: ["واک‌هارمونی: yapabilirdi، gidebilirdi، görebilirdi، bulabilirdi، okuyabilirdi (بعد از واکه بافِ y).", "نفی: -amayabilirdi کمی سنگین است؛ به‌جایش بگویید yapamadı (نتوانست انجام دهد)."],
      },
      { kind: "exercise", exercise: { kind: "fill_blank", id: "tr-b2-e010", skill: "grammar", promptFa: "جای خالی را پر کنید: «روی راه یخ بود؛ می‌توانست تصادفی رخ دهد.» (olmak)", sentence: "Yolda buz vardı; bir kaza ___ (olmak).", accepted: ["olabilirdi"], hintFa: "می‌توانست … بشود — ولی نشد.", explanationFa: "olmak + -ebil + -irdi → olabilirdi؛ برای رخدادهای ممکنِ اتفاق‌نیفته واژه‌ی کلیدی است." } },
      { kind: "exercise", exercise: { kind: "multiple_choice", id: "tr-b2-e011", skill: "grammar", promptFa: "دیروز می‌توانستم قطار را انتخاب کنم ولی ماشین راندم (حسرتِ گزینه‌ی رهاشده). کدام درست است؟", question: "Treni ___ ama arabayla gittim.", options: ["seçebilirdim", "seçebiliyordum", "seçtim", "seçeceğim"], answerIndex: 0, explanationFa: "-ebilirdi گزینه‌ای بود که در آن لحظه ممکن بود ولی رها شد؛ -ebiliyordu فقط تواناییِ مستمر گذشته را می‌گوید، نه حسرتِ آن لحظه." } },
      { kind: "exercise", exercise: { kind: "translation", id: "tr-b2-e012", skill: "grammar", promptFa: "این جمله را به ترکی ترجمه کنید: «می‌توانست خیلی بد بشود، ولی نشد.»", direction: "from_fa", source: "می‌توانست خیلی بد بشود، ولی نشد.", accepted: ["Çok kötü olabilirdi ama olmadı.", "Kötü bir şey olabilirdi ama olmadı."], explanationFa: "olmak + -ebil + -irdi = olabilirdi؛ negation در بند دوم با olmadı می‌آید، نه با نفیِ داخلِ فعل." } },
    ],
  },
  {
    id: "tr-b2-m1-l1",
    level: "B2",
    module: "tr-b2-m1",
    title: { fa: "حتماً کرده است: -mış olmalı", en: "Must have: -mış olmalı" },
    objectivesFa: ["استنتاج قطعی از گذشته را با -mış olmalı می‌سازید", "تفاوت olmalı (قطعیت) و olabilir (امکان) را در گذشت‌ها تشخیص می‌دهید", "با نشانه‌ها (kanıt) جمله‌های کارآگاهی می‌سازید"],
    estMinutes: 15,
    vocabIds: ["tr-b2-w013", "tr-b2-w014", "tr-b2-w015"],
    elements: [
      {
        kind: "explain",
        titleFa: "کارآگاه‌بازی: -mış olmalı",
        bodyFa: "برای استنتاج درباره‌ی گذشته سه پله دارید: قطعیت با -mış olmalı (حتماً کرده)، امکان با -mış olabilir (شاید کرده)، و نفیِ قطعی با -mamış olmalı (حتماً نکرده). فعل اصلی با -mış می‌آید و olmalı/olabilir همان لحظه‌ی استنتاج را نشان می‌دهد. عین این الگو در جملات حاضر هم هست: toplantı bitmiş olmalı (جلسه حتماً تمام شده).",
        examples: [
          { text: "Anahtarlar yerde duruyor; onları düşürmüş olmalı.", fa: "کلیدها روی زمین است؛ حتماً آنها را انداخته است." },
          { text: "Işık yanıyor; henüz gitmemiş olmalı.", fa: "چراغ روشن است؛ حتماً هنوز نرفته است." },
          { text: "Bu yüz bana çok tanıdık; galiba daha önce görmüş olabilir.", fa: "این چهره خیلی آشناست؛ ظاهراً قبلاً دیده‌ام." },
          { text: "Polis iki şüpheliyi aldı; kanıt buldular, hırsız evden çıkmış olmalı.", fa: "پلیس دو مظنون را گرفت؛ مدرک پیدا کردند، دزد حتماً از خانه بیرون رفته." },
        ],
        notesFa: ["واک‌هارمونیِ فعل: okumuş olmalı، yapmış olmalı، gitmiş olmalı، görmüş olmalı — پسوند -mış به آخرین واکه‌ی بن گوش می‌دهد.", "اگر خودتان شاهد واقعه باشید، -mış olmalı غلط است: فقط برای استنتاج."],
      },
      { kind: "exercise", exercise: { kind: "fill_blank", id: "tr-b2-e013", skill: "grammar", promptFa: "جای خالی را پر کنید: «کلیدها روی زمین است؛ حتماً آنها را انداخته است.» (düşürmek + olmak)", sentence: "Anahtarlar yerde duruyor; onları düşürmüş ___ (olmak).", accepted: ["olmalı"], hintFa: "استنتاج قطعی از نشانه.", explanationFa: "düşürmüş olmalı = حتماً انداخته است؛ olmalı لحظه‌ی استنتاج را می‌گویید، نه واقعه را." } },
      { kind: "exercise", exercise: { kind: "multiple_choice", id: "tr-b2-e014", skill: "grammar", promptFa: "کسی در را باز نمی‌کند و چراغ خاموش است — استنتاجِ قطعی؟", question: "Kimse kapıyı açmıyor; evde kimse ___.", options: ["dışarı çıkmış olmalı", "dışarı çıkabilir", "dışarı çıkacak", "dışarı çıktı"], answerIndex: 0, explanationFa: "استنتاج قطعی از نشانه‌ها: çıkmış olmalı؛ çıkabilir فقط «شاید» می‌گوید و çıkacak آینده است." } },
      { kind: "exercise", exercise: { kind: "error_detection", id: "tr-b2-e015", skill: "grammar", promptFa: "کدام تکه‌ی جمله غلط است؟ («خیلی خسته به‌نظر می‌رسد؛ حتماً همه‌ی شب کار کرده.»)", sentence: "Çok yorgun görünüyor; bütün gece çalışıyor olmalı.", options: ["Çok yorgun", "görünüyor", "çalışıyor olmalı", "bütün gece"], answerIndex: 2, correction: "çalışmış olmalı", correctedSentence: "Çok yorgun görünüyor; bütün gece çalışmış olmalı.", explanationFa: "برای کاری که قبل از حالا انجام شده، فعل با -miş می‌آید: çalışmış olmalı؛ -iyor olmalı فقط «الان در حال کار است» را می‌گوید." } },
    ],
  },
  {
    id: "tr-b2-m1-l2",
    level: "B2",
    module: "tr-b2-m1",
    title: { fa: "گمانه‌زنی: herhalde، galiba، tahmin", en: "Speculation: herhalde, galiba, tahmin" },
    objectivesFa: ["herhalde و galiba را بر اساس درجه‌ی اطمینان جایگزین می‌کنید", "الگوهای tahminimce و -abilir/-abilir herhalde را در گذشته و حال می‌سازید", "در یک متن کوتاه، حدس‌ها را با سطح اطمینان متمایز می‌نویسید"],
    estMinutes: 15,
    vocabIds: ["tr-b2-w016", "tr-b2-w017", "tr-b2-w018"],
    elements: [
      {
        kind: "explain",
        titleFa: "پله‌های اطمینان",
        bodyFa: "سه قید گمان در ترکیه سه سطح اطمینان می‌دهند: herhalde (گمانِ قوی بر پایه‌ی نشانه‌ها)، galiba (گمانِ گفتاری و کم‌اطمینان‌تر) و بندِ tahminimce / tahminime göre (به حدسِ من). فعلِ گمان با -abilir (امکان) یا با شکل‌های گذشته می‌آید: Herhalde unuttu؛ Galiba gelmedi؛ Tahminimce sınav zor olacak. این پله‌ها در روایت‌های B2 برای بازسازی گذشته هم به‌کار می‌روند.",
        examples: [
          { text: "Telefona cevap vermiyor; herhalde uyuyor.", fa: "جواب تلفن نمی‌دهد؛ حتماً خواب است." },
          { text: "Galiba toplantıya katılmadı; yorgundu.", fa: "ظاهراً در جلسه شرکت نکرد؛ خسته بود." },
          { text: "Tahminimce proje bir hafta gecikecek.", fa: "به حدسم پروژه یک هفته عقب می‌افتد." },
          { text: "O an herhalde hiçbir şey fark etmemişti.", fa: "در آن لحظه احتمالاً هیچ چیز را متوجه نشده بود." },
        ],
        notesFa: ["herhalde ≠ kesinlikle: herhalde گمان است، kesinlikle قطعیت کامل.", "در گذشته‌ی استمراری هم می‌نشیند: Herhalde çalışıyordu (احتمالاً داشت کار می‌کرد)."],
      },
      { kind: "exercise", exercise: { kind: "matching", id: "tr-b2-e016", skill: "vocabulary", promptFa: "قیدهای گمان و فعلِ حدس را به معنای فارسی‌شان وصل کنید.", pairs: [ { a: "herhalde", b: "حتماً؛ به گمانِ قوی" }, { a: "galiba", b: "به‌گمانم؛ ظاهراً" }, { a: "tahmin etmek", b: "حدس زدن" } ], explanationFa: "سه سطح اطمینان: herhalde قوی‌ترین گمان است، galiba گفتاری و کم‌اطمینان‌تر، tahmin etmek فعلِ خودِ حدس‌زدن." } },
      { kind: "exercise", exercise: { kind: "fill_blank", id: "tr-b2-e017", skill: "grammar", promptFa: "جای خالی را پر کنید: «آسمان ابری است؛ فردا حتماً باران می‌بارد.»", sentence: "Gökyüzü kapalı; yarın yağmur yağar ___.", accepted: ["herhalde"], hintFa: "گمانِ قوی بر پایه‌ی نشانه‌ها.", explanationFa: "yağmur yağar herhalde — aorist برای گمانِ عمومی + herhalde برای سطح اطمینان." } },
      { kind: "exercise", exercise: { kind: "multiple_choice", id: "tr-b2-e018", skill: "grammar", promptFa: "اطمینان کامل ندارید ولی احتمال قوی است. کدام قید مناسب است؟", options: ["herhalde", "kesinlikle", "asla", "hiçbir zaman"], answerIndex: 0, explanationFa: "herhalde گمانِ قوی را می‌گوید؛ kesinlikle قطعیت، asla و hiçbir زمان نفیِ کامل‌اند." } },
    ],
  },
  {
    id: "tr-b2-m2-l0",
    level: "B2",
    module: "tr-b2-m2",
    title: { fa: "حسرت گذشته: -saydı → -ardı", en: "Past regrets: -saydı → -ardı" },
    objectivesFa: ["زنجیره‌ی شرطِ گذشته را با صرف کامل شخص‌ها می‌سازید (gelseydim… gelirdim)", "واک‌هارمونیِ نتیجه‌ی -ardı/-erdi را در همه‌ی فعل‌ها کنترل می‌کنید", "حسرت‌ها را با pişman، boşa و aksine رنگ می‌دهید"],
    estMinutes: 15,
    vocabIds: ["tr-b2-w019", "tr-b2-w020", "tr-b2-w021"],
    elements: [
      {
        kind: "explain",
        titleFa: "زنجیره‌ی کامل: -sAy + -Ar + -di",
        bodyFa: "شرطِ گذشته دو حلقه دارد: بند شرط با -saydı/-sede (biriktirseydik، gelseydim) و بند نتیجه با -ardı/-erdi (biriktirirdik، gelirdim). پسوند نتیجه به آخرین واکه‌ی بن گوش می‌دهد: bak → bakardı، git → giderdi، gör → görürdü، bul → bulurdu، yetiş → yetişirdi، düşün → düşünürdü. این زنجیره، علتِ پشیمانی را می‌گفت: pişman olmak از کاری که نکردید.",
        examples: [
          { text: "Zamanında çıksaydık otobüse yetişirdik.", fa: "اگر به‌موقع خارج می‌شدیم، به اتوبوس می‌رسیدیم." },
          { text: "Telefon etsen gelirdim.", fa: "اگر زنگ می‌زدی می‌آمدم." },
          { text: "Kararımdan çok pişmanım; bütün o emek boşa gitti.", fa: "از تصمیمم خیلی پشیمانم؛ تمام آن زحمت هدر رفت." },
          { text: "Sanıldığı gibi kolay değildi; aksine, her aşama bir sorun çıktı.", fa: "طبق تصور آسان نبود؛ برعکس، هر مرحله یک دردسر بیرون آمد." },
        ],
        notesFa: ["شخص‌ها روی هر دو بند می‌نشینند: çıksaydık / yetişirdik، gelsen / gelirdim.", "اگر نتیجه‌ی مثبت را نفی کنید، پسوند نفی به -Ar می‌چسبد: kaçırmazdık (از دست نمی‌دادیم)."],
      },
      { kind: "exercise", exercise: { kind: "fill_blank", id: "tr-b2-e019", skill: "grammar", promptFa: "جای خالی را پر کنید: «اگر به‌موقع خارج می‌شدیم، به اتوبوس می‌رسیدیم.» (yetişmek)", sentence: "Zamanında çıksaydık otobüse ___ (yetişmek — biz).", accepted: ["yetişirdik"], hintFa: "نتیجه‌ی شرطِ گذشته؛ واکه‌ی بن i است.", explanationFa: "yetiş (واکه‌ی i) + -ir + dik → yetişirdik؛ i + erdi = irdi." } },
      { kind: "exercise", exercise: { kind: "word_order", id: "tr-b2-e020", skill: "grammar", promptFa: "واژه‌ها را مرتب کنید تا معنای «اگر زودتر بیدار می‌شدیم، قطار را از دست نمی‌دادیم» را بدهد.", taskFa: "اگر زودتر بیدار می‌شدیم، قطار را از دست نمی‌دادیم", words: ["Daha", "erken", "uyansaydık", "treni", "kaçırmazdık", "."], answer: "Daha erken uyansaydık treni kaçırmazdık.", explanationFa: "بند شرط با -saydı در آغاز و نتیجه‌ی منفی با -mazdık در پایان: kaç + ı + maz + dık." } },
      { kind: "exercise", exercise: { kind: "multiple_choice", id: "tr-b2-e021", skill: "grammar", promptFa: "کدام شکل نتیجه‌ی شرطِ گذشته درست است؟", question: "Keşke bana haber verseydin, ben de ___.", options: ["gelirdim", "geliyordum", "geldim", "gelirim"], answerIndex: 0, explanationFa: "نتیجه‌ی شرطِ گذشته با -ardı/-erdi می‌آید: gelirdim؛ شکل‌های دیگر زمان‌های واقعی‌اند، نه فرضی." } },
    ],
  },
  {
    id: "tr-b2-m2-l1",
    level: "B2",
    module: "tr-b2-m2",
    title: { fa: "کنرفکت‌فکت: -mış olsaydı", en: "Counterfactuals: -mış olsaydı" },
    objectivesFa: ["شرطِ گذشته‌ی کامل را با -mış olur + گذشته می‌سازید (yetişmiş olurduk)", "تفاوت نتیجه‌ی ساده‌ی -ardı و نتیجه‌ی کامل -mış olurdu را تشخیص می‌دهید", "درباره‌ی مسیرهای شغلی رهاشده با meslek و kariyer حرف می‌زنید"],
    estMinutes: 15,
    vocabIds: ["tr-b2-w022", "tr-b2-w023", "tr-b2-w024"],
    elements: [
      {
        kind: "explain",
        titleFa: "شرطی که نتیجه‌اش هم تمام شده: -mış olur-",
        bodyFa: "وقتی نتیجه‌ی فرضی در گذشته «کامل» می‌شد (رسیده بودیم، برده بودیم)، به‌جای -ardı ساده از -mış olur + گذشته استفاده می‌کنید: Erken çıksaydık konsere yetişmiş olurduk — «اگر زودتر خارج می‌شدیم، به کنسرت رسیده بودیم». تفاوت مهم: gelirdim یعنی «می‌آمدم» (فرضِ ساده)؛ gelmiş olurduk یعنی «آمده بودیم» (نتیجه‌ی کامل و تما‌م‌شده). نفی‌اش: kaçırmış olmazdık (از دست نکرده بودیم).",
        examples: [
          { text: "Erken yatsaydık bugün daha dinlenmiş olurduk.", fa: "اگر زودتر می‌خوابیدیم، امروز راحت‌تر استراحت کرده بودیم." },
          { text: "Dün gece çalışsaydık sınavı geçmiş olurduk.", fa: "اگر دیشب درس می‌خواندیم، امتحان را قبول شده بودیم." },
          { text: "Tıp okusaydım doktor olurdum; mesleği değiştirdim, ama pişman değilim.", fa: "اگر پزشکی می‌خواندم پزشک می‌شدم؛ حرفه‌ام را عوض کردم، ولی پشیمان نیستم." },
          { text: "Sonuç herkes için büyük bir hayal kırıklığıydı.", fa: "نتیجه برای همه یک ناکامی بزرگ بود." },
        ],
        notesFa: ["کالیب: -sAy + -mIş olur + شخصِ گذشته: okumuş olurduk، yapmış olurdu، görmüş olurdu.", "در گفتار روزمره گاهی -ardı ساده هم می‌شنوید، ولی در نوشتار B2 شکل کامل دقیق‌تر است."],
      },
      { kind: "exercise", exercise: { kind: "fill_blank", id: "tr-b2-e022", skill: "grammar", promptFa: "جای خالی را پر کنید: «اگر زودتر می‌خوابیدیم، امروز راحت‌تر استراحت کرده بودیم.» (olmak)", sentence: "Erken yatsaydık bugün daha dinlenmiş ___ (olmak — biz).", accepted: ["olurduk"], hintFa: "نتیجه‌ی کاملِ شرطِ گذشته.", explanationFa: "-sAy + -mIş olur + -duk: dinlenmiş olurduk؛ ol- + -muş + olur + duk." } },
      { kind: "exercise", exercise: { kind: "translation", id: "tr-b2-e023", skill: "grammar", promptFa: "این جمله را به ترکی ترجمه کنید: «اگر دیشب درس می‌خواندیم، امتحان را قبول شده بودیم.»", direction: "from_fa", source: "اگر دیشب درس می‌خواندیم، امتحان را قبول شده بودیم.", accepted: ["Dün gece çalışsaydık sınavı geçmiş olurduk.", "Dün gece çalışsaydık sınavı geçebilirdik."], explanationFa: "شرطِ گذشته + نتیجه‌ی کامل: çalışsaydık … geçmiş olurduk؛ گزینه‌ی دوم با -ebilirdi حسرتِ توانایی را می‌گوید." } },
      { kind: "exercise", exercise: { kind: "multiple_choice", id: "tr-b2-e024", skill: "grammar", promptFa: "امتحان را از دست دادید چون اتوبوس نیامد. کدام شکل دقیق‌ترین فرضِ گذشته‌ی کامل است؟", question: "Otobüs gelseydi sınavı ___.", options: ["kaçırmış olmazdık", "kaçırmazdık", "kaçırmadık", "kaçırmıyoruz"], answerIndex: 0, explanationFa: "واقعه‌ی از‌دست‌دادن تمام شده است، پس نتیجه‌ی کامل لازم است: kaçırmış olmazdık؛ kaçırmazdık در گفتار قابل‌قبول ولی کم‌دقت‌تر است." } },
    ],
  },
  {
    id: "tr-b2-m2-l2",
    level: "B2",
    module: "tr-b2-m2",
    title: { fa: "کاش‌ها: keşke و آرزو", en: "Wishes: keşke and arzu" },
    objectivesFa: ["سه فرم keşke را برای حال، گذشته و گذشته‌ی کامل می‌سازید", "آرزوها را با arzu و pişmanlık در جملات احساسی بیان می‌کنید", "در مکالمه، حسرت را مؤدبانه و طبیعی به‌کار می‌برید"],
    estMinutes: 15,
    vocabIds: ["tr-b2-w025", "tr-b2-w026", "tr-b2-w027"],
    elements: [
      {
        kind: "explain",
        titleFa: "سه فرم keşke",
        bodyFa: "keşke همیشه با کیپِ شرط می‌آید؛ زمانِ شرط، زمانِ آرزو را می‌گوید: keşke gelse (کاش بیاید — آرزوی حال)، keşke gelseydi (کاش می‌آمد — حسرتِ گذشته)، keşke gelmiş olsaydı (کاش آمده بود — گذشته‌ی کاملِ رخ‌نداده). برای آرزوهای فاعلی از شخص بند شرط استفاده کنید: keşke o gün seni de götürseydim.",
        examples: [
          { text: "Keşke biraz daha uzun kalsaydık.", fa: "کاش کمی بیشتر می‌ماندیم." },
          { text: "Keşke o zaman daha çok para biriktirseydik.", fa: "کاش آن موقع پول بیشتری پس‌انداز می‌کردیم." },
          { text: "Keşke bütün arzular gerçekleşse!", fa: "کاش همه‌ی آرزوها برآورده می‌شد!" },
          { text: "Bu karar beni büyük bir pişmanlığa götürdü.", fa: "این تصمیم مرا به پشیمانی بزرگی کشاند." },
        ],
        notesFa: ["جوابِ کوتاهِ همدردی: Keşke! یا Ben de öyle umuyorum.", "gerçekleşmek (برآورده شدن) فقط آرزوها و نقشه‌ها را می‌گیرد؛ «فعل کردنِ» کسی نیست."],
      },
      {
        kind: "dialogue",
        titleFa: "آرزوهای یک شب بارانی",
        situationFa: "دو دوست در کافه از گذشته و تصمیم‌های رهاشده حرف می‌زنند.",
        lines: [
          { speaker: "Deniz", text: "Keşke o zaman daha çok para biriktirseydik.", fa: "کاش آن موقع پول بیشتری پس‌انداز می‌کردیم." },
          { speaker: "Elif", text: "Keşke! Ama iyi ki şu evi aldık; pişmanlık yok.", fa: "کاش! اما خوب است که آن خانه را خریدیم؛ پشیمانی نیست." },
          { speaker: "Deniz", text: "Haklısın. Keşke biraz daha uzun kalsaydık İzmir'de.", fa: "حق داری. کاش در ازمیر کمی بیشتر می‌ماندیم." },
          { speaker: "Elif", text: "Yazın tekrar gidelim; bu kez arzumuz gerçek olsun.", fa: "تابستان دوباره برویم؛ این بار آرزویمان برآورده شود." },
        ],
      },
      { kind: "exercise", exercise: { kind: "fill_blank", id: "tr-b2-e025", skill: "grammar", promptFa: "جای خالی را پر کنید: «کاش آن موقع پول بیشتری پس‌انداز می‌کردیم.» (biriktirmek)", sentence: "Keşke o zaman daha çok para ___ (biriktirmek — biz).", accepted: ["biriktirseydik"], hintFa: "کیپِ شرطِ گذشته + شخصِ ما.", explanationFa: "biriktir + se + y + dik → biriktirseydik؛ بافِ y بعد از واکه‌ی e." } },
      { kind: "exercise", exercise: { kind: "multiple_choice", id: "tr-b2-e026", skill: "grammar", promptFa: "کدام پسوند بعد از keşke و برای حسرتِ گذشته درست است؟", question: "Keşke o gün onun sözlerini dinle___.", options: ["seydim", "dim", "yordum", "yeceğim"], answerIndex: 0, explanationFa: "keşke + کیپِ شرط: dinle + se + y + dim → dinleseydim؛ شکل‌های دیگر گذشته‌ی واقعی یا آینده‌اند." } },
      { kind: "exercise", exercise: { kind: "translation", id: "tr-b2-e027", skill: "grammar", promptFa: "این جمله را به ترکی ترجمه کنید: «کاش آن روز تو را هم با خود می‌بردم.»", direction: "from_fa", source: "کاش آن روز تو را هم با خود می‌بردم.", accepted: ["Keşke o gün seni de götürseydim.", "Keşke o gün seni de yanımıza götürseydim."], explanationFa: "keşke + شرطِ گذشته: götür + se + y + dim؛ götürmek = بردن (چیز/آدمی را با خود)." } },
    ],
  },
  {
    id: "tr-b2-m3-l0",
    level: "B2",
    module: "tr-b2-m3",
    title: { fa: "مجهول پایه: -Ildı", en: "Basic passive: -Ildı" },
    objectivesFa: ["مجهول با -Il- را در بن‌های هماهنگ با واکه می‌سازید (yazıldı، kuruldu، anlatıldı)", "قانون پسوند -n بعد از واکه و l را تشخیص می‌دهید (okundu، alındı، bölündü)", "جمله‌های بی‌فاعلِ مکانیکی مثل «قرارداد امضا شد» را می‌سازید"],
    estMinutes: 15,
    vocabIds: ["tr-b2-w028", "tr-b2-w029", "tr-b2-w030"],
    elements: [
      {
        kind: "explain",
        titleFa: "ساختن مجهول: دو پسوند",
        bodyFa: "مجهول ترکی با دو شکل می‌آید: اگر بن با صامت تمام شود، -(I)l با واک‌هارمونی: yap- → yapılmak، yaz- → yazılmak، anlat- → anlatılmak، sat- → satılmak. اگر بن با واکه یا l تمام شود، پسوند -n می‌آید: oku- → okunmak (خوانده شدن)، al- → alınmak، böl- → bölünmek. نتیجه: mektup 1910 yılında yazıldı؛ şirket 2010'da kuruldu؛ sözleşme imzalandı؛ bina tasarlandı.",
        examples: [
          { text: "Mektup 1910 yılında yazıldı.", fa: "نامه در سال ۱۹۱۰ نوشته شد." },
          { text: "Bu okul 1953 yılında kuruldu.", fa: "این مدرسه در سال ۱۹۵۳ تأسیس شد." },
          { text: "Sözleşmeyi iki taraf da imzaladı.", fa: "هر دو طرف قرارداد را امضا کردند (فاعل معلوم)." },
          { text: "Bu bina genç bir mimar tarafından tasarlandı.", fa: "این ساختمان توسط معمار جوانی طراحی شد." },
        ],
        notesFa: ["فاعلِ اختیاری با tarafından می‌آید؛ اگر فاعل مهم نیست، حذفش کنید — این قدرتِ مجهول است.", "çalışmak → çalışıldı: «کار شد/انجام شد» بدون فاعل — در گزارش‌های اداری رایج."],
      },
      { kind: "exercise", exercise: { kind: "fill_blank", id: "tr-b2-e028", skill: "grammar", promptFa: "جای خالی را پر کنید: «نامه در سال ۱۹۱۰ نوشته شد.» (yazmak)", sentence: "Mektup 1910 yılında ___ (yazmak).", accepted: ["yazıldı"], hintFa: "بن با z تمام می‌شود — پسوند -(I)l.", explanationFa: "yaz + ıldı → yazıldı؛ واک‌هارمونی: واکه‌ی بن a → ı." } },
      { kind: "exercise", exercise: { kind: "multiple_choice", id: "tr-b2-e029", skill: "grammar", promptFa: "کدام شکل مجهولِ درستِ satmak است؟", question: "Bu kitap dün on bin adet ___.", options: ["satıldı", "satuldu", "sattıldı", "satılandı"], answerIndex: 0, explanationFa: "sat (بن صامتی با a) + ıldı → satıldı؛ دو شکل پسوند پشت هم یا -lan اضافه غلط است." } },
      { kind: "exercise", exercise: { kind: "word_order", id: "tr-b2-e030", skill: "grammar", promptFa: "واژه‌ها را مرتب کنید تا معنای «این مدرسه در سال ۱۹۵۳ تأسیس شد» را بدهد.", taskFa: "این مدرسه در سال ۱۹۵۳ تأسیس شد", words: ["Bu", "okul", "1953", "yılında", "kuruldu", "."], answer: "Bu okul 1953 yılında kuruldu.", explanationFa: "مجهولِ گذشته: kuruldu = تأسیس شد؛ مشخصه‌ی زمان با -ında می‌آید: 1953 yılında." } },
    ],
  },
  {
    id: "tr-b2-m3-l1",
    level: "B2",
    module: "tr-b2-m3",
    title: { fa: "زبان خبر: مجهول در زمان‌ها", en: "News language: the passive across tenses" },
    objectivesFa: ["مجهول را در استمرار و خبریِ -mış می‌سازید (yapılıyor، tamamlanmış)", "سبک بی‌فاعلِ تیتر و خبر را با açıklandı/ertelendi/onaylandı می‌خوانید", "جمله‌ی خبری کوتاه را به فارسی دقیق ترجمه می‌کنید"],
    estMinutes: 15,
    vocabIds: ["tr-b2-w031", "tr-b2-w032", "tr-b2-w033"],
    elements: [
      {
        kind: "explain",
        titleFa: "خبر بدون فاعل",
        bodyFa: "اخبار دوست دارند فاعل را مخفی کنند: «اعلام شد، عقب افتاد، تأیید شد». برای این‌ها مجهول در هر زمانی لازم است: گذشته‌ی ساده (açıklandı)، استمرار (açıklanıyor — در حال اعلام)، خبریِ -mış (tamamlanmış — تمام‌شده گزارش شده). سه فعلِ ستون خبر: açıklamak (اعلام کردن)، onaylamak (تأیید کردن)، ertelemek (به تعویق انداختن)؛ مجهول‌هایشان به‌ترتیب می‌شود: açıklandı، onaylandı، ertelendi.",
        examples: [
          { text: "Sonuçlar dün akşam saat dokuzda açıklandı.", fa: "نتایج دیشب ساعت نه اعلام شد." },
          { text: "Yeni köprü hâlâ yapılıyor.", fa: "پل جدید هنوز در حال ساخته شدن است." },
          { text: "Parlamento, yeni yasayı dün onayladı.", fa: "پارلمان قانون جدید را دیروز تأیید کرد (فاعل معلوم)." },
          { text: "Etkinlik hava koşulları nedeniyle ertelendi.", fa: "رویداد به دلیل شرایط جوی به تعویق افتاد." },
        ],
        notesFa: ["تیترهای روزنامه فعل را جلو می‌اندازند و فاعل را حذف می‌کنند: Ertelendi، Açıklandı.", "gecikmek (دیر شدنِ خودش) ≠ ertelemek (عقب انداختنِ عمدی) — در خبرها تفاوت حقوقی دارد."],
      },
      { kind: "exercise", exercise: { kind: "fill_blank", id: "tr-b2-e031", skill: "grammar", promptFa: "جای خالی را پر کنید: «پل جدید هنوز در حال ساخته شدن است.» (yapmak)", sentence: "Yeni köprü hâlâ ___ (yapmak).", accepted: ["yapılıyor"], hintFa: "مجهولِ استمراری.", explanationFa: "yap + ılıyor → yapılıyor؛ استمرارِ مجهول = پسوند -Il + -iyor." } },
      { kind: "exercise", exercise: { kind: "matching", id: "tr-b2-e032", skill: "vocabulary", promptFa: "فعل‌های مجهولِ خبری را به معنای فارسی‌شان وصل کنید.", pairs: [ { a: "açıklandı", b: "اعلام شد" }, { a: "ertelendi", b: "به تعویق افتاد" }, { a: "onaylandı", b: "تأیید شد" }, { a: "belirtilmedi", b: "ذکر نشد" } ], explanationFa: "چهار فعلِ پرتکرار تیترها؛ همه مجهول‌اند و فاعلِ واقعی در پسِ پرده است." } },
      { kind: "exercise", exercise: { kind: "translation", id: "tr-b2-e033", skill: "grammar", promptFa: "این جمله را به فارسی ترجمه کنید.", direction: "to_fa", source: "Sonuçlar dün akşam saat dokuzda açıklandı.", accepted: ["نتایج دیشب ساعت نه اعلام شد.", "نتایج دیروز شب ساعت ۹ اعلام شد.", "نتایج دیشب ساعت نه به‌طور رسمی اعلام شد."], explanationFa: "açıklandı مجهول است؛ در فارسی با «اعلام شد» می‌نشیند — فاعلِ واقعی «کسی که اعلام کرد» حذف شده است." } },
    ],
  },
  {
    id: "tr-b2-m3-l2",
    level: "B2",
    module: "tr-b2-m3",
    title: { fa: "مجهول و علت: nedeniyle", en: "Passive and cause: nedeniyle" },
    objectivesFa: ["علت را با nedeniyle به جمله‌های مجهول می‌چسبانید", "فاعلِ معلوم را با توسط نشان می‌دهید و جایش را تشخیص می‌دهید", "خطای رایجِ «مجهول بدون پسوند مجهول» را پیدا و اصلاح می‌کنید"],
    estMinutes: 15,
    vocabIds: ["tr-b2-w034", "tr-b2-w035", "tr-b2-w036"],
    elements: [
      {
        kind: "explain",
        titleFa: "کالیب خبری: علت + مجهول",
        bodyFa: "الگوی ثابت گزارش‌ها: علت با nedeniyle + فعل مجهول: Sağnak yağış nedeniyle okullar tatil edildi؛ Yoğun kar nedeniyle yollar kapatıldı. اگر خواستید فاعل را بگویید، توسط می‌آید: Bu kitap yazar tarafından yazıldı. یادآوری سه فعلِ محیط خبر: yasaklamak (ممنوع کردن)، engellemek (سد کردن)، yenilemek (نوسازی کردن) — هر سه مجهولِ پرتکرار دارند: yasaklandı، engellendi، yenilendi.",
        examples: [
          { text: "Sağnak yağış nedeniyle şehir merkezi ulaşıma kapatıldı.", fa: "به دلیل رگبار باران، مرکز شهر به تردد بسته شد." },
          { text: "Kaza, trafiği saatlerce engelledi.", fa: "تصادف ساعت‌ها تردد را مسدود کرد (فاعل معلوم)." },
          { text: "Şehir merkezinde sigara içmek yasaklandı.", fa: "کشیدن سیگار در مرکز شهر ممنوع شد." },
          { text: "Eski köprü yenilendi ve trafiğe açıldı.", fa: "پل قدیمی نوسازی شد و به تردد باز شد." },
        ],
        notesFa: ["nedeniyle = «به دلیلِ»؛ جای آن بعد از علت می‌آید: kar nedeniyle (به دلیل برف).", "tarafından فقط با مجهول کار می‌کند؛ در جمله‌ی معلوم توسط معنا نمی‌دهد."],
      },
      { kind: "exercise", exercise: { kind: "fill_blank", id: "tr-b2-e034", skill: "grammar", promptFa: "جای خالی را پر کنید: «به دلیل رگبار باران، مرکز شهر به تردد بسته شد.»", sentence: "Sağnak yağış ___ şehir merkezi ulaşıma kapatıldı.", accepted: ["nedeniyle"], hintFa: "پیوندِ علت در سبک خبر.", explanationFa: "nedeniyle بعد از علت می‌آید: yağış nedeniyle (به دلیل باران)." } },
      { kind: "exercise", exercise: { kind: "error_detection", id: "tr-b2-e035", skill: "grammar", promptFa: "کدام تکه‌ی جمله غلط است؟", sentence: "Bu kitap yazar tarafından yazdı.", options: ["Bu kitap", "yazar", "tarafından", "yazdı"], answerIndex: 3, correction: "yazıldı", correctedSentence: "Bu kitap yazar tarafından yazıldı.", explanationFa: "بعد از توسط حتماً فعل مجهول لازم است: yazdı → yazıldı؛ بدون پسوند مجهول، جمله فاعلِ واقعی ندارد." } },
      { kind: "exercise", exercise: { kind: "multiple_choice", id: "tr-b2-e036", skill: "grammar", promptFa: "کدام شکل مجهولِ درست است؟ («خیابان‌ها هر صبح پاک‌سازی می‌شوند.»)", question: "Sokaklar her sabah ___.", options: ["temizleniyor", "temizliyor", "temizle", "temizlenmişti"], answerIndex: 0, explanationFa: "temizlemek + -l → temizlenmek؛ استمرارِ مجهول: temizleniyor؛ temizliyor معلوم است (پاک‌سازی می‌کند)." } },
    ],
  },
  {
    id: "tr-b2-m4-l0",
    level: "B2",
    module: "tr-b2-m4",
    title: { fa: "نقل مستقیم: dedi ki و diye", en: "Direct quotes: dedi ki and diye" },
    objectivesFa: ["نقل مستقیم را با دو الگوی «…» dedi و «…» diye söyledi می‌سازید", "جمله‌های نقل‌شده را با -dIK + ملکی گزارش می‌کنید", "بیانیه‌های رسمی (açıklama) و ادعاها (iddia) را در نقل بازمی‌شناسید"],
    estMinutes: 15,
    vocabIds: ["tr-b2-w037", "tr-b2-w038", "tr-b2-w039"],
    elements: [
      {
        kind: "explain",
        titleFa: "دو مسیر نقل",
        bodyFa: "ترکی دو راه برای «گفتِ حرفِ دیگران» دارد: نقل مستقیم با ویرگول یا نقل‌قول: Ali, 'Yarın gelirim' dedi؛ و نقل با diye: 'Yarın gelirim' diye söyledi. برای نقلِ غیرمستقیم، بندِ -dIK با ملکی می‌آید: Yarın geleceğini söyledi (گفت که فردا می‌آید). در اخبار و بیانیه‌ها، الگوی haberde denildi ki… یا açıklama yapmak کلیدِ ورود به نقل است.",
        examples: [
          { text: "Ali, 'Sabah erken çıkacağım' dedi.", fa: "علی گفت: «صبح زود بیرون می‌روم.»" },
          { text: "'Sabah erken çıkacağım' diye söyledi.", fa: "گفت که «صبح زود بیرون می‌روم.»" },
          { text: "Yarın geç geleceğini söyledi.", fa: "گفت که فردا دیر می‌رسد." },
          { text: "Şirket basınla kısa bir açıklama yaptı.", fa: "شرکت بیانیه‌ی کوتاهی به مطبوعات داد." },
        ],
        notesFa: ["بعد از بندِ -dIK فعل نقل‌کننده می‌آید: geleceğini söyledi، geldiğini duydu.", "diye هم نقل می‌کند هم سبب می‌دهد؛ بین آن‌ها با موقعیت تشخیص دهید."],
      },
      { kind: "exercise", exercise: { kind: "fill_blank", id: "tr-b2-e037", skill: "grammar", promptFa: "جای خالی را پر کنید: «دوستش گفت: «صبح زود بیرون می‌روم.»»", sentence: "Arkadaşı, 'Sabah erken çıkacağım' ___ söyledi.", accepted: ["diye"], hintFa: "نقل‌قول + کلمه‌ی ربطِ نقل.", explanationFa: "الگوی نقل با diye: نقل‌قول + diye + فعلِ گفتن؛ معادل گفتارِ نقل‌شده‌ی غیررسمی." } },
      { kind: "exercise", exercise: { kind: "multiple_choice", id: "tr-b2-e038", skill: "grammar", promptFa: "کدام شکل نقلِ غیرمستقیم درست است؟ («مدیر گفت که فردا جلسه را لغو می‌کند.»)", question: "Müdür yarın toplantıyı iptal edeceğini ___.", options: ["söyledi", "diyor ki", "dedi ki", "diye"], answerIndex: 0, explanationFa: "بندِ -dIK + ملکی + فعلِ گفتن: iptal edeceğini söyledi؛ dedi ki فقط با نقل مستقیم می‌آید." } },
      { kind: "exercise", exercise: { kind: "word_order", id: "tr-b2-e039", skill: "grammar", promptFa: "واژه‌ها را مرتب کنید تا معنای «گفت که فردا دیر می‌رسد» را بدهد.", taskFa: "گفت که فردا دیر می‌رسد", words: ["Yarın", "geç", "geleceğini", "söyledi", "."], answer: "Yarın geç geleceğini söyledi.", explanationFa: "بندِ نقل با -dIK: gelecek + ğ + i + ni → geleceğini؛ فاعلِ بندِ نقل ملکی می‌گیرد." } },
    ],
  },
  {
    id: "tr-b2-m4-l1",
    level: "B2",
    module: "tr-b2-m4",
    title: { fa: "دستورهای نقل‌شده: yapmasını istedi", en: "Reported requests: yapmasını istedi" },
    objectivesFa: ["دستور و خواهش را با -mAsI + ملکی نقل می‌کنید (gelmesini istedi)", "فعل‌های emir، rica etmek و öneri را در کارها به‌کار می‌برید", "خطای bana/benden در نقلِ دستورها را تشخیص می‌دهید"],
    estMinutes: 15,
    vocabIds: ["tr-b2-w040", "tr-b2-w041", "tr-b2-w042"],
    elements: [
      {
        kind: "explain",
        titleFa: "فرمول دستور نقل‌شده",
        bodyFa: "برای نقلِ دستور و خواهش، فعل با -mAsI می‌آید و شخصِ فاعل با ملکی روی آن می‌نشیند: gelmesini istedi (خواست که بیاید)، bitirmemi istedi (از من خواست تمام کنم)، katılmanızı rica etti (از شما خواست شرکت کنید). فعل‌های نقل‌کننده با شدت متفاوت‌اند: rica etmek (خواهش، مؤدبانه‌ترین)، istemek (خواستن)، önermek (پیشنهاد)، emretmek (امر کردن، رسمی).",
        examples: [
          { text: "Patron raporu bugün bitirmemi istedi.", fa: "مدیر از من خواست گزارش را امروز تمام کنم." },
          { text: "Müdür toplantıyı öğleden sonraya ertelememizi istedi.", fa: "مدیر خواست جلسه را به بعدازظهر موکول کنیم." },
          { text: "Müşterilerimizden gürültü yapmamalarını rica ediyoruz.", fa: "از مشتریان‌مان خواهش می‌کنیم سر و صدا نکنند." },
          { text: "Patron tüm dokümanların arşivlenmesini emretti.", fa: "مدیر امر کرد همه‌ی مدارک بایگانی شوند." },
        ],
        notesFa: ["واک‌هارمونی: gelmesini، okumasını، yapmasını، çalışmamasını — پسوند -mAsI به بن گوش می‌دهد.", "فاعلِ فعلِ نقل‌کننده با -den یا ملکی می‌آید: benden… istedi یا benim… istedi — bana غلط است."],
      },
      { kind: "exercise", exercise: { kind: "fill_blank", id: "tr-b2-e040", skill: "grammar", promptFa: "جای خالی را پر کنید: «مدیر از من خواست گزارش را امروز تمام کنم.»", sentence: "Patron raporu bugün bitir___ istedi.", accepted: ["memi"], hintFa: "bitir + پسوند -me + ملکیِ من.", explanationFa: "bitir + me + mi → bitirmemi؛ ملکیِ من (mi) روی پسوندِ -me می‌نشیند." } },
      { kind: "exercise", exercise: { kind: "translation", id: "tr-b2-e041", skill: "grammar", promptFa: "این جمله را به ترکی ترجمه کنید: «مدیر خواست جلسه را به بعدازظهر موکول کنیم.»", direction: "from_fa", source: "مدیر خواست جلسه را به بعدازظهر موکول کنیم.", accepted: ["Müdür toplantıyı öğleden sonraya ertelememizi istedi.", "Müdür toplantıyı öğleden sonraya bırakmamızı istedi."], explanationFa: "دستورِ نقل‌شده با -mAsI + ملکیِ ما: ertelememizi/bırakmamızı istedi." } },
      { kind: "exercise", exercise: { kind: "error_detection", id: "tr-b2-e042", skill: "grammar", promptFa: "کدام تکه‌ی جمله غلط است؟", sentence: "Doktor bana sigarayı bırakmam istedi.", options: ["Doktor", "bana", "sigarayı", "bırakmam"], answerIndex: 1, correction: "benden", correctedSentence: "Doktor benden sigarayı bırakmamı istedi.", explanationFa: "فعلِ istemek در نقلِ دستور با فاعلِ -den می‌آید: benden… bırakmamı؛ bana جهت‌پسوند است و اینجا غلط." } },
    ],
  },
  {
    id: "tr-b2-m4-l2",
    level: "B2",
    module: "tr-b2-m4",
    title: { fa: "شایعه و -mış شاهدی", en: "Gossip and the evidential -mış" },
    objectivesFa: ["حرف‌های تأییدنشده را با -miş نقل می‌کنید (taşınmış، gidiyormuş)", "سه واژه‌ی دنیای شایعه را در جمله به‌کار می‌برید: dedikodu، söylenti، kaynak", "تفاوت خبرِ موثق و شایعه را در زبان خبر تشخیص می‌دهید"],
    estMinutes: 15,
    vocabIds: ["tr-b2-w043", "tr-b2-w044", "tr-b2-w045"],
    elements: [
      {
        kind: "explain",
        titleFa: "چشمِ شایعه: -miş روی هر زمانی",
        bodyFa: "وقتی منبعِ خبر دیگران است و مطمئن نیستید، -miş روی هر زمانی می‌نشیند: taşınmış (گفته‌اند جابه‌جا شده)، gidiyormuş (گفته‌اند دارد می‌رود — استمرار + شاهدی)، çıkarılmış diye duydum (شنیده‌ام اخراج شده). الگوهای ثابت: … diye duydum (شنیده‌ام که…)، diyorlar (می‌گویند)، iddiaya göre (به ادعای…). واژه‌های جهانِ شایعه: dedikodu (غیبت)، söylenti (شایعه)، kaynak (منبع).",
        examples: [
          { text: "Onu işten çıkarılmış diye duydum.", fa: "شنیده‌ام او را از کار اخراج کرده‌اند." },
          { text: "Ali İzmir'e taşınmış; bunu annesinden duydum.", fa: "علی به ازمیر جابه‌جا شده؛ این را از مادرش شنیدم." },
          { text: "Şirketin satılacağına dair bir söylenti dolaşıyor.", fa: "شایعه‌ای مبنی بر فروش شرکت در گردش است." },
          { text: "Haberin kaynağı açıklanmadı; iddia hâlâ kanıt bekliyor.", fa: "منبع خبر اعلام نشد؛ ادعا هنوز منتظر مدارک است." },
        ],
        notesFa: ["gidiyormuş = gid + iyor + muş: استمرار + شاهدی؛ پسوند -mış روی هر زمانی می‌نشیند.", "dedikodu برای حرف‌پشت‌سرِ روزمره، söylenti برای شایعه‌ی عمومی؛ dedikodu داخل‌تر است."],
      },
      { kind: "exercise", exercise: { kind: "fill_blank", id: "tr-b2-e043", skill: "grammar", promptFa: "جای خالی را پر کنید: «شنیده‌ام او را از کار اخراج کرده‌اند.» (çıkarılmak + -mış)", sentence: "Onu işten çıkarıl___ diye duydum.", accepted: ["mış"], hintFa: "خبرِ شنیده‌شده — پسوند -mış.", explanationFa: "çıkarılmış diye duydum؛ خبر از دیگران است پس -miş می‌آید، حتی اگر واقعه در گذشته‌ی دور رخ داده." } },
      { kind: "exercise", exercise: { kind: "multiple_choice", id: "tr-b2-e044", skill: "grammar", promptFa: "این خبر را از مادر علی شنیده‌اید. کدام شکل درست است؟", question: "Ali İzmir'e ___.", options: ["taşınmış", "taşındı", "taşınıyor", "taşınacak"], answerIndex: 0, explanationFa: "خبرِ شنیده‌شده با -miş: taşınmış؛ taşındı فقط اگر خودتان دیده باشید درست است." } },
      { kind: "exercise", exercise: { kind: "matching", id: "tr-b2-e045", skill: "vocabulary", promptFa: "واژه‌های جهانِ شایعه را به معنای فارسی‌شان وصل کنید.", pairs: [ { a: "dedikodu", b: "غیبت؛ حرف‌پشت‌سر" }, { a: "söylenti", b: "شایعه" }, { a: "kaynak", b: "منبع خبر" }, { a: "iddia", b: "ادعا" } ], explanationFa: "چهار واژه‌ی کلیدی در نقلِ خبرهای نامطمئن؛ dedikodu شخصی‌تر و söylenti عمومی‌تر است." } },
    ],
  },
  {
    id: "tr-b2-m5-l0",
    level: "B2",
    module: "tr-b2-m5",
    title: { fa: "استدلال‌بافی ۱: bununla birlikte و her ne kadar", en: "Argumentation 1: bununla birlikte and her ne kadar" },
    objectivesFa: ["bununla birlikte و bu nedenle را در پیوندِ بندها به‌کار می‌برید", "الگوی her ne kadar + -se/-sa + da را جمله‌های خود می‌سازید", "با tartışma و واژه‌هایش، بحث‌های دوطرفه را می‌نویسید"],
    estMinutes: 15,
    vocabIds: ["tr-b2-w046", "tr-b2-w047", "tr-b2-w048"],
    elements: [
      {
        kind: "explain",
        titleFa: "پل بین دو طرف بحث",
        bodyFa: "استدلال به سه مهره نیاز دارد: پذیرشِ نکته‌ی مقابل (her ne kadar…), نقطه‌ی برجسته (bununla birlikte — با این حال) و نتیجه (bu nedenle — به همین دلیل). الگوی ثابت پذیرش: her ne kadar + فعلِ شرط + da: Her ne kadar pahalı olsa da kaliteli. این سه‌تایی، ستون فقرات پاراگراف‌های استدلالی نوشتار B2 است.",
        examples: [
          { text: "Fiyatlar arttı; bununla birlikte talep düşmedi.", fa: "قیمت‌ها بالا رفت؛ با این حال تقاضا کم نشد." },
          { text: "Her ne kadar pahalı olsa da herkes bu kulaklıkları alıyor.", fa: "هرچند گران است، همه این هدفون‌ها را می‌خرند." },
          { text: "Trafik çok yoğundu; bu nedenle yolda kaldık.", fa: "ترافیک خیلی سنگین بود؛ به همین دلیل در راه ماندیم." },
          { text: "Toplantıda uzun bir tartışma çıktı ama sonunda uzlaşma sağlandı.", fa: "در جلسه بحث طولانی درگرفت اما در نهایت توافق حاصل شد." },
        ],
        notesFa: ["bununla birlikte شکل نوشتاری ama است؛ در پاراگراف‌های رسمی ama را جابه‌جا کنید.", "هر نقطه با ویرگول یا نقطه‌ویرگول جدا می‌شود: …; bununla birlikte …"],
      },
      { kind: "exercise", exercise: { kind: "fill_blank", id: "tr-b2-e046", skill: "grammar", promptFa: "جای خالی را پر کنید: «قیمت‌ها بالا رفت؛ با این حال تقاضا کم نشد.»", sentence: "Fiyatlar arttı; ___ talep düşmedi.", accepted: ["bununla birlikte", "buna rağmen"], hintFa: "پذیرشِ نکته‌ی قبل + چرخش.", explanationFa: "bununla birlikte «با این حال» می‌گوید؛ buna rağmen هم همین کار را می‌کند ولی کمی غیررسمی‌تر." } },
      { kind: "exercise", exercise: { kind: "multiple_choice", id: "tr-b2-e047", skill: "grammar", promptFa: "کدام پیوند معنای «هرچند» را می‌دهد؟", question: "___ pahalı olsa da, herkes bu kulaklıkları alıyor.", options: ["Her ne kadar", "Bu nedenle", "Böylece", "Öte yandan"], answerIndex: 0, explanationFa: "her ne kadar + -se/-sa + da پذیرش و چرخش می‌سازد؛ بقیه پیوند نتیجه یا مقابله‌اند." } },
      { kind: "exercise", exercise: { kind: "translation", id: "tr-b2-e048", skill: "grammar", promptFa: "این جمله را به فارسی ترجمه کنید.", direction: "to_fa", source: "Her ne kadar işim zor olsa da severek yapıyorum.", accepted: ["هرچند کارم سخت است، با علاقه انجامش می‌دهم.", "هرچند کارم سخت است ولی با علاقه انجامش می‌دهم.", "اگرچه کارم سخت است، با علاقه انجامش می‌دهم."], explanationFa: "her ne kadar… olsa da = «هرچند…»؛ کل جمله با این الگو در زبان استدلالی مدام تکرار می‌شود." } },
    ],
  },
  {
    id: "tr-b2-m5-l1",
    level: "B2",
    module: "tr-b2-m5",
    title: { fa: "توالی رشد: -dikçe", en: "Progression: -dikçe" },
    objectivesFa: ["الگوی -dikçe را برای «هرچه بیشتر…» می‌سازید و واک‌هارمونی‌اش را کنترل می‌کنید", "تفاوت‌های سطحی را با kısmen و tam tersine بیان می‌کنید", "با ilerlemek و فعل‌های رشد، روند را به جمله می‌کشید"],
    estMinutes: 15,
    vocabIds: ["tr-b2-w049", "tr-b2-w050", "tr-b2-w051"],
    elements: [
      {
        kind: "explain",
        titleFa: "دو راهنمای توالی: -dikçe و -e karşın",
        bodyFa: "برای «هرچه بیشتر X، بیشتر Y» از -dIkçe استفاده کنید: çok çalıştıkça (هرچه بیشتر کار کنی)، yaşlandıkça (هرچه پیرتر شوی)، Türkiye'yi gezdikçe (هرچه بیشتر ترکیه را بگردی). پسوند به آخرین واکه‌ی بن گوش می‌دهد: çalıştıkça، gördükçe، okudukça، büyüdükçe، gezdikçe. برای «با وجودِ» به‌جای rağmen (B1) شکل نوشتاری -e karşın هم هست: tüm uyarılara karşın….",
        examples: [
          { text: "Çok çalıştıkça daha çok kazanırsın.", fa: "هرچه بیشتر کار کنی، بیشتر درمی‌آوری." },
          { text: "Yaşlandıkça hikâyeleri daha iyi anlıyorum.", fa: "هرچه پیرتر می‌شوم قصه‌ها را بهتر می‌فهمم." },
          { text: "Proje her hafta daha hızlı ilerliyor.", fa: "پروژه هر هفته سریع‌تر جلو می‌رود." },
          { text: "Sanıldığı gibi zor değil; tam tersine, çok akıcı.", fa: "طبق تصور سخت نیست؛ کاملاً برعکس، خیلی روان است." },
        ],
        notesFa: ["واک‌هارمونی: چون پسوند -dIkçe دوواکه‌ای است (ı/i) به آخرین واکه‌ی بن گوش می‌دهد: çalış + tıkça، gez + dikçe.", "karşın بعد از پسوند -e می‌آید: buna karşın، uyarılara karşın."],
      },
      { kind: "exercise", exercise: { kind: "fill_blank", id: "tr-b2-e049", skill: "grammar", promptFa: "جای خالی را پر کنید: «هرچه پیرتر می‌شوم قصه‌ها را بهتر می‌فهمم.»", sentence: "___ hikâyeleri daha iyi anlıyorum.", accepted: ["yaşlandıkça"], hintFa: "بنِ yaşla + پسوندِ توالی.", explanationFa: "yaşlan + dıkça → yaşlandıkça؛ -dikçe بعد از n مستقیم می‌نشیند." } },
      { kind: "exercise", exercise: { kind: "word_order", id: "tr-b2-e050", skill: "grammar", promptFa: "واژه‌ها را مرتب کنید تا معنای «هرچه بیشتر کار کنی، بیشتر درمی‌آوری» را بدهد.", taskFa: "هرچه بیشتر کار کنی، بیشتر درمی‌آوری", words: ["Çok", "çalıştıkça", "daha", "çok", "kazanırsın", "."], answer: "Çok çalıştıkça daha çok kazanırsın.", explanationFa: "بندِ توالی با -dikçe در آغاز و نتیجه در پایان: çalıştıkça … kazanırsın." } },
      { kind: "exercise", exercise: { kind: "multiple_choice", id: "tr-b2-e051", skill: "grammar", promptFa: "کدام شکل واک‌هارمونی درست دارد؟", question: "Türkiye'yi gez___ daha çok seviyorum.", options: ["gezdikçe", "gezdıkça", "gezdukça", "gezerek"], answerIndex: 0, explanationFa: "واکه‌ی بن e است پس پسوند i می‌گیرد: gezdikçe؛ gezerek «با گشتن» معنا می‌دهد نه توالی." } },
    ],
  },
  {
    id: "tr-b2-m5-l2",
    level: "B2",
    module: "tr-b2-m5",
    title: { fa: "پاراگراف استدلالی: اسکلت", en: "The argumentative paragraph: skeleton" },
    objectivesFa: ["ترتیب آغازگرهای استدلال را می‌چینید: öncelikle → sonra → sonuç olarak", "جمع‌بندی را با özetlemek gerekirse می‌بندید", "ادعا را با kanıtlamak و مدارک پشتیبانی می‌کنید"],
    estMinutes: 15,
    vocabIds: ["tr-b2-w052", "tr-b2-w053", "tr-b2-w054"],
    elements: [
      {
        kind: "explain",
        titleFa: "اسکلت چهارقسمتی",
        bodyFa: "یک پاراگراف استدلالی B2 چهار قسمت دارد: ۱) آغاز با öncelikle (اول از همه)؛ ۲) اضافه با ayrıca یا ardından؛ ۳) تضاد با bununla birlikte یا öte yandan؛ ۴) جمع‌بندی با özetlemek gerekirse یا sonuç olarak. ادعای اصلی با kanıtlamak و نمونه/آمار پشتیبانی می‌شود. همین اسکلت، در ماژول kompozisyon کل essay را می‌سازد.",
        examples: [
          { text: "Öncelikle gündemin maddelerini gözden geçirelim.", fa: "اول از همه ماده‌های دستور کار را مرور کنیم." },
          { text: "Bu tablo iddiayı kanıtlıyor; satışlar iki katına çıkmış.", fa: "این نمودار ادعا را اثبات می‌کند؛ فروش‌ها دو برابر شده‌اند." },
          { text: "Özetlemek gerekirse, proje gecikti ama bütçe korundu.", fa: "خلاصه اینکه، پروژه عقب افتاد ولی بودجه حفظ شد." },
          { text: "Yazar fikrini tek cümlede özetledi.", fa: "نویسنده فکرش را در یک جمله خلاصه کرد." },
        ],
        notesFa: ["آغازگر جمع‌بندی همیشه با ویرگول می‌آید: Özetlemek gerekirse, …", "از öncelikle فقط برای نخستین نقطه استفاده کنید؛ نقطه‌های بعدی ayrıca/sonra می‌خواهند."],
      },
      { kind: "exercise", exercise: { kind: "matching", id: "tr-b2-e052", skill: "vocabulary", promptFa: "پیونددهنده‌های استدلال را به معنای فارسی‌شان وصل کنید.", pairs: [ { a: "bununla birlikte", b: "با این حال" }, { a: "bu nedenle", b: "به همین دلیل" }, { a: "her ne kadar", b: "هرچند" }, { a: "özetlemek gerekirse", b: "خلاصه اینکه" } ], explanationFa: "چهار مهره‌ی اصلی پاراگراف استدلالی؛ این‌ها را در هر essay مدام می‌بینید." } },
      { kind: "exercise", exercise: { kind: "fill_blank", id: "tr-b2-e053", skill: "writing", promptFa: "جای خالی را با آغازگر جمع‌بندی پر کنید: «خلاصه اینکه، پروژه عقب افتاد ولی بودجه حفظ شد.»", sentence: "___, proje gecikti ama bütçe korundu.", accepted: ["özetlemek gerekirse", "sonuç olarak", "kısacası"], hintFa: "آغازگرِ بندِ نتیجه‌گیری.", explanationFa: "جمع‌بندی با özetlemek gerekirse / sonuç olarak / kısacası باز می‌شود و بقیه‌ی جمله نتیجه را می‌گوید." } },
      { kind: "exercise", exercise: { kind: "multiple_choice", id: "tr-b2-e054", skill: "writing", promptFa: "کدام آغازگر برای نخستین استدلال (نه نتیجه‌گیری) مناسب است؟", options: ["Öncelikle", "Sonuç olarak", "Öte yandan", "Özetlemek gerekirse"], answerIndex: 0, explanationFa: "öncelikle نقطه‌ی اول را می‌گشاید؛ سه گزینه‌ی دیگر برای میانه‌ی مقابله یا جمع‌بندی‌اند." } },
    ],
  },
  {
    id: "tr-b2-m6-l0",
    level: "B2",
    module: "tr-b2-m6",
    title: { fa: "خواندن خبر: manşet و anket", en: "Reading news: headlines and polls" },
    objectivesFa: ["آناتومی خبر را می‌شناسید: manşet، haber، anket و «son dakika»", "نقل‌قول خبری را با haberde denildi ki… می‌خوانید", "تیترهای مجهول را به جمله‌ی کامل برمی‌گردانید"],
    estMinutes: 15,
    vocabIds: ["tr-b2-w055", "tr-b2-w056", "tr-b2-w057"],
    elements: [
      {
        kind: "explain",
        titleFa: "اسکلت یک خبر",
        bodyFa: "خبر ترکیه سه طبقه دارد: manşet (تیتر یکِ صفحه اول یا خبر اول برنامه)، haber (خبر) و anket (نظرسنجی). تیترها مجهول‌محور و بی‌فاعل‌اند: «Ertelendi»، «Onaylandı»؛ برای بازسازی کامل، جمله‌ی خبر را بخوانید: نقلِ محتوای خبر با haberde denildi ki… می‌آید: Haberde denildi ki sonuçlar açıklandı.",
        examples: [
          { text: "Son dakika haberi bütün televizyonlarda.", fa: "خبر «لحظه‌آخر» در همه‌ی تلویزیون‌ها است." },
          { text: "Bugünün manşeti yine iklim değişikliği.", fa: "تیتر یک امروز باز هم تغییرات اقلیمی است." },
          { text: "Bir ankete göre gençlerin yarısı çevrimiçi haber okuyor.", fa: "طبق یک نظرسنجی، نیمی از جوان‌ها خبر را آنلاین می‌خوانند." },
          { text: "Haberde denildi ki toplantı ertelendi.", fa: "در خبر گفته شده که جلسه به تعویق افتاد." },
        ],
        notesFa: ["son dakika = لحظه‌آخر؛ با بنر قرمز در رسانه‌های ترکیه برای خبرهای فوری.", "anket بن: ankete göre (طبق نظرسنجی) — الگوی آمار باوری."],
      },
      { kind: "exercise", exercise: { kind: "matching", id: "tr-b2-e055", skill: "vocabulary", promptFa: "واژه‌های خبر را به معنای فارسی‌شان وصل کنید.", pairs: [ { a: "haber", b: "خبر" }, { a: "manşet", b: "تیتر یک؛ خبر اصلی" }, { a: "anket", b: "نظرسنجی" } ], explanationFa: "سه ستون واژگان رسانه؛ manşet معادل la une فرانسوی است — خبر اولِ روزنامه یا برنامه." } },
      { kind: "exercise", exercise: { kind: "fill_blank", id: "tr-b2-e056", skill: "reading", promptFa: "جای خالی را پر کنید: «طبق نتایج نظرسنجی، نیمی از رأی‌دهندگان تغییر می‌خواهند.»", sentence: "___ sonuçlarına göre seçmenlerin yarısı değişim istiyor.", accepted: ["anket"], hintFa: "واژه‌ی نظرسنجی.", explanationFa: "anket sonuçlarına göre = طبق نتایج نظرسنجی؛ مالکیت با -i می‌آید: anket + i." } },
      { kind: "exercise", exercise: { kind: "multiple_choice", id: "tr-b2-e057", skill: "reading", promptFa: "عبارت «Haberde denildi ki…» به چه معناست؟", options: ["در خبر گفته شده که…", "خبر تأیید نشده است", "خبر ساختگی است", "خبر تیتر یک شده است"], answerIndex: 0, explanationFa: "haberde denildi ki… = دروازه‌ی نقل‌قول خبری؛ بعدش محتوای خبر می‌آید." } },
    ],
  },
  {
    id: "tr-b2-m6-l1",
    level: "B2",
    module: "tr-b2-m6",
    title: { fa: "محیط زیست: بازسازی و انرژی", en: "Environment: recycling and energy" },
    objectivesFa: ["واژگان محیط‌زیستی کلیدی را در جملات مجهول به‌کار می‌برید", "مسئولیت‌ها را با sorumlu و katkı بیان می‌کنید", "شرط را با موضوع محیط‌زیست ترکیب می‌کنید"],
    estMinutes: 15,
    vocabIds: ["tr-b2-w058", "tr-b2-w059", "tr-b2-w060"],
    elements: [
      {
        kind: "explain",
        titleFa: "واژگان سبز",
        bodyFa: "سه واژه‌ی ستون بحث محیط‌زیست: iklim değişikliği (تغییرات اقلیمی)، geri dönüşüm (بازیافت) و yenilenebilir enerji (انرژی تجدیدپذیر). این موضوع با مجهول عجین است: Ormanlar her yıl yok ediliyor (جنگل‌ها هر سال نابود می‌شوند)؛ Cam şişeler kutuya atılmalı (بطری‌ها باید در سطل ریخته شوند). برای ترکیب با شرط: Herkes geri dönüşüm yapsa şehirler daha temiz olur.",
        examples: [
          { text: "İklim değişikliği tarımı da etkiliyor.", fa: "تغییرات اقلیمی کشاورزی را هم تحت تأثیر قرار می‌دهد." },
          { text: "Cam şişeler geri dönüşüm kutusuna atılmalı.", fa: "بطری‌های شیشه‌ای باید در سطل بازیافت ریخته شوند." },
          { text: "Yenilenebilir enerji yatırımı artıyor.", fa: "سرمایه‌گذاری در انرژی تجدیدپذیر در حال افزایش است." },
          { text: "Herkes geri dönüşüm yapsa şehirler daha temiz olur.", fa: "اگر همه بازیافت کنند شهرها تمیزتر می‌شود." },
        ],
        notesFa: ["atılmalı = باید ریخته شود؛ مجهول + ساختِ ضرورت -IImAlI: yapılmalı، atılmalı.", "iklim değişikliği یک ترکیب اسمی ثابت است؛ جمعش نمی‌گیرد."],
      },
      {
        kind: "culture",
        titleFa: "بازیافت در خیابان‌های ترکیه",
        bodyFa: "در شهرهای بزرگ ترکیه سطل‌های رنگی بازیافت (geri dönüşüm kutusu) کم‌کم عادی شده‌اند: آبی برای کاغذ، زرد برای پلاستیک، سبز برای شیشه؛ در برخی محله‌ها شهرداری‌ها سطل‌های هوشمند گذاشته‌اند و برای بطری‌های پلاستیکی حتی ماشین‌های بلیت‌ده می‌بینید که بلیت حمل‌ونقل می‌دهند. اما واقعیت این است که تفکیک هنوز در آغاز راه است؛ در عوض در هر خبری به انرژی تجدیدپذیر و نیروگاه‌های بادی و خورشیدی برمی‌خورید؛ برای مکالمه‌ی B2 این موضوع پرکاربردترین میدانِ نظر دادن است.",
      },
      { kind: "exercise", exercise: { kind: "translation", id: "tr-b2-e058", skill: "grammar", promptFa: "این جمله را به ترکی ترجمه کنید: «اگر همه بازیافت کنند شهرها تمیزتر می‌شود.»", direction: "from_fa", source: "اگر همه بازیافت کنند شهرها تمیزتر می‌شود.", accepted: ["Herkes geri dönüşüm yapsa şehirler daha temiz olur.", "Herkes geri dönüşüm yaparsa şehirler daha temiz olur."], explanationFa: "شرط با -se/-sa: yapsa؛ نتیجه با aorist: olur؛ herkes مفرد است ولی معنای جمع دارد." } },
      { kind: "exercise", exercise: { kind: "fill_blank", id: "tr-b2-e059", skill: "vocabulary", promptFa: "جای خالی را پر کنید: «پلاستیک، شیشه و کاغذ باید جدا جدا در سطل‌های بازیافت ریخته شوند.»", sentence: "Plastik, cam ve kâğıt ___ kutularına ayrı ayrı atılmalı.", accepted: ["geri dönüşüm"], hintFa: "سطلِ چه چیزی؟", explanationFa: "geri dönüşüm kutusu = سطل بازیافت؛ ترکیبِ ثابتِ محیط‌زیست ترکی." } },
      { kind: "exercise", exercise: { kind: "multiple_choice", id: "tr-b2-e060", skill: "vocabulary", promptFa: "«yenilenebilir enerji» کدام انرژی‌ها را شامل می‌شود؟", options: ["güneş ve rüzgâr gibi sürekli yenilenen enerji", "kömürden üretilen enerji", "nükleer santrallerin enerjisi", "komşu ülkelerden alınan enerji"], answerIndex: 0, explanationFa: "yenilenebilir = تجدیدپذیر؛ خورشید، باد و آب — در برابر فسیلی (fossil) و هسته‌ای (nükleer)." } },
    ],
  },
  {
    id: "tr-b2-m6-l2",
    level: "B2",
    module: "tr-b2-m6",
    title: { fa: "نظر دادن و مناظره", en: "Stating opinions and debating" },
    objectivesFa: ["مواضع را با bana göre، bence de و katılmıyorum می‌سازید", "تأثیر را با etkilemek و مشارکت را با katkıda bulunmak می‌نویسید", "خطای «bence göre» را می‌گیرید و اصلاح می‌کنید"],
    estMinutes: 15,
    vocabIds: ["tr-b2-w061", "tr-b2-w062", "tr-b2-w063"],
    elements: [
      {
        kind: "explain",
        titleFa: "ابزار مناظره",
        bodyFa: "برای نظر: bana göre / bence (به‌نظر من)، bence de (به‌نظر من هم)، katılmıyorum çünkü… (موافقم چون…) و tersine (برعکس). برای مسئولیت: X'ten sorumlu olmak؛ برای مشارکت: X'e katkıda bulunmak؛ برای تأثیر: X'i etkilemek — و قرینه‌اش etkilenmek (تأثیر خوردن): Tüketici fiyat artışından etkilenir.",
        examples: [
          { text: "Bana göre bu haber çok önemli.", fa: "به‌نظر من این خبر خیلی مهم است." },
          { text: "Katılmıyorum; çevre için hepimiz sorumluyuz.", fa: "موافق نیستم؛ برای محیط‌زیست همه‌ی ما مسئولیم." },
          { text: "Herkes bu projeye katkıda bulunabilir.", fa: "همه می‌توانند در این پروژه مشارکت کنند." },
          { text: "Fiyat artışı tüketiciyi doğrudan etkiler.", fa: "افزایش قیمت مستقیماً بر مصرف‌کننده تأثیر می‌گذارد." },
        ],
        notesFa: ["bence و bana göre هر دو درست‌اند ولی ترکیب‌شان bence göre غلط است.", "خطای رایج: etkilemek/etkilenmek را جابه‌جا کردن — فاعلِ فعال etkiler، فاعلِ منفعل etkilenir."],
      },
      { kind: "exercise", exercise: { kind: "fill_blank", id: "tr-b2-e061", skill: "grammar", promptFa: "جای خالی را پر کنید: «هر رفتار کوچک بر محیط‌زیست تأثیر می‌گذارد.»", sentence: "Her küçük davranış çevreyi ___.", accepted: ["etkiler", "etkilemektedir"], hintFa: "فاعلِ فعال — بنِ etkile.", explanationFa: "çevreyi (مفعول) پس فعلِ فعال می‌آید: etkiler؛ شکل رسمی‌تر etkilemektedir." } },
      { kind: "exercise", exercise: { kind: "multiple_choice", id: "tr-b2-e062", skill: "grammar", promptFa: "جمله‌ی کامل: «برای حفظ محیط‌زیست همه‌ی ما مسئولیم.»", question: "Çevreyi korumak için hepimiz ___.", options: ["sorumluyuz", "sorumlu değiliz", "sorumlu olmalılar", "sorumluluk"], answerIndex: 0, explanationFa: "sorumlu + -yuz (هستیم): sorumluyuz؛ فاعلِ ما شخص اول جمع است." } },
      { kind: "exercise", exercise: { kind: "error_detection", id: "tr-b2-e063", skill: "grammar", promptFa: "کدام تکه‌ی جمله غلط است؟", sentence: "Bence göre bu haber çok önemli.", options: ["Bence", "göre", "bu haber", "önemli"], answerIndex: 0, correction: "Bana", correctedSentence: "Bana göre bu haber çok önemli.", explanationFa: "bence خودش «به‌نظر من» است و göre نمی‌گیرد؛ یا Bence bu haber… یا Bana göre bu haber… — ترکیبِ هر دو غلط." } },
    ],
  },
  {
    id: "tr-b2-m7-l0",
    level: "B2",
    module: "tr-b2-m7",
    title: { fa: "درخواست کاری: ön yazı و pozisyon", en: "Job application: cover letter and position" },
    objectivesFa: ["بسته‌ی درخواست را می‌سازید: özgeçmiş + ön yazı + فرم", "برای پست مشخص با الگوی pozisyona başvurmak درخواست می‌دهید", "زبانه‌ی کارفرما (işveren) و شروطش را می‌خوانید"],
    estMinutes: 15,
    vocabIds: ["tr-b2-w064", "tr-b2-w065", "tr-b2-w066"],
    elements: [
      {
        kind: "explain",
        titleFa: "دو سند، دو نقش",
        bodyFa: "درخواست شغلی ترکی دو سند دارد: özgeçmiş (رزومه — B1 را یادتان است) و ön yazı (نامه‌ی پیشگفتار) که انگیزه و تناسب را می‌گوید. آگهی کار با pozisyon حرف می‌زند: ilgili pozisyon (پست مربوطه)، pozisyon açığı (پست خالی). کارفرما işveren است؛ درخواست با الگوی ثابت می‌آید: X pozisyonuna başvurmak istiyorum.",
        examples: [
          { text: "İlgili pozisyona bu e-postayla başvuruyorum.", fa: "با این ایمیل برای پست مربوطه درخواست می‌دهم." },
          { text: "Ön yazıda neden bu pozisyona uygun olduğumu anlattım.", fa: "در نامه‌ی پیشگفتار گفتم چرا برای این پست مناسبم." },
          { text: "İşveren, deneyimden çok istikrar arıyor.", fa: "کارفرما بیش از تجربه، ثبات می‌خواهد." },
          { text: "Başvurumla birlikte kısa bir ön yazı gönderdim.", fa: "با درخواست‌ام یک نامه‌ی پیشگفتار کوتاه فرستادم." },
        ],
        notesFa: ["pozisyon + -ına: پست پسوند جهت می‌گیرد (başvurmak همیشه -e می‌خواهد)؛ بودن در پست: pozisyonda.", "başvurmak همیشه -e می‌گیرد: işe/pozisyona başvurmak."],
      },
      { kind: "exercise", exercise: { kind: "fill_blank", id: "tr-b2-e064", skill: "vocabulary", promptFa: "جای خالی را پر کنید: «با درخواست‌ام یک نامه‌ی پیشگفتار کوتاه فرستادم.»", sentence: "Başvurumla birlikte kısa bir ___ gönderdim.", accepted: ["ön yazı"], hintFa: "سندِ کنار رزومه.", explanationFa: "ön yazı = نامه‌ی پیشگفتار؛ ön (پیش) + yazı (نوشته)." } },
      { kind: "exercise", exercise: { kind: "multiple_choice", id: "tr-b2-e065", skill: "vocabulary", promptFa: "در آگهی «İlgili pozisyona başvurmak için…» واژه‌ی pozisyon به چه معناست؟", options: ["موقعیت شغلی؛ پست", "موقعیت مکانی", "برخورد با مشتری", "وضعیت اقتصادی"], answerIndex: 0, explanationFa: "pozisyon در آگهی‌های کار همیشه «پست شغلی» است؛ آوای فرانسوی دارد (position)." } },
      { kind: "exercise", exercise: { kind: "word_order", id: "tr-b2-e066", skill: "writing", promptFa: "واژه‌ها را مرتب کنید تا معنای «با این ایمیل برای پست کارشناس بازاریابی درخواست می‌دهم» را بدهد.", taskFa: "با این ایمیل برای پست کارشناس بازاریابی درخواست می‌دهم", words: ["Bu", "e-postayla", "pazarlama", "uzmanı", "pozisyonuna", "başvuruyorum", "."], answer: "Bu e-postayla pazarlama uzmanı pozisyonuna başvuruyorum.", explanationFa: "الگوی درخواست: X pozisyonuna başvurmak؛ ابزار با -yla: e-postayla." } },
    ],
  },
  {
    id: "tr-b2-m7-l1",
    level: "B2",
    module: "tr-b2-m7",
    title: { fa: "مصاحبه‌ی پیشرفته: güçlü yön ve referans", en: "Advanced interview: strengths and references" },
    objectivesFa: ["به پرسش‌های ثابت مصاحبه پاسخ می‌سازید: güçlü yön، zayıf yön", "سابقه را با terfi و referans متقارن توصیف می‌کنید", "در مکالمه‌ی رسمی، از -mIş برای تجربه‌ها به‌درستی استفاده می‌کنید"],
    estMinutes: 15,
    vocabIds: ["tr-b2-w067", "tr-b2-w068", "tr-b2-w069"],
    elements: [
      {
        kind: "explain",
        titleFa: "پرسش‌های ثابت مصاحبه",
        bodyFa: "سه پرسش همیشه هست: «En büyük güçlü yönünüz nedir؟» (نقطه‌قوت اصلی‌تان؟)، «Zayıf yönünüz؟» (نقطه‌ضعف) و «Referanslarınız؟» (معرف‌ها). پاسخ با نمونه می‌آید: geçen yıl üç kişilik bir ekibi yönettim (پارسال تیم سه‌نفره‌ای را هدایت کردم). مسیر ارتقا با terfi گفته می‌شود: ekip liderliğine terfi etti.",
        examples: [
          { text: "En büyük güçlü yönüm, krizde sakin kalmaktır.", fa: "بزرگ‌ترین نقطه‌قوت من، آرام ماندن در بحران است." },
          { text: "İki yılda ekip liderliğine terfi etti.", fa: "در دو سال به رهبری تیم ارتقا یافت." },
          { text: "İki referansım başvuru formunda yer alıyor.", fa: "دو معرف من در فرم درخواست آمده‌اند." },
          { text: "Referanslarınızı başvuru formuna ekleyebilir misiniz?", fa: "می‌توانید معرف‌هایتان را به فرم درخواست اضافه کنید؟" },
        ],
        notesFa: ["güçlü yön — zayıf yön؛ همه از yön (بُعد) ساخته شده‌اند.", "terfi etmek (ارتقا یافتن) ≠ terfi ettirmek (ارتقا دادن) — ettirmek اشتغالی است."],
      },
      {
        kind: "dialogue",
        titleFa: "دور دوم مصاحبه",
        situationFa: "در مرحله‌ی دوم مصاحبه، سؤال‌ها به نقطه‌قوت‌ها و تجربه‌های واقعی می‌رسد.",
        lines: [
          { speaker: "Mülakatçı", text: "En büyük güçlü yönünüz nedir?", fa: "بزرگ‌ترین نقطه‌قوت شما چیست؟" },
          { speaker: "Ben", text: "Ekibi organize etmek; geçen yıl üç kişilik bir ekibi yönettim.", fa: "سازمان‌دهی تیم؛ پارسال تیم سه‌نفره‌ای را هدایت کردم." },
          { speaker: "Mülakatçı", text: "Bir zayıf yönünüz var mı?", fa: "نقطه‌ضعفی هم دارید؟" },
          { speaker: "Ben", text: "Bazen detaylara fazla takılıyorum; bununla birlikte listelerle kontrol altına aldım.", fa: "گاهی زیادی به جزئیات گیر می‌دهم؛ با این حال با فهرست‌ها کنترلش کردم." },
          { speaker: "Mülakatçı", text: "Referanslarınızı formunuza eklediniz mi?", fa: "معرف‌هایتان را به فرم‌تان اضافه کردید؟" },
          { speaker: "Ben", text: "Evet; eski yöneticim ve bir müşterim benim için referans oldu.", fa: "بله؛ مدیر قبلی و یکی از مشتری‌هایم برایم معرف شدند." },
        ],
      },
      { kind: "exercise", exercise: { kind: "matching", id: "tr-b2-e067", skill: "vocabulary", promptFa: "واژه‌های مصاحبه را به معنای فارسی‌شان وصل کنید.", pairs: [ { a: "güçlü yön", b: "نقطه‌قوت" }, { a: "zayıf yön", b: "نقطه‌ضعف" }, { a: "referans", b: "معرف؛ ارجاع" }, { a: "terfi", b: "ارتقا؛ ترقی" } ], explanationFa: "چهار واژه‌ی ثابت هر مصاحبه؛ این‌ها را در پیشگفتار و گفت‌وگو مدام می‌بینید." } },
      { kind: "exercise", exercise: { kind: "fill_blank", id: "tr-b2-e068", skill: "grammar", promptFa: "جای خالی را پر کنید: «در دو سال به رهبری تیم ارتقا یافتم.» (terfi etmek)", sentence: "İki yıl sonra ekip liderliğine terfi ___.", accepted: ["ettim"], hintFa: "terfi + etmek — گذشته‌ی من.", explanationFa: "terfi etmek فعلِ مرکب است: terfi + et + tim → terfi ettim." } },
      { kind: "exercise", exercise: { kind: "translation", id: "tr-b2-e069", skill: "reading", promptFa: "این جمله را به فارسی ترجمه کنید.", direction: "to_fa", source: "Referanslarınızı başvuru formuna ekleyebilir misiniz?", accepted: ["می‌توانید معرف‌هایتان را به فرم درخواست اضافه کنید؟", "می‌توانید ارجاع‌هایتان را به فرم درخواست اضافه کنید؟", "می‌توانید معرفی‌نامه‌هایتان را به فرم درخواست اضافه کنید؟"], explanationFa: "-ebilir misiniz؟ مؤدبانه‌ترین شکل پرسش اداری است؛ eklemek + -e: formuna eklemek." } },
    ],
  },
  {
    id: "tr-b2-m7-l2",
    level: "B2",
    module: "tr-b2-m7",
    title: { fa: "زبان جلسه: gündem و uzlaşma", en: "Meeting language: agenda and consensus" },
    objectivesFa: ["جلسه را با gündem maddesi مدیریت می‌کنید", "مسئولیت‌ها را با sorumluluk üstlenmek تقسیم می‌کنید", "نتیجه‌ی جلسه را با uzlaşma و karar گزارش می‌دهید"],
    estMinutes: 15,
    vocabIds: ["tr-b2-w070", "tr-b2-w071", "tr-b2-w072"],
    elements: [
      {
        kind: "explain",
        titleFa: "از دستور کار تا توافق",
        bodyFa: "جلسه با gündem باز می‌شود: gündem maddesi (ماده‌ی دستور کار)، gündem dışı (خارج از دستور). در جلسه هرکس sorumluluk üstlenir (مسئولیت برمی‌دارد) و در پایان uzlaşma (توافق) یا karar (تصمیم) گزارش می‌شود: uzun tartışmadan sonra uzlaşmaya vardık. غلط‌های رایج: gündemi maddeleri (غلط) → gündemin maddeleri (درست).",
        examples: [
          { text: "Toplantının gündemini sabah e-postayla gönderdim.", fa: "دستور کار جلسه را صبح با ایمیل فرستادم." },
          { text: "Toplantının ilk gündem maddesi geçen ayın raporu olacak.", fa: "ماده‌ی اول دستور کار جلسه، گزارش ماه گذشته خواهد بود." },
          { text: "Projede maliyet sorumluluğunu üstlendim.", fa: "در پروژه مسئولیت هزینه‌ها را بر عهده گرفتم." },
          { text: "Uzun tartışmadan sonra iki taraf uzlaşmaya vardı.", fa: "بعد از بحث طولانی دو طرف به توافق رسیدند." },
        ],
        notesFa: ["gündem مالکیت می‌گیرد: gündemin maddeleri (ماده‌های دستور کار).", "uzlaşmaya varmak / uzlaşma sağlamak — دو کالیب نتیجه‌ی جلسه."],
      },
      { kind: "exercise", exercise: { kind: "fill_blank", id: "tr-b2-e070", skill: "vocabulary", promptFa: "جای خالی را پر کنید: «ماده‌ی اول دستور کار جلسه، گزارش ماه گذشته خواهد بود.»", sentence: "Toplantının ilk ___ geçen ayın raporu olacak.", accepted: ["gündem maddesi"], hintFa: "ماده‌ی چه چیزی؟", explanationFa: "gündem maddesi = ماده‌ی دستور کار؛ ترکیبِ ثابتِ صورت‌جلسه‌ها." } },
      { kind: "exercise", exercise: { kind: "multiple_choice", id: "tr-b2-e071", skill: "vocabulary", promptFa: "«uzlaşma» دقیقاً چه معنایی دارد؟", options: ["iki tarafın biraz geri adım atarak anlaşması", "kavga ve tartışma", "tek taraflı karar", "toplantıyı ertelemek"], answerIndex: 0, explanationFa: "uzlaşma توافقِ دوطرفه است که هر دو کمی عقب می‌نشینند؛ از uzlaşmak (توافق کردن) می‌آید." } },
      { kind: "exercise", exercise: { kind: "error_detection", id: "tr-b2-e072", skill: "grammar", promptFa: "کدام تکه‌ی جمله غلط است؟", sentence: "Toplantıda gündemi maddelerini gözden geçirdik.", options: ["Toplantıda", "gündemi", "maddelerini", "geçirdik"], answerIndex: 1, correction: "gündemin", correctedSentence: "Toplantıda gündemin maddelerini gözden geçirdik.", explanationFa: "مالکیتِ زنجیره‌ای: gündem + in (مالکِ ماده‌ها) → gündemin؛ مالکیتِ اول با -i شروع نمی‌شود." } },
    ],
  },

    {
      id: "tr-b2-m8-l0",
      level: "B2",
      module: "tr-b2-m8",
      title: { fa: "درون یک کتاب: karakter و olay örgüsü", en: "Inside a book: character and plot" },
      objectivesFa: ["داستان را با olay örgüsü و karakter توصیف می‌کنید", "نام نویسنده و ژانر را با yazar و tür می‌گویید", "نظر اولیه درباره‌ی یک کتاب را با پسوند پسندی بیان می‌کنید"],
      estMinutes: 16,
      vocabIds: ["tr-b2-w073", "tr-b2-w074", "tr-b2-w075"],
      elements: [
        {
          kind: "explain",
          titleFa: "کتاب را با سه واژه معرفی کنید",
          bodyFa: "برای معرفی کتاب سه واژه کلیدی دارید: karakter (شخصیت)، olay örgüsü (طرح و زنجیره‌ی رویدادها) و yazar (نویسنده). الگوی پایه: Kitabın olay örgüsü çok sağlam = طرحِ کتاب خیلی محکم است. برای گفتن این‌که شخصیت‌ها باورپذیرند: Karakterler inandırıcı. ترکیب‌های پرکاربرد: ana karakter (شخصیت اصلی)، yan karakter (شخصیت فرعی).",
          examples: [
            { text: "Kitabın ana karakteri genç bir doktor.", fa: "شخصیت اصلی کتاب دکتر جوانی است." },
            { text: "Olay örgüsü yavaş ama etkileyici.", fa: "طرح داستان کُند اما تأثیرگذار است." },
            { text: "Yazar ikinci kitabında aynı karakteri sürdürüyor.", fa: "نویسنده در کتاب دومش همان شخصیت را ادامه می‌دهد." },
          ],
          notesFa: ["olay örgüsü یک عبارت مرکب است: olay (رویداد) + örgü (بافت؛ بافتِ رویدادها). هرگز «olay örgüsünü» را با دیگر صفت‌ها قاطی نکنید؛ صفت قبل از اسم می‌آید: güçlü olay örgüsü."],
        },
        {
          kind: "explain",
          titleFa: "نظر دادن با پسوند پسندی",
          bodyFa: "در سطح B2 نظرِ درباره‌ی کتاب را با فعل‌های احساس + پسوند پسندی (-diğim/-diğim için، -mesi) می‌سازید: Bu kitabı okumayı sevdim، Bu kitabı okumak bana keyif verdi. برای بیان علاقه: …-den hoşlandım (از … خوشم آمد)، …-i takdir ettim (قدرشناسی کردم).",
          examples: [
            { text: "Kitabın sonunu beğenmedim.", fa: "پایان کتاب را پسندیدم نکردم." },
            { text: "Yazarın üslubuna hayran kaldım.", fa: "به سبک نویسنده شگفت‌زده شدم." },
            { text: "Bu romanı okumak bana huzur verdi.", fa: "خواندن این رمان به من آرامش داد." },
          ],
        },
        {
          kind: "dialogue",
          titleFa: "پیشنهاد کتاب در کافه",
          situationFa: "دو دوست در کافه درباره‌ی کتابی که یکی خوانده گفت‌وگو می‌کنند؛ با واژه‌های نقد معرفی می‌کنید.",
          lines: [
            { speaker: "Deniz", text: "Son okuduğun kitap nasıl?", fa: "آخرین کتابی که خواندی چطور بود؟" },
            { speaker: "Siz", text: "Olay örgüsü çok sağlamdı ama karakterler biraz zayıftı.", fa: "طرحش خیلی محکم بود ولی شخصیت‌ها کمی ضعیف بودند." },
            { speaker: "Deniz", text: "Yazarın üslubunu sevdin mi?", fa: "سبک نویسنده را دوست داشتی؟" },
            { speaker: "Siz", text: "Hayran kaldım; cümleleri çok temiz.", fa: "شگفت‌زده شدم؛ جمله‌هایش خیلی تمیز است." },
            { speaker: "Deniz", text: "O zaman bana da ödünç ver!", fa: "پس به من هم قرض بده!" },
          ],
        },
        { kind: "tip", textFa: "در ترکی برای «رمان» roman و برای «داستان کوتاه» öykü به‌کار می‌رود؛ öykü و şiir تلفظ‌های مهمی دارند: ö = اوی گرد." },
        {
          kind: "exercise",
          exercise: { kind: "fill_blank", id: "tr-b2-e073", skill: "vocabulary", promptFa: "جای خالی را پر کنید.", sentence: "Kitabın ana ___ genç bir doktor.", accepted: ["karakteri"], hintFa: "شخصیت اصلی", explanationFa: "ana karakter = شخصیت اصلی؛ با ملکی -i به کتاب می‌چسبد: kitabın ana karakteri." },
        },
        {
          kind: "exercise",
          exercise: { kind: "matching", id: "tr-b2-e074", skill: "vocabulary", promptFa: "هر واژه‌ی ادبی را به معنی فارسی‌اش وصل کنید.", pairs: [{ a: "karakter", b: "شخصیت" }, { a: "olay örgüsü", b: "طرح و زنجیره‌ی رویدادها" }, { a: "yazar", b: "نویسنده" }], explanationFa: "سه ستون معرفی کتاب؛ ana/yan برای اصلی/فرعی می‌آید: ana karakter، yan karakter." },
        },
        {
          kind: "exercise",
          exercise: { kind: "word_order", id: "tr-b2-e075", skill: "vocabulary", promptFa: "کلمه‌ها را به ترتیب درست چینید.", taskFa: "یعنی: «طرحِ کتاب کُند اما تأثیرگذار بود.»", words: ["Kitabın", "olay", "örgüsü", "yavaştı", "ama", "etkileyici", "."], answer: "Kitabın olay örgüsü yavaştı ama etkileyici.", explanationFa: "صفت‌ها قبل از اسم می‌آیند: yavaş olay örgüsü؛ در جمله‌ی اسمی پسوند -dı برای گذشته می‌آید." },
        },
      ],
    },
    {
      id: "tr-b2-m8-l1",
      level: "B2",
      module: "tr-b2-m8",
      title: { fa: "از صفحه تا پرده: senaryo و uyarlama", en: "From page to screen: script and adaptation" },
      objectivesFa: ["فیلم را با senaryo و yönetmen نقد می‌کنید", "اقتباس را با uyarlama معرفی می‌کنید", "تفاوت کتاب و فیلم را با -e göre می‌گویید"],
      estMinutes: 16,
      vocabIds: ["tr-b2-w076", "tr-b2-w077", "tr-b2-w078"],
      elements: [
        {
          kind: "explain",
          titleFa: "واژگان نقد فیلم",
          bodyFa: "برای نقد فیلم: senaryo (سناریو)، yönetmen (کارگردان) و uyarlama (اقتباس). الگوها: Senaryo zayıftı (سناریو ضعیف بود)، Yönetmenin görsel dili güçlü (زبان تصویری کارگردان قوی است). برای اقتباس: Kitabın sinema uyarlaması = اقتباس سینمایی کتاب.",
          examples: [
            { text: "Filmin senaryosu kitaptan daha akıcı.", fa: "سناریوی فیلم روان‌تر از کتاب است." },
            { text: "Yönetmen son sahneyi çok iyi kurgulamış.", fa: "کارگردان صحنه‌ی آخر را خیلی خوب تدوین کرده." },
            { text: "Bu uyarlama orijinali gölgeliyor.", fa: "این اقتباس اصل را تحت‌الشعاع قرار می‌دهد." },
          ],
          notesFa: ["yönetmen از فعل yönetmek (مدیریت/کارگردانی کردن) می‌آید؛ «دستیار کارگردان» = yönetmen yardımcısı."],
        },
        {
          kind: "explain",
          titleFa: "مقایسه با -e göre",
          bodyFa: "برای مقایسه‌ی کتاب با فیلم از -e göre (نسبت به) استفاده کنید: Kitaba göre film daha kısa (فیلم نسبت به کتاب کوتاه‌تر است). برای برتری: film kitaptan daha etkileyici. برای شباهت: film kitabına sadık kalmış (فیلم به کتابش وفادار مانده).",
          examples: [
            { text: "Kitaba göre film daha sürükleyiciydi.", fa: "فیلم نسبت به کتاب سرگرم‌کننده‌تر بود." },
            { text: "Uyarlama kitabına bire bir sadık değil.", fa: "اقتباس به کتابش یک‌به‌یک وفادار نیست." },
          ],
        },
        {
          kind: "dialogue",
          titleFa: "بعد از سینما",
          situationFa: "دو دوست پس از دیدن اقتباس سینمایی یک رمان معروف، با واژگان نقد مقایسه می‌کنند.",
          lines: [
            { speaker: "Ece", text: "Uyarlama nasılmış?", fa: "اقتباس چطور بود؟" },
            { speaker: "Siz", text: "Senaryo güçlüydü ama kitaba göre bazı sahneler eksik.", fa: "سناریو قوی بود ولی نسبت به کتاب بعضی صحنه‌ها کم بود." },
            { speaker: "Ece", text: "Yönetmen yine de iyi iş çıkarmış.", fa: "کارگردان با این حال کار خوبی کرده." },
            { speaker: "Siz", text: "Evet, özellikle son sahne çok etkileyiciydi.", fa: "بله، مخصوصاً صحنه‌ی آخر خیلی تأثیرگذار بود." },
            { speaker: "Ece", text: "Kitabı da okumanı öneririm.", fa: "خواندن کتاب را هم پیشنهاد می‌کنم." },
          ],
        },
        {
          kind: "exercise",
          exercise: { kind: "multiple_choice", id: "tr-b2-e076", skill: "vocabulary", promptFa: "گزینه‌ی درست را انتخاب کنید.", question: "Filmi çeken kişiye ne denir?", options: ["yönetmen", "senaryo", "uyarlama", "karakter"], answerIndex: 0, explanationFa: "کارگردان = yönetmen؛ سناریو، اقتباس و شخصیت نیستند." },
        },
        {
          kind: "exercise",
          exercise: { kind: "fill_blank", id: "tr-b2-e077", skill: "vocabulary", promptFa: "جای خالی را پر کنید (وفاداری اقتباس).", sentence: "Uyarlama kitabına ___ kalmış.", accepted: ["sadık"], hintFa: "وفادار", explanationFa: "sadık kalmak = وفادار ماندن؛ با حالت داتیو می‌آید: kitabına sadık kalmış." },
        },
        {
          kind: "exercise",
          exercise: { kind: "translation", id: "tr-b2-e078", skill: "grammar", promptFa: "این جمله را به ترکی ترجمه کنید.", direction: "from_fa", source: "فیلم نسبت به کتاب کوتاه‌تر بود.", accepted: ["Film kitaba göre daha kısaydı.", "Film kitaba göre daha kısa sürdü."], explanationFa: "مقایسه با -e göre: kitaba göre = نسبت به کتاب؛ صفت مقایسه‌ای daha + صفت." },
        },
      ],
    },
    {
      id: "tr-b2-m8-l2",
      level: "B2",
      module: "tr-b2-m8",
      title: { fa: "ستایش و نقد: eleştiri yazmak", en: "Praise and critique: writing a review" },
      objectivesFa: ["با övgü و eleştiri متن نقد می‌نویسید", "با bayılmak و beğenmek شدت علاقه را نشان می‌دهید", "تکیه (vurgu) ترکی را می‌شناسید"],
      estMinutes: 16,
      vocabIds: ["tr-b2-w079", "tr-b2-w080", "tr-b2-w081"],
      elements: [
        {
          kind: "explain",
          titleFa: "از ستایش تا انتقاد",
          bodyFa: "در نقد دو فضا دارید: övgü (ستایش) و eleştiri (نقد). برای ستایش شدید: bayılmak (شیفته شدن) — Performanslarına bayıldım. برای نقد سازنده: …-i eksik buldum (… را ناقص یافتم)، …-de iyileştirme gerekiyor (در … بهبود لازم است). ترکیب پرکاربرد: eleştiri yazısı (نوشته‌ی نقد).",
          examples: [
            { text: "Kitap hakkındaki övgüler gazetelerde yayımlandı.", fa: "ستایش‌های درباره‌ی کتاب در روزنامه‌ها چاپ شد." },
            { text: "Eleştirisi adil ve yapıcıydı.", fa: "نقدش منصفانه و سازنده بود." },
            { text: "Sahne tasarımını eksik buldum.", fa: "طراحی صحنه را ناقص یافتم." },
          ],
        },
        {
          kind: "pronunciation",
          titleFa: "تکیه (vurgu) در ترکی",
          items: [
            { term: "karakter", ipa: "[ka.ɾak.ˈtɛɾ]", guidanceFa: "تکیه روی هجای آخر می‌افتد: ka-ra-KTِR؛ هجای پیش‌آخر سنگین‌تر شنیده می‌شود." },
            { term: "eleştiri", ipa: "[e.lɛʃ.ti.ˈɾi]", guidanceFa: "تکیه روی هجای آخر: e-leş-ti-RI؛ حرف ş صدای «ش» می‌دهد." },
            { term: "yönetmen", ipa: "[jœ.nɛt.ˈmɛn]", guidanceFa: "تکیه آخر: yö-net-MِN؛ ö گرد در هجای اول کوتاه تلفظ می‌شود." },
          ],
        },
        { kind: "tip", textFa: "در نقد حرفه‌ای ترکی ابتدا نکته‌ی مثبت می‌آید، بعد نکته‌ی ضعف: Övgüyle başlayıp eleştirilerle devam etmek = با ستایش شروع و با نقد ادامه دادن." },
        {
          kind: "exercise",
          exercise: { kind: "fill_blank", id: "tr-b2-e079", skill: "vocabulary", promptFa: "جای خالی را پر کنید (شیفته شدن).", sentence: "Konserdeki performanslarına ___.", accepted: ["bayıldım"], hintFa: "شیفته شدم", explanationFa: "bayılmak + داتیو: performanslarına bayıldım = از اجراها شیفته شدم؛ گذشته‌ی شخصی -dım." },
        },
        {
          kind: "exercise",
          exercise: { kind: "multiple_choice", id: "tr-b2-e080", skill: "vocabulary", promptFa: "گزینه‌ی درست را انتخاب کنید.", question: "Bir kitabın güçlü ve zayıf yönlerini yazan metne ne denir?", options: ["eleştiri", "övgü", "karakter", "senaryo"], answerIndex: 0, explanationFa: "نقد = eleştiri؛ ستایش فقط جنبه‌ی مثبت را می‌بیند." },
        },
        {
          kind: "exercise",
          exercise: { kind: "word_order", id: "tr-b2-e081", skill: "vocabulary", promptFa: "کلمه‌ها را به ترتیب درست چینید.", taskFa: "یعنی: «نقدش منصفانه و سازنده بود.»", words: ["Eleştirisi", "adil", "ve", "yapıcıydı", "."], answer: "Eleştirisi adil ve yapıcıydı.", explanationFa: "دو صفت با ve می‌آیند؛ پسوند گذشته‌ی اسمی -ydı روی آخرین صفت می‌چسبد." },
        },
      ],
    },
    {
      id: "tr-b2-m9-l0",
      level: "B2",
      module: "tr-b2-m9",
      title: { fa: "ساختار kompozisyon استدلالی", en: "Structure of an argumentative essay" },
      objectivesFa: ["کامپوزیسیون را با giriş/gövde/sonuç می‌چینید", "هر paragraf را با ایده‌ی واحد می‌نویسید", "لحن آکادمیک را با -dir و واژه‌های رسمی می‌سازید"],
      estMinutes: 17,
      vocabIds: ["tr-b2-w082", "tr-b2-w083", "tr-b2-w084"],
      elements: [
        {
          kind: "explain",
          titleFa: "سه‌گانه‌ی انشا",
          bodyFa: "انشای استدلالی سه بخش دارد: giriş (درآمد و طرح تز)، gövde (بدنه؛ هر paragraf یک ایده) و sonuç (نتیجه). واژه‌ی کلیدی: kompozisyon (انشا) و akademik (آکادمیک). برای لحن آکادمیک از ساختار -dir (است/هست قطعی) در نتیجه‌گیری استفاده کنید: Bu nedenle, teknoloji eğitimde önemli bir rol oynamaktadır.",
          examples: [
            { text: "Kompozisyonda tezini ilk paragrafta açıkladı.", fa: "در انشا تزش را در پاراگراف اول توضیح داد." },
            { text: "Her gövde paragrafı tek bir fikri destekler.", fa: "هر پاراگراف بدنه فقط یک ایده را پشتیبانی می‌کند." },
            { text: "Akademik yazıda kısa cümleler tercih edilir.", fa: "در نوشتار آکادمیک جمله‌های کوتاه ترجیح داده می‌شوند." },
          ],
          notesFa: ["پسوند -dir در نتیجه‌گیری، قطعیت می‌دهد؛ در گفتار روزمره کم می‌آید ولی در نوشتار رسمی امضای لحن است."],
        },
        {
          kind: "explain",
          titleFa: "پیوندده‌های پاراگراف",
          bodyFa: "برای پیوند پاراگراف‌ها: öncelikle (نخست)، ayrıca (همچنین)، son olarak (سرانجام). برای آوردن استدلال مقابل: buna karşılık (در مقابل)، öte yandan (از سوی دیگر). این پیوندده‌ها ستون نوشتار آکادمیک‌اند.",
          examples: [
            { text: "Öncelikle maliyeti ele alalım.", fa: "نخست هزینه را بررسی کنیم." },
            { text: "Ayrıca öğrenci motivasyonu artar.", fa: "همچنین انگیزه‌ی دانش‌آموز بالا می‌رود." },
            { text: "Öte yandan ekran süresi bir sorundur.", fa: "از سوی دیگر زمانِ صفحه‌نمایش یک مشکل است." },
          ],
        },
        {
          kind: "dialogue",
          titleFa: "بازخورد استاد",
          situationFa: "استاد به دانشجوی فارغ‌التحصیل درباره‌ی kompozisyon‌اش بازخورد می‌دهد.",
          lines: [
            { speaker: "Hoca", text: "Giriş paragrafın güçlü olmuş; tez net.", fa: "پاراگراف درآمدت قوی شده؛ تز روشن است." },
            { speaker: "Siz", text: "Teşekkürler; gövdeyi nasıl geliştirebilirim?", fa: "ممنون؛ بدنه را چطور تقویت کنم؟" },
            { speaker: "Hoca", text: "Her paragrafta tek fikir kalsın; ayrıca kaynak ekle.", fa: "در هر پاراگراف فقط یک ایده بماند؛ همچنین منبع اضافه کن." },
            { speaker: "Siz", text: "Sonuca -dir eklemem gerekiyor mu?", fa: "به نتیجه باید -dir اضافه کنم؟" },
            { speaker: "Hoca", text: "Evet, akademik sonuç için uygun.", fa: "بله، برای نتیجه‌ی آکادمیک مناسب است." },
          ],
        },
        {
          kind: "exercise",
          exercise: { kind: "matching", id: "tr-b2-e082", skill: "vocabulary", promptFa: "هر واژه‌ی انشا را به معنی فارسی‌اش وصل کنید.", pairs: [{ a: "kompozisyon", b: "انشا؛ مقاله‌ی استدلالی" }, { a: "paragraf", b: "پاراگراف" }, { a: "akademik", b: "آکادمیک؛ دانشگاهی" }], explanationFa: "سه واژه‌ی پایه‌ی نوشتار رسمی؛ giriş/gövde/sonuç سه بخش انشا را می‌سازند." },
        },
        {
          kind: "exercise",
          exercise: { kind: "fill_blank", id: "tr-b2-e083", skill: "vocabulary", promptFa: "جای خالی را پر کنید (واژه‌ی آکادمیک).", sentence: "___ yazıda kısa cümleler tercih edilir.", accepted: ["akademik"], hintFa: "آکادمیک", explanationFa: "akademik yazı = نوشتار آکادمیک؛ صفت‌ها در ترکی قبل از اسم می‌آیند و شکل نمی‌گیرند." },
        },
        {
          kind: "exercise",
          exercise: { kind: "translation", id: "tr-b2-e084", skill: "grammar", promptFa: "این جمله را به ترکی ترجمه کنید.", direction: "from_fa", source: "نخست هزینه را بررسی کنیم.", accepted: ["Öncelikle maliyeti ele alalım.", "Öncelikle maliyeti ele alın."], explanationFa: "öncelikle = نخست؛ ele almak = بررسی کردن (فعل مرکبی که مفعولش را حالت مفعولی می‌گیرد)." },
        },
      ],
    },
    {
      id: "tr-b2-m9-l1",
      level: "B2",
      module: "tr-b2-m9",
      title: { fa: "زبان ارائه: sunum ve slaytlar", en: "Presentation language: talk and slides" },
      objectivesFa: ["ارائه را با sunum شروع و جمع‌بندی می‌کنید", "اسلایدها را با kapsamak معرفی می‌کنید", "توجه dinleyici را با پرسش نگه می‌دارید"],
      estMinutes: 17,
      vocabIds: ["tr-b2-w085", "tr-b2-w086", "tr-b2-w087"],
      elements: [
        {
          kind: "explain",
          titleFa: "آغاز و ادامه‌ی ارائه",
          bodyFa: "ارائه با sunum نامیده می‌شود؛ اسلایدها slayt. عبارت‌های شروع: Bugün sizlere … hakkında bir sunum yapacağım (امروز درباره‌ی … ارائه‌ای خواهم داشت). معرفی محتوا: Bu sunum üç bölümden oluşuyor (این ارائه از سه بخش تشکیل شده). برای پوشش موضوع: …-i kapsamak (… را پوشاندن).",
          examples: [
            { text: "Bu sunum üç bölümden oluşuyor.", fa: "این ارائه از سه بخش تشکیل شده است." },
            { text: "Slaytlarda sadece ana fikirler var.", fa: "در اسلایدها فقط ایده‌های اصلی هست." },
            { text: "Dinleyicilerin sorularını sonda alacağım.", fa: "پرسش‌های شنونده‌ها را در پایان خواهم گرفت." },
          ],
        },
        {
          kind: "explain",
          titleFa: "توجه‌جلب و جمع‌بندی",
          bodyFa: "برای جلب توجه dinleyici از پرسش استفاده کنید: Siz olsanız ne yapardınız? (اگر جای من بودید چه می‌کردید؟). برای جمع‌بندی: Özetle (خلاصه اینکه)، ana fikir (ایده‌ی اصلی). پایان رسمی: Dikkatiniz için teşekkür ederim (برای توجهتان ممنونم).",
          examples: [
            { text: "Özetle, iki strateji birbirini tamamlıyor.", fa: "خلاصه اینکه دو راهبرد یکدیگر را کامل می‌کنند." },
            { text: "Ana fikri tekrarlayalım.", fa: "ایده‌ی اصلی را تکرار کنیم." },
            { text: "Dikkatiniz için teşekkür ederim.", fa: "برای توجهتان ممنونم." },
          ],
        },
        {
          kind: "dialogue",
          titleFa: "شبِ ارائه",
          situationFa: "پیش از ارائه‌ی دانشگاه، هم‌کلاسی شما را برای تمرین تکان می‌دهد.",
          lines: [
            { speaker: "Ayşe", text: "Sunum kaç slayt olacak?", fa: "ارائه چند اسلاید خواهد بود؟" },
            { speaker: "Siz", text: "On slayt; ilk bölümde tanım, ikincide örnek var.", fa: "ده اسلاید؛ در بخش اول تعریف، در دوم مثال هست." },
            { speaker: "Ayşe", text: "Dinleyiciye soru soracak mısın?", fa: "به شنونده پرسش می‌کنی؟" },
            { speaker: "Siz", text: "Evet, başta bir soru sorup dikkat çekeceğim.", fa: "بله، ابتدا پرسشی می‌پرسم و توجه را می‌کشم." },
            { speaker: "Ayşe", text: "Bol şans! Fikrimin en iyisi bu.", fa: "موفق باشی! بهترین ایده‌ی من همین است." },
          ],
        },
        {
          kind: "exercise",
          exercise: { kind: "fill_blank", id: "tr-b2-e085", skill: "vocabulary", promptFa: "جای خالی را پر کنید.", sentence: "Bu ___ üç bölümden oluşuyor.", accepted: ["sunum"], hintFa: "ارائه", explanationFa: "sunum از فعل sunmak (عرضه کردن) می‌آید؛ oluşmak + داتیو: üç bölümden oluşuyor." },
        },
        {
          kind: "exercise",
          exercise: { kind: "multiple_choice", id: "tr-b2-e086", skill: "vocabulary", promptFa: "گزینه‌ی درست را انتخاب کنید.", question: "Sunumda görsel sayfalara ne denir?", options: ["slayt", "dinleyici", "paragraf", "gündem"], answerIndex: 0, explanationFa: "صفحه‌های تصویری ارائه = slayt؛ شنونده dinleyici، پاراگراف paragraf و دستور کار gündem است." },
        },
        {
          kind: "exercise",
          exercise: { kind: "word_order", id: "tr-b2-e087", skill: "vocabulary", promptFa: "کلمه‌ها را به ترتیب درست چینید.", taskFa: "یعنی: «برای توجهتان ممنونم.»", words: ["Dikkatiniz", "için", "teşekkür", "ederim", "."], answer: "Dikkatiniz için teşekkür ederim.", explanationFa: "برای + اسم: için حرف اضافه بعد از اسم می‌آید؛ teşekkür etmek فعل مرکبی است." },
        },
      ],
    },
    {
      id: "tr-b2-m9-l2",
      level: "B2",
      module: "tr-b2-m9",
      title: { fa: "کاپستون: deneme استدلالی بنویسید", en: "Capstone: write an argumentative essay" },
      objectivesFa: ["متن استدلالی کامل با giriş/gövde/sonuç می‌نویسید", "استدلال مقابل را با öte yandan می‌آورید و پاسخ می‌دهید", "متن را پیش از تحویل ویرایش می‌کنید"],
      estMinutes: 18,
      vocabIds: ["tr-b2-w088", "tr-b2-w089", "tr-b2-w090"],
      elements: [
        {
          kind: "explain",
          titleFa: "پنج‌مرحله‌ای نوشتن",
          bodyFa: "نوشتار نهایی پنج مرحله دارد: fikir toplama (ایده‌جمعی)، taslak (پیش‌نویس)، yazma (نوشتن)، düzenleme (ویرایش) ve teslim (تحویل). برای موضوع انشا deneme می‌نویسید. ساختار: giriş + دو پاراگراف gövde + استدلال مقابل + sonuç.",
          examples: [
            { text: "Denememi önce taslak olarak yazdım.", fa: "جستارم را اول به‌صورت پیش‌نویس نوشتم." },
            { text: "Öte yandan, her öğrencinin koşulları farklıdır.", fa: "از سوی دیگر، شرایط هر دانش‌آموز متفاوت است." },
            { text: "Bu deneme iki değeri birleştiriyor: disiplin ve özgürlük.", fa: "این جستار دو ارزش را ترکیب می‌کند: نظم و آزادی." },
          ],
        },
        {
          kind: "explain",
          titleFa: "چک‌لیست ویرایش نهایی",
          bodyFa: "در ویرایش سه لایه را ببینید: (۱) uyum — فعل‌ها با فاعل هم‌خوان‌اند؟ (۲) bağlaçlar — پیوندده‌ها جایشان درست است؟ (۳) üslup — لحن رسمی حفظ شده؟ جمله‌های بلند را بشکنید؛ ترکی جمله‌های کوتاه‌تر را دوست دارد.",
          examples: [
            { text: "Cümleleri kısalttım ve bağlaçları düzelttim.", fa: "جمله‌ها را کوتاه کردم و پیوندده‌ها را اصلاح کردم." },
            { text: "Sonuçta -dir ekiyle net bir kanaat verdim.", fa: "در نتیجه با پسوند -dir نظر روشن دادم." },
          ],
        },
        {
          kind: "tip",
          textFa: "قانون دو-ساعت: دو ساعت پیش از تحویل متن را «نهایی» اعلام کنید؛ پس از آن فقط غلط‌های فاحش را اصلاح کنید نه بازنویسی."
        },
        {
          kind: "exercise",
          exercise: { kind: "fill_blank", id: "tr-b2-e088", skill: "vocabulary", promptFa: "جای خالی را پر کنید.", sentence: "___ önce taslak olarak yazdım.", accepted: ["Denememi"], hintFa: "جستارم را", explanationFa: "deneme + ملکی -m-i: denememi = جستارم را؛ مفعولِ مشخص با حالت مفعولی می‌آید." },
        },
        {
          kind: "exercise",
          exercise: { kind: "multiple_choice", id: "tr-b2-e089", skill: "vocabulary", promptFa: "گزینه‌ی درست را انتخاب کنید.", question: "«از سوی دیگر» anlamındaki bağlaç hangisi?", options: ["öte yandan", "öncelikle", "son olarak", "ayrıca"], answerIndex: 0, explanationFa: "öte yandan = از سوی دیگر (استدلال مقابل)؛ بقیه پیوندده‌های ادامه‌دهنده‌اند نه تقابلی." },
        },
        {
          kind: "exercise",
          exercise: { kind: "open_writing", id: "tr-b2-e090", skill: "writing", promptFa: "نوشتار نهایی B2 (سنجش با معیارها).", taskFa: "درباره‌ی این موضوع ۱۲۰ تا ۱۵۰ واژه ترکی بنویسید: «آیا دوره‌های آنلاین می‌توانند آموزش حضوری را جایگزین کنند؟» تز، دو دلیل، استدلال مقابل با öte yandan و نتیجه با -dir بیاورید.", sampleAnswer: "Son yıllarda online eğitim hızla yaygınlaştı ve birçok insan bu soruyu soruyor: online dersler yüz yüze eğitimin yerini alabilir mi? Bence online eğitim önemli bir tamamlayıcıdır, ama tek başına yeterli değildir. Öncelikle online dersler esnektir; öğrenci dersi istediği saatte tekrar izleyebilir. Ayrıca büyük şehirlerde yaşamayan öğrenciler için eşit fırsat yaratır. Öte yandan yüz yüze eğitimde anında etkileşim ve disiplin vardır; ekran başında bu kolay değildir. Ancak hibrit modeller bu sorunu büyük ölçüde çözebilir. Sonuç olarak, online eğitim güçlü bir tamamlayıcıdır, ama yüz yüze eğitimin yerini tamamen alamaz.", criteriaFa: ["giriş با تز روشن و sonuç با -dir", "دو دلیل با پیوند (Öncelikle, Ayrıca) و مثال یا جزئیات", "استدلال مقابل با Öte yandan و پاسخ به آن", "هم‌خوانی فعل‌ها و لحن رسمی؛ طول ۱۲۰ تا ۱۵۰ واژه"], explanationFa: "انشای استدلالی با چهار قطعه نوشته می‌شود: giriş، دلایل، استدلال مقابل ve sonuç؛ پسوند -dir امضای لحن آکادمیک است." },
        },
      ],
    },
  ];

export const b2Dialogues: StructuredDialogue[] = [
  {
    id: "tr-b2-dlg-08",
    level: "B2",
    titleFa: "مصاحبه‌ی کاری پیشرفته",
    situationFa: "در مصاحبه‌ی شغلی یک شرکت فناوری هستید؛ نقاط قوت و تجربه‌هایتان را ساختارمند معرفی می‌کنید.",
    lines: [
      { speaker: "Görüşmeci", text: "Deneyiminizden biraz bahseder misiniz?", fa: "کمی از تجربه‌هایتان می‌گویید؟" },
      { speaker: "Siz", text: "Üç yıldır pazarlama alanında çalışıyorum; ağırlıklı dijital kampanyalar.", fa: "سه سال در بازاریابی کار می‌کنم؛ عمدتاً کمپین‌های دیجیتال." },
      { speaker: "Görüşmeci", text: "En büyük başarınız neydi?", fa: "بزرگ‌ترین دستاوردتان چه بود؟" },
      { speaker: "Siz", text: "Geçen yıl bir kampanyaya öncülük ettim; indirmeler iki ayda ikiye katlandı.", fa: "سال پیش رهبری یک کمپین را بر عهده داشتم؛ دانلودها در دو ماه دو برابر شد." },
      { speaker: "Görüşmeci", text: "Beş yıl sonra kendinizi nerede görüyorsunuz?", fa: "پنج سال دیگر خودتان را کجا می‌بینید؟" },
      { speaker: "Siz", text: "Küçük bir ekibe öncülük eden biri olarak daha stratejik sorumluluklar almak istiyorum.", fa: "دوست دارم به‌عنوان رهبر یک تیم کوچک مسئولیت‌های راهبردی‌تری بگیرم." },
    ],
    exerciseIds: ["tr-b2-e066", "tr-b2-e067", "tr-b2-e070"],
  },
  {
    id: "tr-b2-dlg-09",
    level: "B2",
    titleFa: "گفت‌وگو درباره‌ی خبر محیط‌زیستی",
    situationFa: "دو همکار هنگام قهوه درباره‌ی یک خبر محیط‌زیستی نظر می‌دهند؛ استدلال می‌سازید و پیامدها را می‌سنجید.",
    lines: [
      { speaker: "Zeynep", text: "Manşetleri gördün mü? Şehir büyük bir geri dönüşüm kampanyası başlatmış.", fa: "تیترها را دیدی؟ شهر یک کمپین بزرگ بازیافت راه انداخته." },
      { speaker: "Siz", text: "Evet, haber yer yer eksik ama hedef net: evsel atığı yarıya indirmek.", fa: "بله، خبر گاهی ناقص است ولی هدف روشن: نصف‌کردن پسماند خانگی." },
      { speaker: "Zeynep", text: "Sence gerçek bir etki yapar mı?", fa: "به نظرت تأثیر واقعی خواهد کرد؟" },
      { speaker: "Siz", text: "Kampanya sürdürülürse alışkanlıkları değiştirebilir; tek seferlik etkinlikler bunu nadiren yapar.", fa: "اگر کمپین ادامه‌دار باشد می‌تواند عادت‌ها را تغییر دهد؛ برنامه‌های یک‌باره به‌ندرت چنین می‌کنند." },
      { speaker: "Zeynep", text: "Haklısın; kalıcı değişim herkesin katkısını istiyor.", fa: "حق با توست؛ تغییر پایدار مشارکت همه را می‌خواهد." },
    ],
    exerciseIds: ["tr-b2-e055", "tr-b2-e058", "tr-b2-e060"],
  },
];

export const b2Culture: CultureNote[] = [
  {
    id: "tr-b2-cul-06",
    level: "B2",
    titleFa: "فرهنگ نامه‌رسمی و لحن در محیط کار ترکی",
    bodyFa: "در نامه‌های رسمی ترکی، آغاز استاندارد Sayın + نام است (Sayın Yılmaz = آقای/خانم یلماز)؛ اگر نام را نمی‌دانید Sayın İlgili (به مقام محترم مربوطه) می‌نویسند. پایان رسمی: Saygılarımla (با احترام) یا rica ederim işimize yarar umarım سبک‌تر است. نکته‌ی مهم برای فارسی‌زبانان: در ترکی، مؤدبانه‌ی غیرمستقیم با فعل‌های خواست به شکل شرطی می‌آید — rica etsem (اگر خواهش کنم؟) یا yapabilir misiniz? (می‌توانید انجام دهید؟) و نه امر مستقیم. در ایمیل‌های کاری از mümkünse (اگر ممکن است)، gerekiyorsa (اگر لازم است) و en kısa zamanda (در کوتاه‌ترین زمان) زیاد استفاده می‌شود و به این عبارت‌ها «نرم‌کننده‌های لحن» می‌گویند.",
    topic: "etiquette",
  },
  {
    id: "tr-b2-cul-07",
    level: "B2",
    titleFa: "رسانه‌ها و واژگان خبری در ترکیه",
    bodyFa: "رسانه‌های ترکی دو سبک روشن دارند: خبرگزاری‌های رسمی مثل AA و TRT Haber لحن بی‌طرف با جمله‌های مجهول می‌نویسند (karar alındı = تصمیم گرفته شد — بدون ذکر فاعل!)، در حالی که ستون‌های نظر روزنامه‌ها لحن شخصی با ساختار -mİş (صامت روایت شنیده‌شده) دارند؛ برای خواننده‌ی B2 این تفاوت اثبات‌پذیری مهم است: -dı خبر قطعی می‌دهد و -miş «روایت از روایت». تیترهای ترکی فعل‌ها را کم می‌آورند و از اسم‌سازی پسوندی بهره می‌گیرند: Kurultay bugün başlıyor (کنگره امروز آغاز می‌شود) — سرعت گفتار خبر رادیویی TRT برای تمرین شنیدار منظم و عالی است. در بحث‌های اجتماعی، عبارت‌هایی مثل kaynağa göre (بنا بر منبع) ve açıklama yapıldı (توضیح داده شد) مرز خبر و تحلیل را نشان می‌دهند.",
    topic: "media",
  },
];

export const b2LevelExam: LevelExam = {
  level: "B2",
  passPercent: 70,
  sections: [
    {
      skill: "vocabulary",
      exercises: [
        { kind: "multiple_choice", id: "tr-b2-t-v01", skill: "vocabulary", promptFa: "گزینه‌ی درست را انتخاب کنید.", question: "Bir şirketin yeni çalışan aramasına ne denir?", options: ["işe alım", "gündem", "slayt", "övgü"], answerIndex: 0, explanationFa: "استخدام = işe alım؛ gündem دستور کار، slayt اسلاید و övgü ستایش است." },
        { kind: "multiple_choice", id: "tr-b2-t-v02", skill: "vocabulary", promptFa: "گزینه‌ی درست را انتخاب کنید.", question: "Güneş ve rüzgâr enerjisi ___ kaynaklardır.", options: ["yenilenebilir", "yanıcı", "kırıcı", "resmi"], answerIndex: 0, explanationFa: "منبع انرژیِ تجدیدپذیر = yenilenebilir؛ بقیه معنای مناسب ندارند." },
        { kind: "fill_blank", id: "tr-b2-t-v03", skill: "vocabulary", promptFa: "جای خالی را پر کنید.", sentence: "Raporu teslim etme ___ cuma öğlen.", accepted: ["son tarihi"], hintFa: "آخرین مهلت", explanationFa: "son tarih = آخرین مهلت؛ با ملکی می‌آید: teslim etme son tarihi." },
        { kind: "matching", id: "tr-b2-t-v04", skill: "vocabulary", promptFa: "هر واژه‌ی خبری را به معنی فارسی‌اش وصل کنید.", pairs: [{ a: "manşet", b: "تیتر خبر" }, { a: "haber", b: "خبر" }, { a: "anket", b: "نظرسنجی" }], explanationFa: "سه واژه‌ی پایه‌ی اتاق خبر؛ manşet بسته‌ی بالای صفحه‌ی روزنامه است." },
        { kind: "fill_blank", id: "tr-b2-t-v05", skill: "vocabulary", promptFa: "جای خالی را پر کنید (حدس درباره‌ی گذشته).", sentence: "Treni kaçırmış ___ — çok geç çıktı.", accepted: ["olmalı"], hintFa: "باید قطع شده باشد", explanationFa: "-mış olmalı = استنتاج قطعی درباره‌ی گذشته: treni kaçırmış olmalı." },
        { kind: "multiple_choice", id: "tr-b2-t-v06", skill: "vocabulary", promptFa: "گزینه‌ی درست را انتخاب کنید.", question: "Kızgın gözlerinden ağladığını ___ edebiliriz.", options: ["çıkarım", "tarayabilirim", "erteleyebilirim", "işe alabilirim"], answerIndex: 0, explanationFa: "استنباط با çıkarım yapmak: از سرنخ به نتیجه رسیدن." },
      ],
    },
    {
      skill: "grammar",
      exercises: [
        { kind: "multiple_choice", id: "tr-b2-t-g01", skill: "grammar", promptFa: "گزینه‌ی درست را انتخاب کنید.", question: "Köprü 1932'de ___ ve her yıl milyonlarca sürücü ___ kullanıyor.", options: ["inşa edildi / tarafından", "inşa edilmiş / tarafından", "inşa etti / ile", "inşa edilmiş / ile"], answerIndex: 0, explanationFa: "مجهول گذشته: inşa edildi؛ عامل با tarafından می‌آید: tarafından kullanıyor." },
        { kind: "fill_blank", id: "tr-b2-t-g02", skill: "grammar", promptFa: "جای خالی را پر کنید (گفتار نقل‌شده).", sentence: "Raporu önceki gün bitirdiğini ___.", accepted: ["söyledi"], hintFa: "گفت", explanationFa: "گفتار نقل‌شده: -dığını + söyledi؛ پسوند -dİk + ملکی‌ها الگوی نقل مضمون است." },
        { kind: "multiple_choice", id: "tr-b2-t-g03", skill: "grammar", promptFa: "گزینه‌ی درست را انتخاب کنید.", question: "Toplantıdan haberim ___ gelirdim.", options: ["olsaydı", "olsa", "oluyorsa", "olacaktı"], answerIndex: 0, explanationFa: "شرط گذشته: haberim olsaydı gelirdim — olsaydı + -ardı جفت استاندارد حسرت است." },
        { kind: "fill_blank", id: "tr-b2-t-g04", skill: "grammar", promptFa: "جای خالی را پر کنید (حس شرمندگی).", sentence: "Daha önce özür dilememiş ___.", accepted: ["olmalıydım"], hintFa: "باید کرده بودم", explanationFa: "-mış olmalıydı = باید کرده می‌باشدم؛ حسرتِ کاری که انجام نشد." },
        { kind: "word_order", id: "tr-b2-t-g05", skill: "grammar", promptFa: "کلمه‌ها را به ترتیب درست چینید.", taskFa: "یعنی: «پرواز به‌دلیل مه غلیظ لغو شد.»", words: ["Uçuş", "yoğun", "sis", "nedeniyle", "iptal", "edildi", "."], answer: "Uçuş yoğun sis nedeniyle iptal edildi.", explanationFa: "nedeniyle (به‌دلیل) + اسم؛ مجهول با iptal edildi می‌آید." },
        { kind: "error_detection", id: "tr-b2-t-g06", skill: "grammar", promptFa: "بخش نادرست جمله را پیدا کنید.", sentence: "Ben üç yıl pazarlama deneyimleri var.", options: ["Ben", "üç yıl", "pazarlama deneyimleri", "var"], answerIndex: 2, correction: "deneyimim", correctedSentence: "Ben üç yıl pazarlama deneyimim var.", explanationFa: "deneyim با ملکی -im می‌آید: deneyimim var = سابقه‌ام هست؛ جمع در این ساختار غلط است." },
      ],
    },
    {
      skill: "reading",
      exercises: [
        { kind: "multiple_choice", id: "tr-b2-t-r01", skill: "reading", promptFa: "متن را بخوانید و پاسخ دهید. «Nelson şehri, üç yıl içinde evsel atığı yarıya indirmek için büyük bir kampanya başlattı. Sakinlere ücretsiz kompost kovaları verilecek ve geri dönüşüm toplama işi iki haftada bir yerine her hafta yapılacak. Yetkililer bu planın 2019 sel felaketinden bu yana şehrin en iddialı çevre projesi olduğunu söylüyor; selde geri dönüşüm merkezleri tahrip olmuştu. Bir sözcü, çocukların ebeveynlerine hangi atığın hangi kova olduğunu öğretebilmesi için okullarda atölyeler düzenleneceğini ekledi. — Kampanyanın ana hedefi nedir?", options: ["Üç yılda evsel atığı yarıya indirmek", "Geri dönüşüm merkezlerini yeniden inşa etmek", "Okulları yeni binalara taşımak", "Nehri temizlemek"], answerIndex: 0, explanationFa: "هدف اصلی در جمله‌ی اول است: üç yıl içinde evsel atığı yarıya indirmek." },
        { kind: "multiple_choice", id: "tr-b2-t-r02", skill: "reading", promptFa: "همان متن: «Nelson şehri, üç yıl içinde evsel atığı yarıya indirmek için büyük bir kampanya başlattı. Sakinlere ücretsiz kompost kovaları verilecek ve geri dönüşüm toplama işi iki haftada bir yerine her hafta yapılacak. Yetkililer bu planın 2019 sel felaketinden bu yana şehrin en iddialı çevre projesi olduğunu söylüyor; selde geri dönüşüm merkezleri tahrip olmuştu. Bir sözcü, çocukların ebeveynlerine hangi atığın hangi kova olduğunu öğretebilmesi için okullarda atölyeler düzenleneceğini ekledi. — Okullarda atölyeler neden düzenlenecek?", options: ["Çocuklar ebeveynlerine ayrımı öğretsin diye", "Çünkü öğretmenler ek eğitim gerektiriyor", "Selden sonra okulları yeniden kurmak için", "Kovaları okulda toplamak için"], answerIndex: 0, explanationFa: "جمله‌ی آخر: çocukها به پدرمادرها بگویند چه پسماندی در کدام سطل قرار می‌گیرد" },
        { kind: "multiple_choice", id: "tr-b2-t-r03", skill: "reading", promptFa: "متن را بخوانید و پاسخ دهید. «Maya seyahat acentesindeki işini kaybettiğinde haftalarca özgeçmişini yeniden yazdı ve iş ilanlarına başvurdu. Küçük bir yazılım şirketi onu görüşmeye çağırmadan önce iki kez reddedildi. Bilişim geçmişi yoktu ama aylarca kendine basit web siteleri yapmayı öğretmişti. Yönetmen sonradan itiraf etti: paneli ikna eden özgeçmişi değil, kendi kendine öğrendiği portfolyosuydu. Bir yıl içinde terfi etti ve şimdi şirketin müşteri-eğitim ekibine öncülük ediyor. — Paneli ne ikna etti?", options: ["Kendi kendine öğrendiği portfolyo", "Özgeçmişindeki unvanlar", "Bilişim diploması", "Referansları"], answerIndex: 0, explanationFa: "paneli ikna eden özgeçmişi değil, portfolyosuydu — ساختار «نه X، بلکه Y» تأکید است." },
        { kind: "multiple_choice", id: "tr-b2-t-r04", skill: "reading", promptFa: "همان متن درباره‌ی Maya: «Maya seyahat acentesindeki işini kaybettiğinde haftalarca özgeçmişini yeniden yazdı ve iş ilanlarına başvurdu. Küçük bir yazılım şirketi onu görüşmeye çağırmadan önce iki kez reddedildi. Bilişim geçmişi yoktu ama aylarca kendine basit web siteleri yapmayı öğretmişti. Yönetmen sonradan itiraf etti: paneli ikna eden özgeçmişi değil, kendi kendine öğrendiği portfolyosuydu. Bir yıl içinde terfi etti ve şimdi şirketin müşteri-eğitim ekibine öncülük ediyor. — İşe alınmasından bir yıl sonra ne oldu?", options: ["Terfi etti ve eğitim ekibine öncülük ediyor", "Seyahat acentesine geri döndü", "Bir kez daha reddedildi", "Üniversitede ders vermeye başladı"], answerIndex: 0, explanationFa: "جمله‌ی آخر: Bir yıl içinde terfi etti ve şimdi … ekibine öncülük ediyor." },
      ],
    },
    {
      skill: "writing",
      exercises: [
        { kind: "fill_blank", id: "tr-b2-t-w01", skill: "writing", promptFa: "پاراگراف استدلالی را کامل کنید.", sentence: "___, ev ödevi öğrencilerin sınıfta öğrendiklerini pekiştirir.", accepted: ["Bence", "Bana göre", "Kanaatimce"], hintFa: "به نظر من", explanationFa: "در انشای استدلالی، عبارت‌های نظردهنده در آغاز تز می‌آیند: Bence / Bana göre / Kanaatimce." },
        { kind: "open_writing", id: "tr-b2-t-w02", skill: "writing", promptFa: "یک ön yazı (cover letter) کوتاه (۶ تا ۸ جمله) ترکی برای موقعیت شغلی «کارشناس بازاریابی دیجیتال» بنویسید: اشاره به آگهی، دو سه جمله درباره‌ی تجربه و دستاورد، یک جمله درباره‌ی انگیزه، و درخواست مصاحبه با لحن مؤدبانه‌ی غیرمستقیم.", taskFa: "نامه‌ی پیشگفتار درخواست برای موقعیت بازاریابی دیجیتال بنویسید.", sampleAnswer: "Sayın İlgili,\nKariyer sayfalarınızda yayımlanan Dijital Pazarlama Uzmanı pozisyonuna başvurmak istiyorum. Üç yıldır dijital kampanyalarda çalışıyorum; bu sürede sosyal medya bütçelerini yönettim ve bülten kayıtlarını yüzde kırk artırdım. Şu an küçük bir ekibe öncülük ediyorum ve A/B testleri ile analiz araçlarında deneyimim var. Sürdürülebilir ürünlere verdiğiniz önemi uzun zamandır takdir ediyorum; bu değerlere sahip bir markaya katkı sunmak isterim. Mümkünse gelecek hafta bir görüşme yapabilir miyiz? Ek bilgileri memnuniyetle paylaşırım.\nSaygılarımla,\nSara Ahmadi", criteriaFa: ["ساختار کامل: Sayın İlgili + بدنه + Saygılarımla", "اشاره به آگهی + تجربه با عدد یا دستاورد مشخص", "درخواست مصاحبه با لحن مؤدبانه‌ی غیرمستقیم (Mümkünse … yapabilir miyiz?)", "هم‌خوانی فعل‌ها و بدون عبارت‌های خودمانی"], explanationFa: "ön yazی مؤثر: اشاره به آگهی، دستاورد کمّی، انگیزه‌ی متصل به شرکت و درخواست نرمِ مصاحبه." },
      ],
    },
  ],
};
