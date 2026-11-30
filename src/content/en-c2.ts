// English content — C2 path (mastery). Follows the en-c1.ts contract; wired via spreads by the parent.
import type { CultureNote, LevelExam, Lesson, Module, StructuredDialogue, VocabEntry } from "@/lib/content/types";

export const c2Vocab: VocabEntry[] = [
  // m0-l0 — verbs of looking: glimpse / peek / peer / scrutinize
  { id: "en-c2-w001", term: "glimpse", meaningFa: "نگاهِ گذرا؛ دیدنِ لحظه‌ای", pronunciation: "[ɡlɪmps] گلی‌مپس", pos: "n/v", level: "C2", topic: "nuance", example: { text: "I caught a glimpse of the minister as she hurried through the lobby.", fa: "وقتی وزیر با عجله از لابی می‌گذشت، نگاهِ گذرایی به او انداختم." }, noteFa: "glimpse نگاهِ کوتاه و غالباً تصادفی است؛ قالبِ قفل‌شده: catch/get a glimpse of. برخلاف stare که عمدی و طولانی است، glimpse را می‌شود «از گوشه‌ی چشم» هم گرفت." },
  { id: "en-c2-w002", term: "peek", meaningFa: "سرک کشیدن؛ نگاهِ کنجکاوانه‌ی کوتاه", pronunciation: "[piːk] پیک", pos: "v/n", level: "C2", topic: "nuance", example: { text: "The children peeked through the crack in the door.", fa: "بچه‌ها از درزِ در سرک می‌کشیدند." }, noteFa: "peek خودمانی و کنجکاوانه است و اغلب به دیدنِ چیزی اشاره دارد که نباید دیده شود: peek at something. با peak (اوج) هم‌آوا است؛ در نوشتار اشتباه نگیرید." },
  { id: "en-c2-w003", term: "peer", meaningFa: "زیرِمژه نگاه کردن؛ کوشیدن برای دیدن در تاریکی یا دشواری", pronunciation: "[pɪər] پیر", pos: "v", level: "C2", topic: "nuance", example: { text: "She peered at the tiny signature through her reading glasses.", fa: "امضای ریز را با عینکِ مطالعه زیرِمژه نگاه کرد." }, noteFa: "فعلِ peer یعنی دیدن با دشواری: peer at/into/through. اسمِ هم‌شکلِ peer به‌معنای «هم‌تراز» ربطی معنایی ندارد؛ در تحلیلِ متن، بافت دو معنی را جدا می‌کند." },
  { id: "en-c2-w004", term: "scrutinize", meaningFa: "موشکافانه بررسی کردن", pronunciation: "[ˈskruːtənaɪz] اسکروتینایز", pos: "v", level: "C2", topic: "nuance", example: { text: "Auditors scrutinized every expense claim for the fiscal year.", fa: "حسابرسان هر ادعای هزینه‌ی سال مالی را موشکافانه بررسی کردند." }, noteFa: "قوی‌تر از examine؛ نگاهِ شکاکانه و جزء‌به‌جزء. اسمِ آن scrutiny است: subject something to scrutiny. در نقدِ سیاست و حساب‌داری پرمصرف است." },
  // m0-l1 — character adjectives: resilient / resolute / tenacious / steadfast
  { id: "en-c2-w005", term: "resilient", meaningFa: "تاب‌آور؛ بازگشت‌پذیر پس از ضربه", pronunciation: "[rɪˈzɪliənt] ریزیلینت", pos: "adj", level: "C2", topic: "nuance", example: { text: "The coastal city proved resilient after two successive floods.", fa: "شهرِ ساحلی پس از دو سیلِ پیاپی تاب‌آور از کار درآمد." }, noteFa: "resilient درباره‌ی برگشتن به حالتِ اول پس از فشار است — نه لزوماً درباره‌ی تصمیم. اشتباهِ رایج فارسی‌زبانان: به‌جای resolute (راسخ در اراده) به‌کار رفتنِ آن." },
  { id: "en-c2-w006", term: "resolute", meaningFa: "قاطع؛ راسخ در تصمیم", pronunciation: "[ˈrezəluːt] رِزُولوت", pos: "adj", level: "C2", topic: "nuance", example: { text: "She remained resolute despite months of criticism.", fa: "با وجود ماه‌ها انتقاد، قاطع ماند." }, noteFa: "راسخ در اراده و تصمیم؛ متضادِ wavering/hesitant. قالبِ پرمصرف: remain/stay resolute. اسمِ آن resolve است (در معنای اراده‌ی محکم)." },
  { id: "en-c2-w007", term: "tenacious", meaningFa: "سرسخت؛ چنگ‌زن به هدف", pronunciation: "[təˈneɪʃəs] تِنِیشِس", pos: "adj", level: "C2", topic: "nuance", example: { text: "Tenacious advocacy kept the case alive for a decade.", fa: "پیگیریِ سرسختانه، پرونده را یک دهه زنده نگه داشت." }, noteFa: "tenacious یعنی رها نکردنِ هدف؛ حتی برای حافظه هم می‌آید: a tenacious memory. بارِ آن مثبت است؛ اسمِ آن tenacity." },
  { id: "en-c2-w008", term: "steadfast", meaningFa: "پایدار؛ وفادار و ثابت‌قدم", pronunciation: "[ˈstedfæst] اِستِدفَست", pos: "adj", level: "C2", topic: "nuance", example: { text: "He remained a steadfast ally through every crisis.", fa: "در همه‌ی بحران‌ها متحدی پایدار ماند." }, noteFa: "ثباتِ وفاداری و عقیده: steadfast in/​to. لحنِ آن ادبی و بلند است؛ در خطابه و مرثیه پرمصرف‌تر از گفتار روزمره." },
  // m0-l2 — softening verbs: mitigate / alleviate / assuage / allay
  { id: "en-c2-w009", term: "mitigate", meaningFa: "کاهش دادنِ شدت؛ تخفیف دادنِ خسارت یا خطر", pronunciation: "[ˈmɪtɪɡeɪt] میتیگِیت", pos: "v", level: "C2", topic: "nuance", example: { text: "Planting trees can mitigate the heat-island effect.", fa: "درخت‌کاری می‌تواند اثرِ جزیره‌ی گرمایی را کاسته کند." }, noteFa: "با impact, risk, damage می‌آید و در اسنادِ حقوقی و سیاستی پرمصرف است (risk mitigation). معنای «بی‌گناه شمردن» را هم دارد که در قرارداد‌ها می‌آید؛ با exonerate (تبریّجِ کامل) اشتباه نشود." },
  { id: "en-c2-w010", term: "alleviate", meaningFa: "تسکین دادن؛ سبک کردنِ درد یا فشار", pronunciation: "[əˈliːvieɪt] اِلیوی‌اِیت", pos: "v", level: "C2", topic: "nuance", example: { text: "The grant alleviated some of the family's financial pressure.", fa: "این کمک‌هزینه بخشی از فشارِ مالی خانواده را سبک کرد." }, noteFa: "alleviate فقط تسکینِ موقت است؛ ریشه را از بین نمی‌برد (برخلاف eliminate). با pain, suffering, poverty, pressure می‌آید." },
  { id: "en-c2-w011", term: "assuage", meaningFa: "فرونشاندنِ نگرانی، خشم یا عذابِ وجدان", pronunciation: "[əˈsweɪdʒ] اِسوِیج", pos: "v", level: "C2", topic: "nuance", example: { text: "A personal apology did little to assuage the investors' anger.", fa: "یک عذرخواهیِ حضوری چندان خشمِ سرمایه‌گذاران را فرو ننشاند." }, noteFa: "با احساسات می‌آید: assuage fears/concerns/guilt. لحنِ آن رسمی و نثری است؛ در گفتار روزمره به‌ندرت شنیده می‌شود." },
  { id: "en-c2-w012", term: "allay", meaningFa: "برطرف کردنِ تشویش؛ آرام کردنِ دلهره", pronunciation: "[əˈleɪ] اَلِی", pos: "v", level: "C2", topic: "nuance", example: { text: "The CEO's letter allayed fears of imminent layoffs.", fa: "نامه‌ی مدیرعامل ترسِ از اخراجِ قریب‌الوقوع را برطرف کرد." }, noteFa: "تقریباً همیشه با fears/concerns/suspicions می‌آید — collocationِ قفل‌شده. تلفظِ آن دو بخشی است: «اَ-لِی»، نه «اَلِی-اِی»." },
  // m1-l0 — inverted conditionals and conditional prepositions
  { id: "en-c2-w013", term: "lest", meaningFa: "مبادا؛ از آن بیم که", pronunciation: "[lest] لِست", pos: "conj", level: "C2", topic: "modality", example: { text: "He whispered the password lest anyone overhear.", fa: "رمز را زمزمه کرد مبادا کسی بشنود." }, noteFa: "لحنِ کتابی و قدیمی‌تر؛ در نثرِ رسمی و نقل‌قول زنده است. بعدِ آن بندِ ساده یا با should می‌آید: lest anyone (should) overhear." },
  { id: "en-c2-w014", term: "but for", meaningFa: "اگر ... نبود؛ به‌جزِ مداخله‌ی", pronunciation: "[bət fɔːr] بَت فور", pos: "prep-phrase", level: "C2", topic: "modality", example: { text: "But for your quick thinking, the deal would have collapsed.", fa: "اگر سرعتِ عملِ تو نبود، معامله فرو می‌پوسید." }, noteFa: "بعدِ آن اسم می‌آید، نه بندِ کامل؛ جمله‌ی بعدی ماضیِ شرطی می‌خواهد: But for X, Y would have.... در تحلیلِ علتِ حقوقی (causation) هم کلیدی است." },
  { id: "en-c2-w015", term: "barring", meaningFa: "مگر اینکه؛ جز در صورتِ", pronunciation: "[ˈbɑːrɪŋ] بارینگ", pos: "prep", level: "C2", topic: "modality", example: { text: "Barring a last-minute veto, the law takes effect in June.", fa: "مگر با وتوی آخرِ لحظه، قانون از ژوئن اجرا می‌شود." }, noteFa: "بعدِ آن اسم یا gerund می‌آید: barring delays, barring surprises. در اخبارِ رسمی و تقویم‌های پروژه پرمصرف است." },
  { id: "en-c2-w016", term: "provided that", meaningFa: "به‌شرطِ آنکه", pronunciation: "[prəˈvaɪdɪd ðæt] پِروایدید ذَت", pos: "conj", level: "C2", topic: "modality", example: { text: "The refund is guaranteed, provided that you keep the receipt.", fa: "بازپرداخت تضمین شده است، به‌شرطِ آنکه رسید را نگه دارید." }, noteFa: "= on condition that؛ در قرارداد‌ها شرط را با provided that می‌بندند. شکلِ کوتاهِ provided (بدون that) در نوشتارِ فنی هم رایج است." },
  // m1-l1 — mandative subjunctive
  { id: "en-c2-w017", term: "mandate", meaningFa: "الزام آوردن؛ الزامی کردن", pronunciation: "[ˈmændeɪt] مَندِیت", pos: "v/n", level: "C2", topic: "modality", example: { text: "The regulator now mandates that every audit be published.", fa: "نهادِ ناظر حالا مقرر می‌کند هر حسابرسی منتشر شود." }, noteFa: "بعدِ mandate/insist/require بندِ subjunctive می‌آید: that every audit be published (نه is). اسمِ آن به‌معنای مأموریتِ انتخاباتی هم هست." },
  { id: "en-c2-w018", term: "enjoin", meaningFa: "دستور یا نهیِ حقوقی کردن", pronunciation: "[ɪnˈdʒɔɪ] اِنجوی", pos: "v", level: "C2", topic: "modality", example: { text: "The court enjoined the company from selling the assets.", fa: "دادگاه شرکت را از فروشِ دارایی‌ها نهی کرد." }, noteFa: "دو قالب: enjoin sb from doing sth (نهی) و enjoin that + subjunctive (دستور). فقط در بافتِ حقوقی جدی است؛ با enjoy که هم‌شکلِ نزدیک دارد اشتباه نشود." },
  { id: "en-c2-w019", term: "imperative", meaningFa: "حیاتی؛ الزامی‌الاجرا", pronunciation: "[ɪmˈperətɪv] اِمپِرِتیو", pos: "adj/n", level: "C2", topic: "modality", example: { text: "It is imperative that the board be informed before the vote.", fa: "حیاتی است که پیش از رأی‌گیری هیئت‌مدیره مطلع شود." }, noteFa: "در قالبِ It is imperative that...، فعلِ بندِ بعدی bare subjunctive است: be informed، نه is informed. اسمِ آن به‌معنای جملة امری هم هست." },
  { id: "en-c2-w020", term: "incumbent", meaningFa: "لازم‌الاجرا بر عهده‌ی کسی", pronunciation: "[ɪnˈkʌmbənt] اِن‌کامبِنت", pos: "adj", level: "C2", topic: "modality", example: { text: "It is incumbent upon editors to disclose conflicts of interest.", fa: "بر دبیران لازم است که تعارضِ منافع را افشا کنند." }, noteFa: "قالبِ ثابت: It is incumbent on/upon sb to do sth. در معنای «هاتفِ مقام فعلی» هم هست: the incumbent mayor؛ دو معنی را بافت جدا می‌کند." },
  // m1-l2 — mixed conditionals and counterfactual thinking
  { id: "en-c2-w021", term: "counterfactual", meaningFa: "خلافِ واقع؛ شرطِ ذهنی بر خلافِ رخداد", pronunciation: "[ˌkaʊntərˈfæktʃuəl] کاونتِرفَکت‌چوال", pos: "adj/n", level: "C2", topic: "modality", example: { text: "Historians love a tidy counterfactual: what if the bridge had held?", fa: "تاریخ‌نویس‌ها یک شرطِ مرتبِ خلافِ واقع را دوست دارند: اگر پل مقاومت می‌کرد چه؟" }, noteFa: "در تاریخ‌نگاری، اقتصاد و حقوقِ علت برای سنجشِ «چه می‌شد اگر» به‌کار می‌رود. جمله‌های شرطیِ ماضیِ مخلوط، شکلِ زبانیِ همین مفهوم‌اند." },
  { id: "en-c2-w022", term: "hindsight", meaningFa: "دانشِ پسِ رخداد؛ پُشت‌نگاه", pronunciation: "[ˈhaɪndsaɪt] هایندسایت", pos: "n", level: "C2", topic: "modality", example: { text: "In hindsight, the merger was the wrong call.", fa: "با پُشت‌نگاه، ادغام تصمیمِ نادرستی بود." }, noteFa: "قالب‌ها: in hindsight / with (the benefit of) hindsight. اصطلاحِ hindsight bias در روان‌شناسی می‌گوید پس از رخداد، همه‌چیز بدیهی به‌نظر می‌رسد." },
  { id: "en-c2-w023", term: "hypothetical", meaningFa: "فرضی؛ انگاشتی", pronunciation: "[ˌhaɪpəˈθetɪkl] هایپُثِتیکُل", pos: "adj/n", level: "C2", topic: "modality", example: { text: "Let's work through a hypothetical scenario before we sign anything.", fa: "پیش از هر امضایی، یک سناریوی فرضی را از نظر بگذرانیم." }, noteFa: "در بحث برای آزمودنِ فکر بدونِ تعهد به واقعیت: purely hypothetical. با skeptical که به‌ظاهر هم‌خانواده نیست اشتباه نگیرید." },
  { id: "en-c2-w024", term: "plausible", meaningFa: "باورپذیر؛ محتمل در ظاهر", pronunciation: "[ˈplɔːzəbl] پلازِبِل", pos: "adj", level: "C2", topic: "modality", example: { text: "Her explanation is plausible, but the timeline doesn't fit.", fa: "توضیحِ او باورپذیر است، اما گاه‌شمار نمی‌خواند." }, noteFa: "plausible یعنی «باورپذیری در ظاهر»، نه لزوماً درست. اصطلاحِ plausible deniability در سیاستی و تحلیلِ اطلاعاتی پرمصرف است." },
  // m2-l0 — understatement family: litotes / hyperbole / understatement / paradox
  { id: "en-c2-w025", term: "litotes", meaningFa: "کم‌گوییِ دوپهلو با انکارِ نقیضِ مدعا", pronunciation: "[laɪˈtoʊtiːz] لایتوتیز", pos: "n", level: "C2", topic: "rhetoric", example: { text: "'Not bad at all' is litotes for high praise.", fa: "«اصلاً بد نبود» کم‌گوییِ دوپهلویی است برای تحسینِ کامل." }, noteFa: "فرمولش: انکارِ نقیضِ آنچه می‌خواهید بگویید — no small achievement یعنی achievement بسیار بزرگ. تلفظش انگلیسی‌شده «لایتوتیز» است، نه لاتین‌وار." },
  { id: "en-c2-w026", term: "hyperbole", meaningFa: "اغراق؛ بزرگ‌نماییِ بلاغی", pronunciation: "[haɪˈpɜːrbəli] هایپِربِلی", pos: "n", level: "C2", topic: "rhetoric", example: { text: "Saying the queue was 'a thousand years long' is hyperbole.", fa: "اینکه بگویید صف «هزار سال» بود، اغراق است." }, noteFa: "صفتِ آن hyperbolic است. در تحلیلِ رسانه، hyperbole را از sarcasm جدا کنید: یکی بزرگ‌نمایی است، دیگری طعنه." },
  { id: "en-c2-w027", term: "understatement", meaningFa: "کم‌گویی؛ کوچک‌نماییِ عمدی", pronunciation: "[ˈʌndərsteɪtmənt] اَندِرستِیتمِنت", pos: "n", level: "C2", topic: "rhetoric", example: { text: "Calling the hurricane 'a bit of weather' is classic British understatement.", fa: "خواندنِ طوفان به‌عنوان «کمی هوای ابری» کم‌گوییِ تمام‌عیارِ بریتانیایی است." }, noteFa: "در فرهنگِ بریتانیایی نشانه‌ی خونسردی — و گاه عمیق‌ترین شکلِ همدلی — است. با litotes اشتباه نشود: litotes ساختِ انکاریِ خاصی دارد." },
  { id: "en-c2-w028", term: "paradox", meaningFa: "تناقضِ ظاهریِ ژرف‌نما", pronunciation: "[ˈpærədɒks] پَرادوکس", pos: "n", level: "C2", topic: "rhetoric", example: { text: "'Less is more' is a paradox that shaped modern design.", fa: "«کمتر بیشتر است» تناقضی است که طراحیِ مدرن را شکل داد." }, noteFa: "paradox در نثرِ جدی یعنی تناقضِ ظاهری که حقیقتی را نشان می‌دهد؛ با oxymoron (جفت‌واژه‌ی فشرده مثل deafening silence) فرق دارد." },
  // m2-l1 — parallel structures: antithesis / tricolon / parallelism / chiasmus
  { id: "en-c2-w029", term: "antithesis", meaningFa: "تقابلِ متقارنِ دو عبارت", pronunciation: "[ænˈtɪθəsɪs] اَنتیتِسیس", pos: "n", level: "C2", topic: "rhetoric", example: { text: "To err is human; to forgive, divine — a perfect antithesis.", fa: "«خطا کارِ انسان است و آمرزیدن کارِ خداوند» — تقابلِ متقارنی کامل." }, noteFa: "دو نیمه با ساختارِ موازی و معنای متضاد؛ در شعارها و خطابه‌ها قدرتِ یادماندنی دارد. جمعِ آن antitheses است." },
  { id: "en-c2-w030", term: "tricolon", meaningFa: "سه‌گانه‌ی موازیِ صعودی", pronunciation: "[traɪˈkɒlən] ترایکالِن", pos: "n", level: "C2", topic: "rhetoric", example: { text: "'Veni, vidi, vici' is history's most famous tricolon.", fa: "«آمدم، دیدم، فتح کردم» مشهورترین سه‌گانه‌ی تاریخ است." }, noteFa: "سه عضو با ریتم صعودی؛ در سخنرانیِ سیاسی (of the people, by the people, for the people) و تبلیغ پرمصرف است. عضوِ سوم معمولاً طولانی‌تر است." },
  { id: "en-c2-w031", term: "parallelism", meaningFa: "موازنه‌ی دستوری؛ تکرارِ ساختار", pronunciation: "[ˈpærəlelɪzəm] پَرِلِلیزِم", pos: "n", level: "C2", topic: "rhetoric", example: { text: "Good speeches depend on parallelism: same structure, new word.", fa: "سخنرانیِ خوب به موازنه تکیه دارد: ساختارِ یکسان، واژه‌ی تازه." }, noteFa: "خطای رایجِ آزمون‌ها شکستنِ موازنه است (faulty parallelism): she likes swimming, to run and cycling غلط است. در ویرایشِ نثر، موازنه را بازسازی کنید." },
  { id: "en-c2-w032", term: "chiasmus", meaningFa: "تقاطعِ معکوس؛ آینه‌سازیِ AB→BA", pronunciation: "[kaɪˈæzməs] کایازْمُس", pos: "n", level: "C2", topic: "rhetoric", example: { text: "'Ask not what your country can do for you — ask what you can do for your country.'", fa: "«مپرس کشورت برای تو چه می‌کند — بپرس تو برای کشورت چه می‌کنی»." }, noteFa: "نامش از حرفِ یونانیِ خی (×) است، به‌دلیلِ تقاطعِ دو نیمه. تلفظش «کایازْمُس» است؛ اغلب با antithesis همراه می‌شود." },
  // m2-l2 — metonymic family: zeugma / metonymy / synecdoche / euphemism
  { id: "en-c2-w033", term: "zeugma", meaningFa: "یوغِ دوگانه: یک فعل با دو متممِ ناهم‌جنس", pronunciation: "[ˈzuːɡmə] زاوگما", pos: "n", level: "C2", topic: "rhetoric", example: { text: "'She broke his car and his heart' is zeugma.", fa: "«او ماشینش را شکست و دلش را» — یک فعل، دو قربانیِ ناهم‌سنخ." }, noteFa: "فعلِ واحد که معنای تحت‌اللفظی و مجازی را هم‌زمان می‌یوغد؛ اغلب طنزآمیز است. تلفظ «زاوگما»؛ از زبانِ یونانیِ «بند» آمده." },
  { id: "en-c2-w034", term: "metonymy", meaningFa: "مجازِ هم‌پیوند: رابطه‌دار به‌جای خودِ چیز", pronunciation: "[məˈtɒnəmi] مِتونیمی", pos: "n", level: "C2", topic: "rhetoric", example: { text: "'The Crown decided' uses metonymy: institution for people.", fa: "«تاج تصمیم گرفت» مجاز است: نهاد به‌جای آدم‌ها." }, noteFa: "رابطه‌ی هم‌پیوندی (تاج=سلطنت، دیپلم=دانشگاه) جایگزینِ چیز می‌شود؛ برخلاف استعاره، جابه‌جایی بر پایه‌ی شباهت نیست." },
  { id: "en-c2-w035", term: "synecdoche", meaningFa: "جزء‌به‌جای‌کل یا کل‌به‌جای جزء", pronunciation: "[sɪˈnekdəki] سینِکدوکی", pos: "n", level: "C2", topic: "rhetoric", example: { text: "'All hands on deck' is synecdoche: hands for sailors.", fa: "«همه‌ی دست‌ها روی عرشه» سنکدوکه است: دست به‌جای دریانورد." }, noteFa: "گونه‌ی خاصِ مجاز: جزء و کل. قالب‌های پرمصرف: wheels برای ماشین، new faces برای آدم‌های تازه. تلفظش «سینِکدوکی» است، نه «سای‌نیک». " },
  { id: "en-c2-w036", term: "euphemism", meaningFa: "کنایه‌ی ملایم برای مفهومی تلخ", pronunciation: "[ˈjuːfəmɪzəm] یوفِمیزِم", pos: "n", level: "C2", topic: "rhetoric", example: { text: "'Passed away' is a euphemism for 'died'.", fa: "«از دنیا رفتن» کنایه‌ای ملایم برای «مُردن» است." }, noteFa: "در اداری‌نویسی خطرناک می‌شود اگر چمن‌پوشانی باشد: downsizing به‌جای اخراج. در تحلیلِ رسانه، شکارِ euphemism نشانه‌ی سوادِ انتقادی است." },
  // m3-l0 — journal article structure
  { id: "en-c2-w037", term: "abstract", meaningFa: "چکیده‌ی مقاله", pronunciation: "[ˈæbstrækt] اَبسترَکت", pos: "n", level: "C2", topic: "academic", example: { text: "Your abstract must state the gap, the method and the finding in 200 words.", fa: "چکیده‌ی شما باید در ۲۰۰ کلمه شکاف، روش و یافته را بگوید." }, noteFa: "در چکیده می‌توانید We propose بنویسید. با صفتِ abstract (انتزاعی) هم‌شکل است؛ در بافتِ مقاله، اسمِ شمارشی است: an abstract، three abstracts." },
  { id: "en-c2-w038", term: "peer review", meaningFa: "داوریِ همتا", pronunciation: "[ˌpɪə rɪˈvjuː] پیر ری‌ویو", pos: "n", level: "C2", topic: "academic", example: { text: "The paper survived three rounds of peer review.", fa: "مقاله از سه دورِ داوریِ همتا جان به‌در برد." }, noteFa: "در نقشِ صفت، خط‌تیره می‌گیرد: peer-reviewed journal. رازِ عبور: پاسخِ آرام و نقطه‌به‌نقطه به هر داور، نه دفاعِ احساسی." },
  { id: "en-c2-w039", term: "corroborate", meaningFa: "تأییدِ مستقل؛ هم‌سنگِ شاهدِ دیگر تصدیق کردن", pronunciation: "[kəˈrɒbəreɪt] کُرابُرِیت", pos: "v", level: "C2", topic: "academic", example: { text: "A second dataset corroborates the pattern.", fa: "مجموعه‌داده‌ی دوم همین الگو را تأییدِ مستقل می‌کند." }, noteFa: "corroborate یعنی تأییدِ از مسیرِ دیگر؛ با confirm که فقط موافقت است فرق دارد. در گزارش‌های حقوقی و ژورنالیستی هم پرمصرف است." },
  { id: "en-c2-w040", term: "substantiate", meaningFa: "مستند کردن؛ پشتوانه دادن به ادعا", pronunciation: "[səbˈstænʃieɪt] سابستانشی‌اِیت", pos: "v", level: "C2", topic: "academic", example: { text: "The claim is bold; can you substantiate it with citations?", fa: "ادعا جسورانه است؛ می‌توانید با ارجاع مستندش کنید؟" }, noteFa: "substantiate a claim/accusation در پاسخِ به داور پرمصرف است: each claim substantiated by a citation. با sustain که «تأییدِ رأی» است اشتباه نشود." },
  // m3-l1 — responding to peer review
  { id: "en-c2-w041", term: "caveat", meaningFa: "قیدِ احتیاط؛ یادآوریِ محدودیت", pronunciation: "[ˈkæviæt] کَویات", pos: "n", level: "C2", topic: "academic", example: { text: "One caveat: the sample covers only public universities.", fa: "یک قیدِ احتیاط: نمونه فقط دانشگاه‌های دولتی را پوشش می‌دهد." }, noteFa: "قالبِ پرمصرف: with the caveat that... در پاسخِ به داور، زدنِ caveat نشانه‌ی صداقتِ علمی است؛ پنهان‌کردنش بوی دفاعِ ضعیف می‌دهد." },
  { id: "en-c2-w042", term: "discrepancy", meaningFa: "ناهمخوانیِ دو داده یا دو گزاره", pronunciation: "[dɪˈskrepənsi] دیسکرِپانسی", pos: "n", level: "C2", topic: "academic", example: { text: "The discrepancy between the two tables went unnoticed.", fa: "ناهمخوانیِ دو جدول از چشم‌ها پنهان ماند." }, noteFa: "discrepancy ≠ error؛ یکی ناسازگاریِ دو چیز است، دیگری اشتباهِ منفرد. در حساب‌داری و داوریِ مقاله واژه‌ی کلیدیِ کشفِ مشکل است." },
  { id: "en-c2-w043", term: "rectify", meaningFa: "اصلاح کردن؛ جبران کردن", pronunciation: "[ˈrektɪfaɪ] رِکتیفای", pos: "v", level: "C2", topic: "academic", example: { text: "We rectified the typo and re-ran the analysis.", fa: "غلطِ تایپی را اصلاح و تحلیل را دوباره اجرا کردیم." }, noteFa: "رسمی‌تر از fix؛ در نامه‌های اداری و پاسخِ داور: rectify the situation/an error. اسمِ مرتبطش rectification است." },
  { id: "en-c2-w044", term: "rejoinder", meaningFa: "پاسخِ دوباره به نقد؛ جوابیه", pronunciation: "[rɪˈdʒɔɪndər] ری‌جویندِر", pos: "n", level: "C2", topic: "academic", example: { text: "Our rejoinder addresses each of the reviewer's four objections.", fa: "جوابیه‌ی ما به هر چهار اعتراضِ داور پاسخ می‌دهد." }, noteFa: "در سنتِ ژورنال‌ها: author's rejoinder. قوی‌تر و رسمی‌تر از reply؛ در مباحثاتِ سیاسی هم برای پاسخِ تیز می‌آید." },
  // m3-l2 — abstracts and cover letters
  { id: "en-c2-w045", term: "delineate", meaningFa: "ترسیمِ مرزهای دقیق؛ مشخص‌سازی", pronunciation: "[dɪˈlɪnieɪt] دی‌لینی‌اِیت", pos: "v", level: "C2", topic: "academic", example: { text: "Section 2 delineates the scope of the study.", fa: "بخشِ دو مرزهای دامنه‌ی پژوهش را ترسیم می‌کند." }, noteFa: "delineate the boundaries/criteria/scope در مقدمه‌ی مقاله پرمصرف است؛ یعنی دقیق‌تر از describe: خطِ مرز را می‌کشد." },
  { id: "en-c2-w046", term: "synthesize", meaningFa: "ترکیبِ یافته‌ها در یک کل", pronunciation: "[ˈsɪnθəsaɪz] سینثِسایز", pos: "v", level: "C2", topic: "academic", example: { text: "The final chapter synthesizes forty studies into one model.", fa: "فصلِ پایانی چهل پژوهش را در یک مدل ترکیب می‌کند." }, noteFa: "املاِ بریتانیایی synthesise هم درست است؛ اسمِ آن synthesis. مرزِ synthesize با summarize: یکی کلِ تازه می‌سازد، دیگری فشرده می‌کند." },
  { id: "en-c2-w047", term: "situate", meaningFa: "جای‌گذاریِ پژوهش در ادبیاتِ موجود", pronunciation: "[ˈsɪtʃueɪt] سی‌چوا‌اِیت", pos: "v", level: "C2", topic: "academic", example: { text: "Situate your argument within the existing literature.", fa: "استدلالتان را در ادبیاتِ موجود جای‌گذاری کنید." }, noteFa: "در راهنمای مقاله‌ها: the study is situated in.... یعنی نشان‌دادنِ جایگاه در نقشه‌ی دانش؛ غیر از locate که فقط مکانی است." },
  { id: "en-c2-w048", term: "juxtapose", meaningFa: "کنارِ هم نهادن برای کنتراست", pronunciation: "[ˌdʒʌkstəˈpəʊz] جاکستاپُوز", pos: "v", level: "C2", topic: "academic", example: { text: "The essay juxtaposes two national curricula.", fa: "مقاله دو برنامه‌ی درسیِ ملی را برای مقایسه کنار هم می‌نهد." }, noteFa: "juxtapose X with/and Y؛ اسمِ آن juxtaposition. در تحلیلِ تصویر و متن، جفتِ کنارِ هم‌گذاشته معنا می‌سازد — ابزارِ محبوبِ نویسنده‌ی تحلیلی." },
  // m4-l0 — satire and parody
  { id: "en-c2-w049", term: "satire", meaningFa: "هجو؛ طنزِ اصلاح‌جویانه", pronunciation: "[ˈsætaɪər] سَتایِر", pos: "n", level: "C2", topic: "media", example: { text: "The show's satire of the summit went viral.", fa: "هجوی این برنامه به نشستِ سران وایرال شد." }, noteFa: "satire هدفِ اصلاح دارد و سنتِ Swift را دارد؛ صفتش satirical. با parody که «تقلیدِ شکل» است تفاوتِ ظریف دارد و اغلب همراه‌اند." },
  { id: "en-c2-w050", term: "parody", meaningFa: "تقلیدِ طنزآمیزِ شکلِ یک اثر", pronunciation: "[ˈpærədi] پَرِدی", pos: "n/v", level: "C2", topic: "media", example: { text: "The sketch is a parody of the nightly news format.", fa: "این اسکچ تقلیدی طنزآمیز از قالبِ خبرِ شب است." }, noteFa: "parody از شکلِ اثر تقلید می‌کند، satire از هدفش می‌کوبد؛ یک کار می‌تواند هر دو باشد. فعلش هم هست: parody the genre." },
  { id: "en-c2-w051", term: "lampoon", meaningFa: "هجوِ بی‌رحمانه کردن", pronunciation: "[læmˈpuːn] لَمپون", pos: "v/n", level: "C2", topic: "media", example: { text: "The column lampooned the mayor's traffic plan.", fa: "ستون، طرحِ ترافیکی شهردار را بی‌رحمانه هجو کرد." }, noteFa: "فعلِ تندتر از mock؛ در نقشِ اسم، متنِ هجاییِ نوشتاری است: a savage lampoon. در صحنه‌های برجسته‌ی نشریاتِ طنز رایج است." },
  { id: "en-c2-w052", term: "caricature", meaningFa: "کاریکاتور؛ غلوِ یک‌بعدی‌ساز", pronunciation: "[ˈkærɪkətʃʊər] کَریکَچِر", pos: "n/v", level: "C2", topic: "media", example: { text: "The villain is a caricature of a corporate lawyer.", fa: "شرورِ داستان کاریکاتوری از وکیلِ شرکت‌هاست." }, noteFa: "مجازاً یعنی اغراقِ یک‌بعدی‌سازِ شخصیت یا دیدگاه: a caricature of feminism. فعل هم هست: caricatured as a villain." },
  // m4-l1 — framing and agenda
  { id: "en-c2-w053", term: "spin", meaningFa: "چرخشِ روایت به سودِ خود", pronunciation: "[spɪn] اسپین", pos: "n/v", level: "C2", topic: "media", example: { text: "Both parties put their own spin on the same numbers.", fa: "هر دو حزب روی اعدادِ یکسان چرخشِ روایتِ خودشان را می‌زنند." }, noteFa: "spin doctor متخصصِ چرخشِ روایت است؛ در تحلیلِ رسانه واژه‌ای توصیفی و خنثی است، نه لزوماً توهین. put a spin on something قالبِ پرمصرف است." },
  { id: "en-c2-w054", term: "agenda", meaningFa: "دستورِ پنهان؛ برنامه‌ی پشت‌پرده", pronunciation: "[əˈdʒendə] اَجِندا", pos: "n", level: "C2", topic: "media", example: { text: "Question the agenda before you quote the source.", fa: "پیش از نقل از هر منبع، از دستورِ پنهانش بپرس." }, noteFa: "در معنای «دستورِ جلسه» خنثی است؛ در hidden agenda منفی. نظریه‌ی agenda-setting در رسانه: رسانه می‌گوید به چه فکر کنیم." },
  { id: "en-c2-w055", term: "sound bite", meaningFa: "جمله‌ی کوتاهِ بریده‌شده برای خبر", pronunciation: "[ˈsaʊnd baɪt] ساوند بایت", pos: "n", level: "C2", topic: "media", example: { text: "The minister's sound bite ran on every channel.", fa: "جمله‌ی کوتاهِ وزیر در همه‌ی شبکه‌ها پخش شد." }, noteFa: "در تلویزیون قانونِ حدودِ هفت‌ثانیه حاکم است؛ تحلیلِ framing از همین بریده‌ها شروع می‌شود. املای بریتانیایی soundbite هم رایج است." },
  { id: "en-c2-w056", term: "editorialize", meaningFa: "در متنِ خبری نظر دادن", pronunciation: "[ˌedɪˈtɔːriəlaɪz] اِدیتوریالایز", pos: "v", level: "C2", topic: "media", example: { text: "The report editorializes in its final paragraph.", fa: "گزارش در پاراگرافِ پایانی‌اش نظر می‌دهد." }, noteFa: "نقدِ ژورنالیستی: خبرِ خوب گزارش می‌کند، editorialize نمی‌کند. املای بریتانیایی editorialise؛ با op-ed که ژانرِ نظرِ جداگانه است اشتباه نشود." },
  // m4-l2 — loaded language and editorial independence
  { id: "en-c2-w057", term: "watchdog", meaningFa: "نگهبانِ ناظر؛ حامیِ عموم", pronunciation: "[ˈwɒtʃdɒɡ] واچ‌داگ", pos: "n", level: "C2", topic: "media", example: { text: "A free press is the public's watchdog.", fa: "رسانه‌ی آزاد نگهبانِ مردم است." }, noteFa: "استعاره‌ی نقشِ رسانه در برابرِ قدرت؛ watchdog group/body هم برای نهادهای ناظر می‌آید. در لحنِ رسمی، نگهبانِ حقوقِ شهروند." },
  { id: "en-c2-w058", term: "impartial", meaningFa: "بی‌طرف؛ منصف", pronunciation: "[ɪmˈpɑːʃl] اِمپارشِل", pos: "adj", level: "C2", topic: "media", example: { text: "An impartial panel must review the complaint.", fa: "پنلی بی‌طرف باید شکایت را بررسی کند." }, noteFa: "impartial = بی‌طرفِ منصف و منصفانه؛ واژه‌ی unpartial وجود ندارد! neutral بیشتر توصیفِ لحن و موضع است، impartial توصیفِ انصافِ حکم." },
  { id: "en-c2-w059", term: "diatribe", meaningFa: "خطابه‌ی پرخاش؛ حمله‌ی لفظیِ طولانی", pronunciation: "[ˈdaɪətraɪb] دایَترایب", pos: "n", level: "C2", topic: "media", example: { text: "His speech turned into a diatribe against the courts.", fa: "سخنرانی‌اش به خطابه‌ای پرخاش‌جو علیه دادگاه‌ها بدل شد." }, noteFa: "همیشه بارِ منفی دارد؛ قالب: a diatribe against. در نقدِ رسانه، تمایزِ diatribe از critique (نقدِ مستدل) کلیدی است." },
  { id: "en-c2-w060", term: "loaded", meaningFa: "بارگذاری‌شده؛ سوگیرانه", pronunciation: "[ˈləʊdɪd] لُودید", pos: "adj", level: "C2", topic: "media", example: { text: "'Regime' is a loaded word; 'government' is neutral.", fa: "«رژیم» واژه‌ای سوگیرانه است؛ «دولت» خنثی." }, noteFa: "loaded language قابِ احساسی می‌سازد و در آزمون‌های تحلیلِ متن کلیدی است: loaded question یعنی سؤالِ تله‌دار." },
  // m5-l0 — contracts: core clauses
  { id: "en-c2-w061", term: "indemnify", meaningFa: "جبرانِ خسارتِ قراردادی کردن", pronunciation: "[ɪnˈdemnɪfaɪ] اِندِمنیفای", pos: "v", level: "C2", topic: "legal", example: { text: "The vendor will indemnify the client against third-party claims.", fa: "فروشنده خسارتِ ادعاهای ثالث را به مشتری جبران خواهد کرد." }, noteFa: "قالب: indemnify sb against/from...؛ اسمِ آن indemnity. بندِ indemnification در هر قراردادِ سرویس هست — همیشه بدانید چه‌کسی چه خسارتی را می‌پذیرد." },
  { id: "en-c2-w062", term: "force majeure", meaningFa: "قوه‌ی قهریه؛ رخدادِ خارجیِ غیرقابلِ پیش‌بینی", pronunciation: "[ˌfɔːs mæˈʒɜːr] فورس ماژِر", pos: "n", level: "C2", topic: "legal", example: { text: "The force majeure clause covers war, flood and official lockdowns.", fa: "بندِ قوه‌ی قهریه جنگ، سیل و قرنطینه‌ی رسمی را می‌پوشاند." }, noteFa: "عبارتِ فرانسه‌مانده؛ خوانش انگلیسی‌اش «فورس ما-ژِر» است. شرطِ آزادسازی از تعهد در بلایای خارجی؛ فهرستِ بسته‌اش را در قرارداد بخوانید." },
  { id: "en-c2-w063", term: "breach", meaningFa: "نقضِ قرارداد یا تعهد", pronunciation: "[briːtʃ] بریچ", pos: "n/v", level: "C2", topic: "legal", example: { text: "Late delivery is a material breach of the contract.", fa: "تحویلِ دیرهنگام نقضی اساسی از قرارداد است." }, noteFa: "breach of contract/confidentiality؛ material breach یعنی نقضِ اساسی که حقِ فسخ می‌سازد. با breach of the peace در حقوقِ عمومی هم می‌آید." },
  { id: "en-c2-w064", term: "jurisdiction", meaningFa: "صلاحیتِ قضایی؛ حاکمیتِ قانون", pronunciation: "[ˌdʒʊərɪsˈdɪkʃn] جوریس‌دیک‌شن", pos: "n", level: "C2", topic: "legal", example: { text: "The dispute falls under English jurisdiction.", fa: "این اختلاف در صلاحیتِ قانونِ انگلستان است." }, noteFa: "در هر قراردادِ بین‌المللی بندِ governing law and jurisdiction را ببینید. با venue (محلِ رسیدگی) فرق دارد؛ یکی اختیارِ داوری است، دیگری شهرِ دادگاه." },
  // m5-l1 — liability and boilerplate
  { id: "en-c2-w065", term: "liable", meaningFa: "مسئول (حقوقی)؛ در معرضِ", pronunciation: "[ˈlaɪəbl] لایِبِل", pos: "adj", level: "C2", topic: "legal", example: { text: "The company is liable for any data breach.", fa: "شرکت در صورتِ هرگونه نقضِ داده مسئول است." }, noteFa: "دو معنی را جدا کنید: liable for = مسئولِ خسارت؛ liable to do = مستعدِ رفتن به سمتِ چیزی (liable to flood). اسمِ مرتبطش liability است که قبلاً آموخته‌اید." },
  { id: "en-c2-w066", term: "negligence", meaningFa: "قصور؛ بی‌احتیاطیِ مسئولانه", pronunciation: "[ˈneɡlɪdʒəns] نِگلیجِنس", pos: "n", level: "C2", topic: "legal", example: { text: "The claim alleges negligence in the safety inspection.", fa: "دادخواست از قصور در بازرسیِ ایمنی می‌گوید." }, noteFa: "در حقوقِ ضمان سه عنصر دارد: duty of care، breach، خسارت. صفتش negligent است: negligent driving؛ با neglect (غفلتِ عمومی) فرق دارد." },
  { id: "en-c2-w067", term: "warranty", meaningFa: "ضمانتِ کیفیت؛ گارانتیِ تعهدی", pronunciation: "[ˈwɒrənti] وارِنتی", pos: "n", level: "C2", topic: "legal", example: { text: "The two-year warranty excludes water damage.", fa: "ضمانتِ دوساله خسارتِ آب را پوشش نمی‌دهد." }, noteFa: "در قراردادها warranty بندِ تعهدی است که راست بودنِ گزاره‌ای را تضمین می‌کند؛ guarantee اغلب ضمانتِ شخصِ ثالث. استثناها (exclusions) را بخوانید." },
  { id: "en-c2-w068", term: "severability", meaningFa: "تفکیک‌پذیریِ بندهای قرارداد", pronunciation: "[ˌsevərəˈbɪləti] سِوِرابیلیتی", pos: "n", level: "C2", topic: "legal", example: { text: "The severability clause keeps the rest of the contract valid if one clause falls.", fa: "بندِ تفکیک‌پذیری، باطل‌شدنِ یک بند را به بقیه‌ی قرارداد سرایت نمی‌دهد." }, noteFa: "از boilerplateهای ثابتِ هر قرارداد؛ فعلِ پایه‌اش sever است (جدا کردن). یعنی مرگِ یک بند، قتلِ کلِ قرارداد نیست." },
  // m5-l2 — arbitration and disputes
  { id: "en-c2-w069", term: "arbitrate", meaningFa: "داوری کردن؛ حل‌وفصلِ بیرون از دادگاه", pronunciation: "[ˈɑːrbɪtreɪt] اربیترِیت", pos: "v", level: "C2", topic: "legal", example: { text: "The parties agreed to arbitrate rather than litigate.", fa: "طرف‌ها توافق کردند به‌جای دادگاه، داوری کنند." }, noteFa: "بندِ arbitration clause در قرارداد‌های بین‌المللی استاندارد است؛ رأیِ داوری معمولاً binding (الزام‌آور) است. اسمش arbitration." },
  { id: "en-c2-w070", term: "settlement", meaningFa: "توافقِ سازش؛ پایانِ داوطلبانه‌ی اختلاف", pronunciation: "[ˈsetlmənt] سِتلمِنت", pos: "n", level: "C2", topic: "legal", example: { text: "The case ended in a confidential settlement.", fa: "پرونده با سازشی محرمانه تمام شد." }, noteFa: "settle out of court یعنی سازشِ بیرون از دادگاه؛ settlement agreement سندِ سازش است. در معنای «تسویه‌ی پولی» هم هست." },
  { id: "en-c2-w071", term: "litigate", meaningFa: "دادگاهی کردن؛ از مسیرِ دادخواست رفتن", pronunciation: "[ˈlɪtɪɡeɪt] لیتیگِیت", pos: "v", level: "C2", topic: "legal", example: { text: "They chose to litigate despite the cost.", fa: "با وجود هزینه، راهِ دادگاه را برگزیدند." }, noteFa: "litigate a dispute؛ با arbitrate در قرارداد‌ها همیشه مقایسه می‌شود: هزینه، زمان و محرمانگی. اسمش litigation." },
  { id: "en-c2-w072", term: "injunction", meaningFa: "حکمِ منع یا الزامِ دادگاه", pronunciation: "[ɪnˈdʒʌŋkʃn] اِنجانک‌شن", pos: "n", level: "C2", topic: "legal", example: { text: "The court granted an injunction blocking the sale.", fa: "دادگاه حکمِ منعی صادر کرد که فروش را متوقف کرد." }, noteFa: "temporary/permanent injunction؛ درخواست‌کننده‌اش می‌گوید seek an injunction. ابزارِ فوریِ توقفِ رفتار پیش از حکمِ نهایی است." },
  // m6-l0 — understatement and implicature
  { id: "en-c2-w073", term: "downplay", meaningFa: "کم‌جلوه دادن؛ کوچک‌سازیِ عمدی", pronunciation: "[ˈdaʊnpleɪ] داون‌پلِی", pos: "v", level: "C2", topic: "pragmatics", example: { text: "The spokesperson downplayed the delay as routine.", fa: "سخنگو تأخیر را روتین جلوه داد." }, noteFa: "downplay ≠ deny؛ انکار نیست، کوچک‌سازی است. در تحلیلِ سخنگویی‌های رسمی، دامنه‌ی downplay تا minimize کشیده می‌شود." },
  { id: "en-c2-w074", term: "understate", meaningFa: "کم‌تر از واقع گفتن؛ کم‌گویی کردن", pronunciation: "[ˌʌndərˈsteɪt] اَندِرستِیت", pos: "v", level: "C2", topic: "pragmatics", example: { text: "British diplomacy tends to understate the crisis.", fa: "دیپلماسیِ بریتانیایی بحران را کم‌تر از واقع می‌گوید." }, noteFa: "فعلِ پایه‌ی understatement؛ He understated the losses یعنی زیان‌ها را کمتر از واقع گزارش کرد. متضادش overstate." },
  { id: "en-c2-w075", term: "tacit", meaningFa: "ضمنی؛ بی‌گفت‌وشنید", pronunciation: "[ˈtæsɪt] تَسیت", pos: "adj", level: "C2", topic: "pragmatics", example: { text: "There was tacit agreement to postpone the vote.", fa: "توافقِ ضمنی‌ای بود که رأی‌گیری به تعویق بیفتد." }, noteFa: "tacit consent/knowledge/approval؛ تلفظش «تَسیت» است، نه «تاسیتی». با implicit نزدیک است: هر دو یعنی گفته‌نشده." },
  { id: "en-c2-w076", term: "innuendo", meaningFa: "اشاره‌ی کنایی؛ کنایه‌ی دوپهلو", pronunciation: "[ˌɪnjuˈendəʊ] اِنیواِندو", pos: "n", level: "C2", topic: "pragmatics", example: { text: "The tabloid thrives on innuendo.", fa: "این تابلید از کنایه جان می‌گیرد." }, noteFa: "معنای ثانوی از جمله‌ی ظاهراً بی‌آزار بیرون می‌زند؛ در حقوقِ افترا، innuendo می‌تواند مستندِ دعوا باشد. با insinuate (فعلِ موذیانه) هم‌خانواده‌ی معنایی است." },
  // m6-l1 — sarcasm vs irony
  { id: "en-c2-w077", term: "facetious", meaningFa: "شوخِ نابجا؛ بامزه‌بازی در موقعیتِ جدی", pronunciation: "[fəˈsiːʃəs] فِسی‌شِس", pos: "adj", level: "C2", topic: "pragmatics", example: { text: "Please don't be facetious; this is a formal hearing.", fa: "لطفاً شوخ‌بازی نکنید؛ این جلسه رسمی است." }, noteFa: "همیشه بارِ منفی دارد: شوخیِ نامناسب با موقعیت. قالبِ رسمیِ توبیخ: stop being facetious. با witty که تحسین‌آمیز است تضاد دارد." },
  { id: "en-c2-w078", term: "wry", meaningFa: "تلخ‌شیرین؛ طعنه‌آمیزِ نرم", pronunciation: "[raɪ] رای", pos: "adj", level: "C2", topic: "pragmatics", example: { text: "She gave a wry smile at her own typo.", fa: "به غلطِ تایپیِ خودش لبخندی تلخ‌شیرین زد." }, noteFa: "wry humor/smile/comment؛ طعنه‌ای که خشونتِ sarcasm را ندارد. تلفظش «رای» است — w بی‌صدا." },
  { id: "en-c2-w079", term: "deadpan", meaningFa: "بی‌حال‌وتعهد؛ با چهره‌ی خنثی", pronunciation: "[ˈdedpæn] دِدپَن", pos: "adj/adv", level: "C2", topic: "pragmatics", example: { text: "He delivers the wildest jokes deadpan.", fa: "طنزهای عجیبش را با چهره‌ای خنثی می‌گوید." }, noteFa: "چهره‌ی خنثی + متنِ خنده‌دار = اوجِ کمدیِ بریتانیایی. قید هم هست: said deadpan. با sarcastic که طعنه‌ی تیز است فرق دارد." },
  { id: "en-c2-w080", term: "mocking", meaningFa: "مسخره‌آمیز؛ ریشخندکنانه", pronunciation: "[ˈmɒkɪŋ] موکینگ", pos: "adj", level: "C2", topic: "pragmatics", example: { text: "The mocking tone cost him the interview.", fa: "لحنِ ریشخندآمیز، مصاحبه‌اش را خراب کرد." }, noteFa: "از فعلِ mock (تمسخر)؛ بارِ تهاجمی دارد و در تحلیلِ لحن، مرزِ آن با wry مهم است: یکی می‌کوبد، دیگری تاب می‌دهد." },
  // m6-l2 — hedged criticism and face-saving
  { id: "en-c2-w081", term: "tactful", meaningFa: "با تدبیرِ مؤدبانه؛ دوراندیش", pronunciation: "[ˈtæktfl] تَکت‌فُل", pos: "adj", level: "C2", topic: "pragmatics", example: { text: "A tactful email softened the rejection.", fa: "یک ایمیلِ دوراندیشانه، ردّ را نرم کرد." }, noteFa: "اسمش tact است؛ با diplomatic نزدیک است. در نامه‌های تعارض‌آمیز، جمله‌ی اولِ tactful (قدردانی) نصفِ کارِ حفظِ آبروی مخاطب است." },
  { id: "en-c2-w082", term: "equivocate", meaningFa: "دوپهلو حرف زدن؛ فرار از پاسخِ روشن", pronunciation: "[ɪˈkwɪvəkeɪt] اِکویوکِیت", pos: "v", level: "C2", topic: "pragmatics", example: { text: "The minister equivocated when asked for the exact figure.", fa: "وقتی عددِ دقیق را پرسیدند، وزیر دوپهلو حرف زد." }, noteFa: "بارِ منفی دارد: فرارِ آگاهانه از شفافیت. اسمش equivocation؛ در تحلیلِ مصاحبه‌های سیاسی واژه‌ی کلیدی است." },
  { id: "en-c2-w083", term: "insinuate", meaningFa: "اشاره‌ی موذیانه کردن؛ تلویحِ بدگمانی", pronunciation: "[ɪnˈsɪnjueɪt] اِنینوا‌اِیت", pos: "v", level: "C2", topic: "pragmatics", example: { text: "He insinuated that the data had been massaged.", fa: "تلویح کرد که داده‌ها دست‌کاری شده‌اند." }, noteFa: "insinuate that...؛ برخلاف imply که خنثی است، insinuate بدگمانی را زیرِ پوست می‌کارد. معنای «به‌زور راه‌یافتن» هم دارد که کم‌مصرف‌تر است." },
  { id: "en-c2-w084", term: "conciliatory", meaningFa: "آشتی‌جویانه؛ نرمش‌آمیز", pronunciation: "[kənˈsɪliətɔːri] کانسیلیاتوری", pos: "adj", level: "C2", topic: "pragmatics", example: { text: "Her conciliatory tone ended the standoff.", fa: "لحنِ آشتی‌جویانه‌ی او به بن‌بست پایان داد." }, noteFa: "از فعلِ conciliate (آرام کردن و جلب‌کردن)؛ در نامه‌های تعارض، openerِ conciliatory (قدردانیِ صادقانه) پیش‌نیازِ face-saving است." },
  // m7-l0 — translation theory basics
  { id: "en-c2-w085", term: "equivalence", meaningFa: "هم‌ارزیِ ترجمه", pronunciation: "[ɪˈkwɪvələns] اِکوییوالِنس", pos: "n", level: "C2", topic: "translation", example: { text: "Formal equivalence keeps the syntax; dynamic equivalence keeps the effect.", fa: "هم‌ارزیِ صوری نحو را نگه می‌دارد؛ هم‌ارزیِ پویا اثر را." }, noteFa: "دوگانه‌ی نایدا در ترجمه‌شناسی: وفاداری به شکل در برابر وفاداری به اثر. هیچ ترجمه‌ای کامل نیست؛ هنرِ مترجم انتخابِ نوعِ هم‌ارزی است." },
  { id: "en-c2-w086", term: "modulation", meaningFa: "تغییرِ زاویه‌ی نگاه در ترجمه", pronunciation: "[ˌmɒdjuˈleɪʃn] مودیولِیشِن", pos: "n", level: "C2", topic: "translation", example: { text: "'It is not difficult' → «آسان است» is classic modulation.", fa: "«دشوار نیست» ← «آسان است» مدولاسیونِ کلاسیک است." }, noteFa: "از روش‌های ونیو و داربله‌نه: نقطه‌ی دید عوض می‌شود ولی معنا می‌ماند (منفی به مثبت، جزء به کل). نشانه‌ی مترجمِ ماهر، نه خیانت به متن." },
  { id: "en-c2-w087", term: "calque", meaningFa: "وام‌گرفتگیِ ساخت‌ترجمه؛ عین‌الترجمه", pronunciation: "[kælk] کالک", pos: "n", level: "C2", topic: "translation", example: { text: "Persian آسمان‌خراش is partly a calque of 'skyscraper'.", fa: "«آسمان‌خراش» فارسی تا حدی عین‌الترجمه‌ی skyscraper است." }, noteFa: "calque ترجمه‌ی واژه‌به‌واژه‌ی یک ترکیب است؛ trap مترجم: calque کردنِ اصطلاح‌ها که در زبانِ مقصد بی‌معنا یا خنده‌دار می‌شوند." },
  { id: "en-c2-w088", term: "transliteration", meaningFa: "آوانویسی؛ بازنویسیِ حرف‌به‌حرف", pronunciation: "[ˌtrænslɪtəˈreɪʃn] ترانسلیتِرِیشِن", pos: "n", level: "C2", topic: "translation", example: { text: "Proper nouns need transliteration, not translation.", fa: "اسامِ خاص به آوانویسی نیاز دارند، نه ترجمه." }, noteFa: "transliterate فعلش است؛ با translation اشتباه نشود: یکی صدا را منتقل می‌کند، دیگری معنا را. برای نام‌های اشخاص و مکان‌ها قاعده‌ی طلایی است." },
  // m7-l1 — lexical strategies and traps
  { id: "en-c2-w089", term: "loanword", meaningFa: "وام‌واژه؛ واژه‌ی بریده از زبانِ دیگر", pronunciation: "[ˈləʊnwɜːd] لُونوِرد", pos: "n", level: "C2", topic: "translation", example: { text: "'Telephone' entered Persian as تلفن — a loanword.", fa: "«تلفن» به‌عنوان وام‌واژه وارد فارسی شد." }, noteFa: "loanword صرفاً بریده و مصرف می‌شود؛ calque ترجمه‌شده است. وام‌واژه‌ها آوانگاریِ رسمی می‌خواهند و مترجم باید با معیارهای فرهنگستان آشنا باشد." },
  { id: "en-c2-w090", term: "paraphrase", meaningFa: "بازگوییِ آزادِ مفهوم", pronunciation: "[ˈpærəfreɪz] پَرافرِیز", pos: "v/n", level: "C2", topic: "translation", example: { text: "When the idiom dies in translation, paraphrase the sense.", fa: "وقتی اصطلاح در ترجمه می‌میرد، مفهومش را بازگو کن." }, noteFa: "در ترجمه راهبردِ دفاعِ آخر است؛ در نوشتارِ آکادمیک paraphrase + cite الزامی است و paraphraseِ بی‌ارجاع = plagiarism." },
  { id: "en-c2-w091", term: "untranslatable", meaningFa: "بازناترجمه؛ غیرقابل‌انتقالِ بی‌زیان", pronunciation: "[ˌʌntrænzˈleɪtəbl] اَنترانزلِیتِبِل", pos: "adj", level: "C2", topic: "translation", example: { text: "'Ghazal' is famously untranslatable without loss.", fa: "«غزل» بی‌زیان بازناترجمه است — به‌طورِ مشهور." }, noteFa: "ترجمه‌شناسی از untranslatability حرف می‌زند: دو گونه‌ی واژگانی و دستوری. راهِ ح عملی: compensation یا paraphrase." },
  { id: "en-c2-w092", term: "localization", meaningFa: "بومی‌سازیِ محصول برای بازارِ مقصد", pronunciation: "[ˌləʊkəlaɪˈzeɪʃn] لوکالایزِیشِن", pos: "n", level: "C2", topic: "translation", example: { text: "App stores demand localization, not just translation.", fa: "فروشگاه‌های اپ بومی‌سازی می‌خواهند، نه صرفاً ترجمه." }, noteFa: "در صنعت l10n هم نوشته می‌شود؛ شامل تاریخ، واحدِ پول، جهتِ متن و رنگ‌ها. ترجمه بخشی از localization است، نه کلِ آن." },
  // m7-l2 — translation orientation
  { id: "en-c2-w093", term: "domestication", meaningFa: "بومی‌گرایی: آوردنِ متن به‌سوی خواننده", pronunciation: "[dəˌmestɪˈkeɪʃn] دِمِستی‌کِیشِن", pos: "n", level: "C2", topic: "translation", example: { text: "Venuti attacks extreme domestication as erasing the translator's voice.", fa: "وِنوتی بومی‌گراییِ افراطی را پاک‌کردنِ صدای مترجم می‌داند." }, noteFa: "اصطلاحِ لاورنس وِنوتی: متنِ مقصد طوری می‌خوانَد انگار اصلش محلی است. خطرش: بی‌شدنِ بافتِ فرهنگیِ متنِ مبدأ." },
  { id: "en-c2-w094", term: "foreignization", meaningFa: "بیگانه‌گرایی: بردنِ خواننده به‌سوی متن", pronunciation: "[ˌfɒrənaɪˈzeɪʃn] فورِنایزِیشِن", pos: "n", level: "C2", topic: "translation", example: { text: "Foreignization keeps the foreign texture deliberately.", fa: "بیگانه‌گرایی بافتِ بیگانه را عامدانه نگه می‌دارد." }, noteFa: "جفتِ نظریِ domestication: برجسته‌کردنِ بیگانگیِ متن. در ترجمه‌ی شعر و متنِ مقدس رایج است؛ خطرش سنگینیِ خوانش برای خواننده‌ی عادی." },
  { id: "en-c2-w095", term: "compensation", meaningFa: "جبرانِ زیانِ ترجمه در جایِ دیگرِ متن", pronunciation: "[ˌkɒmpenˈseɪʃn] کامپِن‌سِیشِن", pos: "n", level: "C2", topic: "translation", example: { text: "Losing the pun here, we compensate with wordplay in the next line.", fa: "بازیِ کلامیِ این‌جا را که می‌بازیم، در خطِ بعد با بازیِ واژه‌ای جبران می‌کنیم." }, noteFa: "راهبردِ حرفه‌ای: زیانِ گریزناپذیر را در نقطه‌ای دیگر جبران کن، نه اینکه متن را مسخ کن. در ترجمه‌ی طنز و شعر حیاتی است." },
  { id: "en-c2-w096", term: "explicitation", meaningFa: "آشکارسازیِ ضمنیات در ترجمه", pronunciation: "[ˌeksplɪsɪˈteɪʃn] اکسپلیسی‌تِیشِن", pos: "n", level: "C2", topic: "translation", example: { text: "Persian often needs explicitation of the dropped subject.", fa: "فارسی اغلب به آشکارسازیِ فاعلِ حذف‌شده نیاز دارد." }, noteFa: "از فرضیه‌ی بلوم-کولکا: متن‌های ترجمه‌شده آشکارتر از اصل‌های‌اند. مترجم باید بین explicitation و وفاداری به تلخیصِ اصل تعادل بسازد." },
  // m8-l0 — keynote openers
  { id: "en-c2-w097", term: "keynote", meaningFa: "سخنرانیِ محوریِ یک همایش", pronunciation: "[ˈkiːnəʊt] کینوت", pos: "n", level: "C2", topic: "speaking", example: { text: "Her keynote opened the conference with a single statistic.", fa: "سخنرانیِ محوری‌اش همایش را با یک عددِ تنها گشود." }, noteFa: "keynote speech/address؛ گوینده‌اش keynote speaker. اسمش از «نتِ کلیدی» در موسیقی می‌آید: نُتی که کلِ قطعه را تنظیم می‌کند." },
  { id: "en-c2-w098", term: "hook", meaningFa: "قلابِ آغازین؛ سی‌ثانیه‌ی گیرا", pronunciation: "[hʊk] هوک", pos: "n", level: "C2", topic: "speaking", example: { text: "Open with a hook: a question, a fact, a scene.", fa: "با یک قلاب آغاز کن: یک سؤال، یک واقعیت، یک صحنه." }, noteFa: "در هر خطابه‌ی مدرن، سی‌ثانیه‌ی اول = hook. در آهنگ‌سازی هم همان قلابِ ملودیک است؛ مفهومِ مشترک: چیزی که شنونده را نگه می‌دارد." },
  { id: "en-c2-w099", term: "anecdote", meaningFa: "خاطره‌ی کوتاه و روایی", pronunciation: "[ˈænɪkdəʊt] اَنیک‌دوت", pos: "n", level: "C2", topic: "speaking", example: { text: "A thirty-second anecdote humanized the CEO's speech.", fa: "یک خاطره‌ی سی‌ثانیه‌ای، سخنرانیِ مدیرعامل را انسانی کرد." }, noteFa: "در خطابه حیاتی، در آکادمیک خطرناک: anecdotal evidence بارِ منفی دارد و داورها ردش می‌کنند. بافت را رعایت کنید." },
  { id: "en-c2-w100", term: "captivate", meaningFa: "مسحور کردن؛ به‌اسارتِ توجه کشیدن", pronunciation: "[ˈkæptɪveɪt] کَپتیوِیت", pos: "v", level: "C2", topic: "speaking", example: { text: "The speaker captivated the room without slides.", fa: "سخنور بدونِ اسلاید، سالن را مسحور کرد." }, noteFa: "قوی‌تر از attract؛ captivated audience قالبِ پرمصرفِ نقدِ اجرا. با captive (اسیر) هم‌خانواده است: توجه را «اسیر» می‌کند." },
  // m8-l1 — eulogy and toast
  { id: "en-c2-w101", term: "eulogy", meaningFa: "مرثیه‌ی رسمی؛ ستایشِ درگذشته", pronunciation: "[ˈjuːlədʒi] یولِجی", pos: "n", level: "C2", topic: "speaking", example: { text: "He delivered a moving eulogy at the memorial.", fa: "در بزرگداشت، مرثیه‌ای تأثربر خواند." }, noteFa: "قالب: deliver/give a eulogy؛ تلفظ «یولِجی» نه «اُولوجی». ساختارِ سنتی: خاطره، ویژگی، درسِ زندگی." },
  { id: "en-c2-w102", term: "tribute", meaningFa: "بزرگداشت؛ ادایِ احترام", pronunciation: "[ˈtrɪbjuːt] تریبیوت", pos: "n", level: "C2", topic: "speaking", example: { text: "The film is a tribute to the studio's early animators.", fa: "این فیلم بزرگداشتی است برای انیماتورهای اولیه‌ی استودیو." }, noteFa: "pay tribute to sb/sth؛ مرثیه نیست: برای زنده‌ها هم می‌آید. در همایش‌ها، جلسه‌ی tribute به پیشکسوتان رسمی است." },
  { id: "en-c2-w103", term: "toast", meaningFa: "تُست؛ سلام‌نوشیِ رسمی", pronunciation: "[təʊst] تُوست", pos: "n/v", level: "C2", topic: "speaking", example: { text: "Raise a toast to the retiring editor.", fa: "به افتخارِ سردبیرِ بازنشسته سلام‌نوشی کنیم." }, noteFa: "give/propose a toast؛ تُستِ انگلیسی کوتاه، ضربتی و با یک شادباشِ روشن است. معنای «نانِ برشته» جدا است؛ بافت دو معنی را می‌بندد." },
  { id: "en-c2-w104", term: "poignant", meaningFa: "دل‌خراش؛ ژرفا تأثیرگذار", pronunciation: "[ˈpɔɪnjənt] پوی‌نی‌اِنت", pos: "adj", level: "C2", topic: "speaking", example: { text: "A poignant final line left the hall silent.", fa: "خطِ پایانیِ دل‌خراش، سالن را خاموش گذاشت." }, noteFa: "تلفظش مهم است: «پوی‌نی‌اِنت» — gh خوانده نمی‌شود! با touching نزدیک است ولی لحنِ آن ادبی‌تر و تلخ‌تر است." },
  // m8-l2 — rhetorical delivery
  { id: "en-c2-w105", term: "cadence", meaningFa: "ریتم و فرودِ پایانِ جمله‌ها در خطابه", pronunciation: "[ˈkeɪdəns] کِیدِنس", pos: "n", level: "C2", topic: "speaking", example: { text: "Vary your cadence or the audience drifts.", fa: "ریتمِ کلامت را عوض کن وگرنه حاضران آواره می‌شوند." }, noteFa: "در خطابه: cadence drop در پایانِ جمله‌های پیروزی؛ یکنواختیِ cadence اولین دشمنِ گوشِ مخاطب است. در موسیقی هم «فرود» است." },
  { id: "en-c2-w106", term: "inflection", meaningFa: "آهنگِ کلام؛ خمِ صدا روی واژه‌ها", pronunciation: "[ɪnˈflekʃn] اِنفلِک‌شن", pos: "n", level: "C2", topic: "speaking", example: { text: "Flat inflection kills even good content.", fa: "آهنگِ صاف، حتی محتوای خوب را می‌کشد." }, noteFa: "rising/falling inflection؛ با intonation هم‌خانواده است. در ضبطِ پادکست و ارائه، inflection را روی واژه‌های کلیدی بسنجید." },
  { id: "en-c2-w107", term: "rapport", meaningFa: "هم‌ذات‌پنداریِ زنده با حاضران", pronunciation: "[ræˈpɔːr] راپور", pos: "n", level: "C2", topic: "speaking", example: { text: "Eye contact builds rapport fast.", fa: "تماسِ چشمی به‌سرعت هم‌ذات‌پنداری می‌سازد." }, noteFa: "تلفظ فرانسه‌مانده: «راپور» — t خوانده نمی‌شود! قالب: build (up) rapport with sb. در مذاکره هم پرمصرف است." },
  { id: "en-c2-w108", term: "elocution", meaningFa: "فنِ ادای کلام؛ آموزشِ گفتارِ بلند", pronunciation: "[ˌeləˈkjuːʃn] اِلِکیوشِن", pos: "n", level: "C2", topic: "speaking", example: { text: "Old schools taught elocution as a discipline.", fa: "مکتب‌های قدیم، فنِ ادای کلام را مثل یک رشته درس می‌دادند." }, noteFa: "دوره‌ای کلاسیک و کمی قدیمی؛ معادلِ امروزی‌تر: vocal delivery/public speaking coach. در نقدِ اجرا هنوز برای «صورِ گفتار» می‌آید." },
  // m9-l0 — thesis defense
  { id: "en-c2-w109", term: "dissertation", meaningFa: "پایان‌نامه", pronunciation: "[ˌdɪsəˈteɪʃn] دیسِتِیشِن", pos: "n", level: "C2", topic: "capstone", example: { text: "Her dissertation passed with minor revisions.", fa: "پایان‌نامه‌اش با اصلاحاتِ جزئی پذیرفته شد." }, noteFa: "تفاوتِ بریتانیایی/آمریکایی: در بریتانیا dissertation برای ارشد و thesis برای دکتری؛ در آمریکا برعکس! در ایمیلِ بین‌المللی از بافتِ دانشگاه بپرسید." },
  { id: "en-c2-w110", term: "viva", meaningFa: "دفاعِ شفاهی (اصطلاحِ بریتانیایی)", pronunciation: "[ˈvaɪvə] وایوَ", pos: "n", level: "C2", topic: "capstone", example: { text: "The viva lasted three hours and both examiners took notes.", fa: "دفاعِ شفاهی سه ساعت طول کشید و هر دو داور یادداشت برمی‌داشتند." }, noteFa: "از لاتینِ viva voce (به‌صورتِ شفاهی)؛ شکلِ کامل: a viva voce examination. معادلِ آمریکایی: oral defense." },
  { id: "en-c2-w111", term: "rigor", meaningFa: "سخت‌گیریِ روش‌شناختی؛ دقتِ پژوهشی", pronunciation: "[ˈrɪɡər] ریگِر", pos: "n", level: "C2", topic: "capstone", example: { text: "The committee praised the statistical rigor of the study.", fa: "کمیته سخت‌گیریِ آماریِ پژوهش را ستود." }, noteFa: "املای بریتانیایی rigour؛ academic rigor در هر دفاع و داوری پرمصرف است. rigor mortis (سختیِ پس از مرگ) معنای کاملاً جدا دارد!" },
  { id: "en-c2-w112", term: "cross-examine", meaningFa: "بازجوییِ متقابل؛ زیرِ سؤالِ فشارِ بالا", pronunciation: "[ˌkrɒs ɪɡˈzæmɪn] کروس اِگزامین", pos: "v", level: "C2", topic: "capstone", example: { text: "Expect the external examiner to cross-examine your methods.", fa: "منتظر باشید داورِ بیرونی روش‌هایتان را زیرِ فشار ببرد." }, noteFa: "از بافتِ دادگاه وام گرفته شده در دفاع‌ها؛ اسمش cross-examination. در vivas بریتانیایی، نوبتِ «بازجوییِ متقابل» ترسناک‌ترین بخشِ مراسم است." },
  // m9-l1 — grant proposal
  { id: "en-c2-w113", term: "grant", meaningFa: "کمک‌هزینه‌ی پژوهشی؛ گرنت", pronunciation: "[ɡrɑːnt] گرَنت", pos: "n/v", level: "C2", topic: "capstone", example: { text: "The team won a three-year grant for coastal research.", fa: "تیم گرنتی سه‌ساله برای پژوهشِ ساحلی برد." }, noteFa: "win/receive a grant؛ grant proposal و grant writing حرفه‌ای جداگانه‌اند. فعلِ grant به‌معنای «اعطا کردن» هم هست: grant permission." },
  { id: "en-c2-w114", term: "feasibility", meaningFa: "امکان‌پذیریِ عملی", pronunciation: "[ˌfiːzəˈbɪləti] فیزیبیلیتی", pos: "n", level: "C2", topic: "capstone", example: { text: "Panel members questioned the feasibility of fieldwork in winter.", fa: "اعضای پانل از امکان‌پذیریِ کارِ میدانی در زمستان پرسیدند." }, noteFa: "feasibility study در بیزینس هم استاندارد است؛ صفتش feasible. در proposal، بودجه و گاه‌شمار باید feasibility را ثابت کنند." },
  { id: "en-c2-w115", term: "milestone", meaningFa: "سنگ‌میلِ پروژه؛ نقطه‌عطفِ تحویل", pronunciation: "[ˈmaɪlstəʊn] مایلستون", pos: "n", level: "C2", topic: "capstone", example: { text: "Deliverable milestones keep funders calm.", fa: "سنگ‌میل‌های تحویل‌شدنی، حامیانِ مالی را آرام نگه می‌دارد." }, noteFa: "در proposal: milestones & deliverables جفتِ ثابت‌اند — یکی نقطه‌ی گذر، دیگری محصولِ تحویلی. در مذاکره‌ی قرارداد هم می‌آید." },
  { id: "en-c2-w116", term: "allocate", meaningFa: "تخصیص دادن؛ سهم‌بندی کردن", pronunciation: "[ˈæləkeɪt] اَلوکِیت", pos: "v", level: "C2", topic: "capstone", example: { text: "Allocate 15% of the budget to dissemination.", fa: "۱۵٪ بودجه را به نشرِ یافته‌ها تخصیص دهید." }, noteFa: "allocate sth to/for sth؛ اسمش allocation. در proposal، جدولِ allocation بودجه سؤالِ اولِ داورانِ مالی است." },
  // m9-l2 — rebuttal and closing
  { id: "en-c2-w117", term: "vindicate", meaningFa: "اثباتِ درستی؛ تبرئه‌سازي", pronunciation: "[ˈvɪndɪkeɪt] ویندی‌کِیت", pos: "v", level: "C2", topic: "capstone", example: { text: "The replication study vindicated the original findings.", fa: "پژوهشِ بازتکرار، یافته‌های اولیه را تأیید و مبرا کرد." }, noteFa: "vindicate sb's decision/claim؛ با revenge هیچ ربطی ندارد! در rebuttal letter، داده‌ی تازه vindicate می‌کند: بی‌گناهِ اثبات‌شده می‌سازد." },
  { id: "en-c2-w118", term: "verbatim", meaningFa: "عین‌العباره؛ واژه‌به‌واژه", pronunciation: "[vɜːˈbeɪtɪm] وِربِیتِم", pos: "adj/adv", level: "C2", topic: "capstone", example: { text: "Quote the reviewer verbatim before answering.", fa: "پیش از پاسخ، سخنِ داور را عیناً نقل کن." }, noteFa: "تلفظ «وِربِیتِم»؛ verbatim quote در پاسخِ به داور محترم است: نشان می‌دهد نقد را واقعاً خوانده‌اید. در گزارش‌ها: reported verbatim." },
  { id: "en-c2-w119", term: "culmination", meaningFa: "نقطه‌ی اوجِ یک مسیرِ بلند", pronunciation: "[ˌkʌlmɪˈneɪʃn] کالمی‌نِیشِن", pos: "n", level: "C2", topic: "capstone", example: { text: "The defense is the culmination of four years' work.", fa: "دفاع، اوجِ چهار سال کار است." }, noteFa: "قالب: the culmination of...؛ پایانِ صعودیِ یک فرایند را می‌گوید، نه فقط «آخر». در سخنرانی‌های فارغ‌التحصیلی کلیدی است." },
  { id: "en-c2-w120", term: "amicable", meaningFa: "دوستانه و سازش‌جو (برای اختلاف)", pronunciation: "[ˈæmɪkəbl] اَمیکَبِل", pos: "adj", level: "C2", topic: "capstone", example: { text: "The disagreement ended amicably.", fa: "اختلاف با سازش پایان یافت." }, noteFa: "amicable ≠ amiable: یکی برای اختلاف‌ها و جدایی‌هاست (amicable divorce)، دیگری برای شخصیتِ دوست‌داشتنی. در نامه‌های جداییِ کاری و حقوقی پرمصرف است." },
];

export const c2Modules: Module[] = [
  { id: "en-c2-m0", level: "C2", title: { fa: "ظرافتِ معنایی: واژگانِ دقیق", en: "Fine nuance and precision vocabulary" }, descriptionFa: "در C2 مرزِ معناییِ واژه‌های نزدیک را می‌بُرید: glimpse و peek و peer کدام‌اند، resilient چه وقت resolute نیست، و mitigation خانواده‌ی mitigate/alleviate/assuage/allay را چطور جدا می‌کند. هدف، دقتِ جراحی‌وار در انتخابِ واژه است.", lessonIds: ["en-c2-m0-l0", "en-c2-m0-l1", "en-c2-m0-l2"] },
  { id: "en-c2-m1", level: "C2", title: { fa: "خانواده‌ی شرط و الزام: subjunctive و شرط‌های معکوس", en: "Advanced modality and conditionals" }, descriptionFa: "ساختارهای نخبه‌پسندِ شرطی را می‌سازید: وارونگیِ شرطی (Were it not for…، Had we known…)، قالب‌های حرفِ اضافه‌ایِ شرط (but for, barring) و mandative subjunctive (it is imperative that he be informed). در پایان، شرط‌های مخلوط و تفکرِ counterfactual را در تحلیلِ سیاستی به‌کار می‌گیرید.", lessonIds: ["en-c2-m1-l0", "en-c2-m1-l1", "en-c2-m1-l2"] },
  { id: "en-c2-m2", title: { fa: "دستگاه‌های بلاغی: شناخت و تحلیل", en: "Rhetorical devices: recognition and analysis" }, descriptionFa: "جعبه‌ابزارِ بلاغ‌شناسی را باز می‌کنید: litotes و understatement در کم‌گویی، antithesis و tricolon و chiasmus در موازنه، و zeugma و metonymy و synecdoche در بازیِ معنا. می‌آموزید هر دستگاه را در متنِ واقعی نام‌گذاری و اثرش را تحلیل کنید.", level: "C2", lessonIds: ["en-c2-m2-l0", "en-c2-m2-l1", "en-c2-m2-l2"] },
  { id: "en-c2-m3", level: "C2", title: { fa: "نوشتارِ آکادمیکِ نخبه", en: "Elite academic writing" }, descriptionFa: "ساختارِ مقاله‌ی ژورنالی، زبانِ پاسخِ به داور (caveat, discrepancy, rejoinder)، چکیده‌ی کنفرانس و نامه‌ی به سردبیر را تمرین می‌کنید؛ با واژگانی که ادعا را مستند می‌کند: corroborate, substantiate, delineate.", lessonIds: ["en-c2-m3-l0", "en-c2-m3-l1", "en-c2-m3-l2"] },
  { id: "en-c2-m4", level: "C2", title: { fa: "غورِ رسانه‌ای: طنز، قاب و بارِ واژه", en: "Media deep-dive: satire, framing, loaded language" }, descriptionFa: "از satire و parody تا تحلیلِ framing و sound bite؛ می‌آموزید لایه‌های روایت را باز کنید، editorialize را شکار کنید و استقلالِ تحریریه را با واژه‌های watchdog و impartial و loaded بسنجید.", lessonIds: ["en-c2-m4-l0", "en-c2-m4-l1", "en-c2-m4-l2"] },
  { id: "en-c2-m5", level: "C2", title: { fa: "انگلیسیِ حقوقی: قرارداد و اختلاف", en: "Legal English: contracts and disputes" }, descriptionFa: "زبانِ قرارداد را از حفظِ لفظی به فهمِ عملی می‌برید: indemnification و force majeure و breach در بندهای اصلی، liable و negligence و severability در boilerplate، و arbitrate و settlement و injunction در حل‌وفصلِ اختلاف.", lessonIds: ["en-c2-m5-l0", "en-c2-m5-l1", "en-c2-m5-l2"] },
  { id: "en-c2-m6", level: "C2", title: { fa: "pragmatics و implicature: معنای ناگفته", en: "Pragmatics and implicature: the unsaid meaning" }, descriptionFa: "معنای زیرِ جمله را می‌خوانید: understatement و downplay، مرزِ دقیقِ sarcasm و irony و deadpan، و هنرِ انتقادِ نرم با tactful و conciliatory برای face-saving. هدف: شنیدنِ آنچه گفته نشده است.", lessonIds: ["en-c2-m6-l0", "en-c2-m6-l1", "en-c2-m6-l2"] },
  { id: "en-c2-m7", level: "C2", title: { fa: "ترجمه‌ی حرفه‌ای: انگلیسی ↔ فارسی", en: "Professional translation: English ↔ Persian" }, descriptionFa: "نظریه را به میدان می‌برید: equivalence و modulation، تله‌های calque و false friends، راهبردهای domestication و foreignization و compensation؛ همراهِ تصمیم‌های واقعیِ مترجم: کجا آوانویسی، کجا بازگویی، کجا explicitation.", lessonIds: ["en-c2-m7-l0", "en-c2-m7-l1", "en-c2-m7-l2"] },
  { id: "en-c2-m8", level: "C2", title: { fa: "سخنوریِ عمومی: از قلاب تا فرود", en: "Public speaking: from hook to cadence" }, descriptionFa: "بلاغتِ اجرا را تمرین می‌کنید: آغازینِ keynote با hook و anecdote، ژانرهای سختِ eulogy و toast، و ظرافت‌های اجرا: cadence، inflection و rapport. می‌آموزید متن را نه بخوانید که اجرا کنید.", lessonIds: ["en-c2-m8-l0", "en-c2-m8-l1", "en-c2-m8-l2"] },
  { id: "en-c2-m9", level: "C2", title: { fa: "کاپستونِ C2: دفاع، گرنت، جوابیه", en: "C2 capstone: defense, grant, rebuttal" }, descriptionFa: "پایانِ مسیر: زبانِ دفاعِ پایان‌نامه (viva, rigor, cross-examine)، نگارشِ grant proposal با feasibility و milestone، و نامه‌ی rebuttal که با نقلِ verbatim و داده‌ی vindicating نقد را پاسخ می‌دهد.", lessonIds: ["en-c2-m9-l0", "en-c2-m9-l1", "en-c2-m9-l2"] },
];

export const c2Lessons: Lesson[] = [
  // ---- m0: Fine nuance and precision vocabulary ----
  {
    id: "en-c2-m0-l0", level: "C2", module: "en-c2-m0",
    title: { fa: "تفکیکِ نگاه‌ها: glimpse / peek / peer / scrutinize", en: "Verbs of looking: glimpse, peek, peer, scrutinize" },
    objectivesFa: ["تفاوتِ glimpse و peek و peer را در بعدِ عمد و مدت تشخیص دهید", "scrutinize را برای نگاهِ موشکافانه و شکاکانه به‌کار ببرید", "قالبِ قفل‌شده‌ی catch a glimpse of را در جمله‌های خود بسازید"],
    estMinutes: 15,
    vocabIds: ["en-c2-w001", "en-c2-w002", "en-c2-w003", "en-c2-w004"],
    elements: [
      { kind: "explain", titleFa: "چهار نگاه، چهار رابطه با «عمد»", bodyFa: "این چهار فعل همه «دیدن» هستند، اما در دو محور فرق می‌کنند: مدت و عمد. glimpse نگاهِ گذرا و غالباً تصادفی است؛ peek عمدی، کوتاه و کنجکاوانه — گاهی برای چیزی که نباید دیده شود؛ peer عمدی است اما نتیجه‌اش نامطمئن: در تاریکی یا برای متنِ ریز می‌جنگد؛ scrutinize عمدی، طولانی و شکاکانه است. انتخابِ درست، نگاهِ گوینده را برای شنونده بازسازی می‌کند.", examples: [{ text: "I caught a glimpse of the minister as she hurried through the lobby.", fa: "وقتی وزیر با عجله از لابی می‌گذشت، برقی از او دیدم." }, { text: "The children peeked through the crack in the door.", fa: "بچه‌ها از درزِ در سرک کشیدند." }, { text: "Auditors scrutinized every expense claim for the fiscal year.", fa: "حسابرسان هر ادعای هزینه‌ی سال مالی را موشکافانه بررسی کردند." }], notesFa: ["glimpse تقریباً همیشه در قالبِ catch/get a glimpse of می‌آید؛ فعلِ تنها و نادر است.", "peer با حرفِ اضافه‌ی at/into/through می‌آید: peer at the label, peer into the dark.", "scrutinize اسمِ روش‌مند دارد: scrutiny؛ subject something to scrutiny = زیرِ ذره‌بین گذاشتن."] },
      { kind: "explain", titleFa: "لایه‌ی طنز و تحلیل: کدام فعل را کجا می‌بینیم؟", bodyFa: "در نثرِ خبری و تحلیلی، انتخابِ این افعال بارِ قضاوتی دارد: The paparazzi peeked into the garden (تجاوزِ کنجکاوانه) در برابر The committee scrutinized the accounts (بازبینیِ موجه). در C2 باید بتوانید این لایه را در ترجمه و تحلیل حفظ کنید؛ معادلِ واحدِ «نگاه کردن» همه را یکسان می‌کند و ظرافت را می‌کشد.", examples: [{ text: "Reporters peered into the dark warehouse for any sign of activity.", fa: "خبرنگارها برای نشانه‌ای از فعالیت به انبارِ تاریک زیرِمژه نگاه می‌کردند." }, { text: "Fans peeked at the rehearsal through the open window.", fa: "هواداران از پنجره‌ی باز به تمرین سرک می‌کشیدند." }, { text: "Regulators will scrutinize the merger for signs of monopoly.", fa: "نهادِ ناظر ادغام را برای نشانه‌های انحصار زیرِ ذره‌بین خواهد برد." }], notesFa: ["peek همیشه لبه‌ای از راز دارد: peek at the exam paper.", "در ترجمه‌ی فارسی، glimpse را با «برقی/نگاهِ گذرا» و scrutinize را با «موشکافانه» بازسازی کنید تا لایه حفظ شود."] },
      { kind: "tip", textFa: "در آزمون‌های CPE، سؤال‌های واژگانِ نزدیک اغلب با حرفِ اضافه آزمایش می‌شوند: catch a glimpse OF، peer AT، peek AT. collocation را همراهِ واژه حفظ کنید، نه جدا." },
      {
        kind: "exercise", exercise: {
          kind: "multiple_choice", id: "en-c2-e001", skill: "vocabulary",
          promptFa: "قالبِ درست را انتخاب کنید.",
          question: "Standing on tiptoe, she ___ a glimpse of the bride through the crowd.",
          options: ["caught", "peered", "scrutinized", "peeked"],
          answerIndex: 0,
          explanationFa: "قالبِ قفل‌شده catch a glimpse of است؛ peer و peek فعلِ مستقل‌اند و با glimpse ترکیب نمی‌شوند؛ scrutinize هم خودش «بررسیِ موشکافانه» است نه گرفتنِ نگاهِ گذرا.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "matching", id: "en-c2-e002", skill: "vocabulary",
          promptFa: "هر فعلِ نگاه را به معنی دقیقش وصل کنید.",
          pairs: [{ a: "glimpse", b: "نگاهِ گذرا و تصادفی" }, { a: "peek", b: "سرک کشیدنِ کنجکاوانه" }, { a: "peer", b: "زیرِمژه نگاه کردن در تاریکی/دشواری" }, { a: "scrutinize", b: "موشکافانه و شکاکانه بررسی کردن" }],
          explanationFa: "محورِ تفکیک: مدت و عمد — glimpse تصادفی، peek عمدی و پنهانی، peer کوشا و نامطمئن، scrutinize طولانی و منتقد.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "fill_blank", id: "en-c2-e003", skill: "vocabulary",
          promptFa: "جای خالی را با فعلِ درستِ این درس پر کنید (بررسیِ رسمی و شکاکانه).",
          sentence: "The committee will ___ every invoice before approving the reimbursement.",
          accepted: ["scrutinize", "scrutinise"],
          hintFa: "نگاهِ موشکافانه",
          explanationFa: "برای بازبینیِ رسمی و شکاکانه‌ی اسناد، scrutinize (یا املای بریتانیایی scrutinise) واژه‌ی استاندارد است.",
        },
      },
    ],
  },
  {
    id: "en-c2-m0-l1", level: "C2", module: "en-c2-m0",
    title: { fa: "شخصیت‌سازیِ دقیق: resilient / resolute / tenacious / steadfast", en: "Character adjectives: resilient, resolute, tenacious, steadfast" },
    objectivesFa: ["مرزِ resilient و resolute را در «بازگشت پس از ضربه» و «راسخ بودن در تصمیم» تشخیص دهید", "tenacious و steadfast را در بافت‌های پیگیریِ هدف و وفاداری به‌کار ببرید", "در توصیفِ شخصیت‌ها و تیم‌ها، صفتِ متناسب با موفقیت را انتخاب کنید"],
    estMinutes: 15,
    vocabIds: ["en-c2-w005", "en-c2-w006", "en-c2-w007", "en-c2-w008"],
    elements: [
      { kind: "explain", titleFa: "resilient در برابر resolute: فنر یا فولاد؟", bodyFa: "resilient درباره‌ی برگشتن است: فشاری می‌آید، شکل تغییر می‌کند، و پس از آن به حالتِ اول بازمی‌گردد — مثل فنر. resolute درباره‌ی نگردتن است: تصمیم گرفته شده و خط عوض نمی‌شود — مثل فولاد. جمله‌ی The team remained resolute through three defeats درباره‌ی ثباتِ تصمیم است؛ The team proved resilient after three defeats درباره‌ی بهبودِ پس از ضربه.", examples: [{ text: "The startup proved resilient after two funding rejections.", fa: "استارتاپ پس از دو ردِ سرمایه‌گذاری تاب‌آور از کار درآمد." }, { text: "She remained resolute in her refusal to sign the flawed deal.", fa: "در امتناع از امضای قراردادِ معیوب قاطع ماند." }, { text: "A resilient supply chain bends; a resolute manager does not.", fa: "زنجیره‌ی تأمینِ تاب‌آور خم می‌شود؛ مدیرِ راسخ نه." }], notesFa: ["اشتباهِ رایجِ فارسی‌زبانان: resilient را برای «مصرّ و راسخ» به‌کار بردن.", "قالب‌های پرمصرف: prove resilient بعد از بحران؛ remain/stay resolute در برابر فشار."] },
      { kind: "explain", titleFa: "tenacious و steadfast: پیگیری و وفاداری", bodyFa: "tenacious یعنی چنگ را رها نمی‌کند: tenacious advocacy، tenacious grip، حتی tenacious memory (حافظه‌ی چنگ‌زن). steadfast یعنی در وفاداری و عقیده ثابت است: a steadfast ally، steadfast support. یکی سرسختیِ تعقیب است و دیگری پایداریِ وفاداری؛ در مرثیه و خطابه، steadfast پرمصرف‌ترین صفتِ ستایش است.", examples: [{ text: "Tenacious reporting kept the scandal in the headlines for months.", fa: "پیگیریِ سرسختانه، رسوایی را ماه‌ها در تیترها نگه داشت." }, { text: "He was a steadfast friend through my hardest year.", fa: "در سخت‌ترین سالِ من، دوستی پایدار بود." }, { text: "Her tenacious pursuit of the archive paid off.", fa: "پیگیریِ سرسختانه‌اش از آرشیو به نتیجه رسید." }], notesFa: ["tenacious اسمش tenacity است؛ steadfast تقریباً فقط صفت است و در نثرِ بلندِ ادبی می‌نشیند.", "برای «صبور و مداوم» می‌توانید persistent را هم به این خانواده وصل کنید — اما persistent خنثی‌تر است."] },
      { kind: "dialogue", titleFa: "ارزیابیِ بعد از بحران", situationFa: "دو مدیر پس از بحرانِ تأمین، کارنامه‌ی تیم را با واژه‌های دقیق جمع‌بندی می‌کنند.", lines: [{ speaker: "Roya", text: "We lost two suppliers and still shipped on time. I'd call the chain resilient.", fa: "دو تأمین‌کننده را از دست دادیم و همچنان به‌موقع فرستادیم. زنجیره را تاب‌آور می‌نامم." }, { speaker: "Sam", text: "And I'd call Nadia resolute — she never once considered delaying.", fa: "و نادیا را راسخ — حتی یک بار هم به تأخیر فکر نکرد." }, { speaker: "Roya", text: "Both, really. Tenacious on the phone with vendors all week.", fa: "هر دو، راستش. تمام هفته با تأمین‌کننده‌ها سرسختانه پیگیر بود." }, { speaker: "Sam", text: "And steadfast about the deadline — never moved it an inch.", fa: "و درباره‌ی ضرب‌الاجل پایدار — حتی یک متر هم عقب نبرد." }] },
      { kind: "tip", textFa: "در انشای آزمون‌های CPE/IELTS، برای توصیفِ شخصیت‌ها از جفت‌های دقیق استفاده کنید: resilient economy، resolute leadership — این هم‌نشینی‌ها نمره‌ی Lexical Resource را بالا می‌برد." },
      {
        kind: "exercise", exercise: {
          kind: "multiple_choice", id: "en-c2-e004", skill: "vocabulary",
          promptFa: "صفتِ درست را انتخاب کنید (بهبودِ پس از ضربه).",
          question: "The coastal town proved remarkably ___ after two successive floods.",
          options: ["resilient", "resolute", "reluctant", "redundant"],
          answerIndex: 0,
          explanationFa: "proved resilient after = تاب‌آوریِ پس از ضربه؛ resolute راسخِ تصمیم است و reluctant/redundant بی‌ربط‌اند.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "fill_blank", id: "en-c2-e005", skill: "vocabulary",
          promptFa: "جای خالی را با صفتِ راسخِ تصمیم پر کنید.",
          sentence: "She stayed ___ in her refusal to approve the unsafe plan.",
          accepted: ["resolute"],
          hintFa: "قاطع؛ عقب‌نشینی‌ناپذیر",
          explanationFa: "stay/remain resolute = ثابت‌قدم در تصمیم؛ در برابرِ فشار، خط را عوض نمی‌کند.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "translation", id: "en-c2-e006", skill: "writing",
          promptFa: "این جمله را به انگلیسی ترجمه کنید (از resilient استفاده کنید).",
          direction: "from_fa",
          source: "تیمِ تاب‌آور پس از دو شکستِ پیاپی دوباره بلند شد.",
          accepted: ["The resilient team bounced back after two consecutive defeats.", "The resilient team bounced back after two successive defeats.", "A resilient team bounced back after two consecutive defeats."],
          explanationFa: "تاب‌آوری یعنی resilient؛ bounce back یعنی دوباره بلند شدنِ پس از ضربه — جفتِ طبیعیِ این مفهوم.",
        },
      },
    ],
  },
  {
    id: "en-c2-m0-l2", level: "C2", module: "en-c2-m0",
    title: { fa: "نرم‌کردنِ ضربه: mitigate / alleviate / assuage / allay", en: "Softening the blow: mitigate, alleviate, assuage, allay" },
    objectivesFa: ["تفاوتِ دامنه‌ی mitigate (خسارت/خطر) و alleviate (درد/فشار) را تشخیص دهید", "assuage و allay را فقط برای احساسات و تشویش به‌کار ببرید", "در متنِ رسمی، فعلِ متناسب با مفعول را انتخاب کنید"],
    estMinutes: 15,
    vocabIds: ["en-c2-w009", "en-c2-w010", "en-c2-w011", "en-c2-w012"],
    elements: [
      { kind: "explain", titleFa: "دو فعل برای ماده، دو فعل برای دل", bodyFa: "قاعده‌ی عملی این خانواده: mitigate و alleviate با چیزهای ملموس و وضعیت‌ها می‌آیند — mitigate the risk/impact، alleviate the pain/pressure. assuage و allay مخصوص احساسات‌اند — assuage fears/guilt/anger، allay fears/concerns. مرزِ ظریفش: mitigate کاهشِ شدتِ یک خطرِ واقعی است، alleviate تسکینِ موقتِ یک رنج، assuage فرونشاندنِ احساسِ جارشده، و allay برطرف‌کردنِ دلهره پیش از آنکه بزرگ شود.", examples: [{ text: "Better drainage will mitigate the flood risk.", fa: "زهکشیِ بهتر خطرِ سیل را می‌کاهد." }, { text: "The grant alleviated some of the family's financial pressure.", fa: "کمک‌هزینه بخشی از فشارِ مالی خانواده را سبک کرد." }, { text: "A personal call did little to assuage the investors' anger.", fa: "یک تماسِ شخصی چندان خشمِ سرمایه‌گذاران را فرو ننشاند." }], notesFa: ["mitigate را با احساس به‌کار نبرید: mitigate the anger غلطِ رایج است.", "allay تقریباً همیشه با fears/concerns/suspicions می‌آید — collocationِ قفل‌شده.", "هر چهار فعل در نثرِ رسمی زنده‌اند؛ در گفتارِ روزمره جانشین‌های ساده‌تر می‌آید (reduce, ease)."] },
      { kind: "explain", titleFa: "انتخاب در متنِ رسمی: گزارش و اعلامیه", bodyFa: "در گزارش‌های رسمی، جفت‌کردنِ فعل با مفعول نشانه‌ی تسلط است: اعلامیه می‌گوید The letter allayed fears of layoffs (دلهره را برد)؛ گزارش می‌گوید The new protocol mitigates operational risk (شدتِ خطر را می‌کاهد). اگر مفعولِ شما «احساسِ جمعی» است، جانشینِ مطمئن: ease/reassure؛ اگر «خطر یا خسارتِ واقعی» است: reduce/limit.", examples: [{ text: "The CEO's letter allayed fears of imminent layoffs.", fa: "نامه‌ی مدیرعامل ترسِ از اخراجِ قریب‌الوقوع را برطرف کرد." }, { text: "Speed bumps mitigate the danger at the school crossing.", fa: "سرعت‌گیرها خطرِ محلِ عبورِ مدرسه را می‌کاهند." }, { text: "Meditation can alleviate stress, though it rarely cures the cause.", fa: "مراقبه می‌تواند استرس را تسکین دهد، هرچند به‌ندرت ریشه را درمان می‌کند." }], notesFa: ["دقت در گزارشِ رسمی: alleviate یعنی تسکینِ موقت؛ ادعای درمان با cure/remedy جداست.", "در ترجمه، هر چهار واژه را نباید یکسان «کاهش داد» ترجمه کرد: فرونشاندن/تسکین/تخفیف را جدا کنید."] },
      { kind: "tip", textFa: "در بخشِ Writing آزمون‌ها، از mitigate risk و alleviate suffering به‌عنوان collocation‌های آماده استفاده کنید؛ داورِ سطح ۸+ به همین هم‌نشینی‌ها نمره می‌دهد." },
      {
        kind: "exercise", exercise: {
          kind: "matching", id: "en-c2-e007", skill: "vocabulary",
          promptFa: "هر فعلِ نرم‌کننده را به دامنه‌ی معنایی‌اش وصل کنید.",
          pairs: [{ a: "mitigate", b: "کاهشِ شدتِ خطر یا خسارتِ واقعی" }, { a: "alleviate", b: "تسکینِ موقتِ رنج یا فشار" }, { a: "assuage", b: "فرونشاندنِ احساسِ برانگیخته" }, { a: "allay", b: "برطرف‌کردنِ دلهره پیش از بزرگ‌شدن" }],
          explanationFa: "دو تای اول با وضعیت‌های عینی کار می‌کنند (risk/impact/pain)، دو تای دوم با احساسات (fears/guilt/anger).",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "fill_blank", id: "en-c2-e008", skill: "vocabulary",
          promptFa: "جای خالی را با فعلِ احساسیِ درست پر کنید (برطرف‌کردنِ ترسِ سرمایه‌گذاران).",
          sentence: "The press release was written to ___ investors' fears of bankruptcy.",
          accepted: ["allay", "assuage"],
          hintFa: "با fears می‌آید",
          explanationFa: "با مفعولِ fears هر دو فعلِ احساسی ممکن‌اند؛ اما برای «برطرف‌کردنِ پیش از بزرگ‌شدن» allay دقیق‌ترین است.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "multiple_choice", id: "en-c2-e009", skill: "vocabulary",
          promptFa: "فعلِ درست برای مفعولِ «impact» را انتخاب کنید.",
          question: "The new drainage system will ___ the impact of flash floods on the old quarter.",
          options: ["mitigate", "assuage", "allay", "erase"],
          answerIndex: 0,
          explanationFa: "با impact/risk/damage فعلِ استاندارد mitigate است؛ assuage و allay مخصوص احساسات‌اند و erase بیش از حدِ ادعا.",
        },
      },
    ],
  },
  // ---- m1: Advanced modality and conditionals ----
  {
    id: "en-c2-m1-l0", level: "C2", module: "en-c2-m1",
    title: { fa: "شرطِ معکوس و حرف‌های شرط: Were it not for / but for / barring", en: "Inverted conditionals: Were it not for, but for, barring" },
    objectivesFa: ["وارونگیِ شرطی (Were it not for…, Had we known…) را بسازید", "تفاوتِ but for (پس از آن اسم می‌آید) و if (پس از آن بند می‌آید) را به‌کار ببرید", "lest و barring را در نثرِ رسمی به‌درستی جای‌گذاری کنید"],
    estMinutes: 15,
    vocabIds: ["en-c2-w013", "en-c2-w014", "en-c2-w015", "en-c2-w016"],
    elements: [
      { kind: "explain", titleFa: "حذفِ if: وارونگیِ شرطی", bodyFa: "در C2 اگر را حذف می‌کنید تا جمله نخبه‌پسند شود: if it were not for → Were it not for؛ if we had known → Had we known؛ if she should call → Should she call. قاعده: were/had/should به سرِ جمله می‌رود و فاعل پشتش می‌آید. برای گذشته: Had it not been for your warning, we would have failed.", examples: [{ text: "Were it not for your quick thinking, the deal would have collapsed.", fa: "اگر سرعتِ عملِ تو نبود، معامله فرو می‌پوسید." }, { text: "Had we known the risk, we would have insured the shipment.", fa: "اگر خطر را می‌دانستیم، محموله را بیمه می‌کردیم." }, { text: "Should the audit fail, the license will be suspended.", fa: "اگر حسابرسی شکست بخورد، مجوز تعلیق می‌شود." }], notesFa: ["در وارونگیِ Were it not for و Had it not been for، منفی‌سازی با not می‌آید نه با do not/did not.", "این ساخت‌ها در نامه‌های رسمی، سخنرانی و انشا قدرتِ ادبی می‌دهند؛ در گفتارِ عادی کم‌اند."] },
      { kind: "explain", titleFa: "شرط بدونِ بند: but for، barring، lest، provided that", bodyFa: "چهار ابزارِ شرطیِ بدونِ if را بشناسید: but for + اسم = اگر ... نبود (با ماضیِ شرطی می‌آید)؛ barring + اسم = مگر اینکه؛ lest + بند = مبادا (لحنِ کتابی)؛ provided that + بند = به‌شرطِ آنکه (در قرارداد). نکته‌ی کلیدی: but for و barring بعدشان اسم است، نه بندِ کامل.", examples: [{ text: "But for the mediator's patience, the talks would have failed.", fa: "اگر صبرِ میانجی نبود، مذاکره شکست می‌خورد." }, { text: "Barring any delay, the shipment arrives on Friday.", fa: "مگر با تأخیری، محموله جمعه می‌رسد." }, { text: "The refund applies, provided that you return the item unopened.", fa: "بازپرداخت فقط در صورتی است که کالای بازنشده را برگردانید." }], notesFa: ["but for با اسم می‌آید: But for the rain، نه But for it rained.", "lest بعدش بندِ ساده یا با should می‌آید: lest anyone (should) overhear.", "provided that در اسناد حقوقی فراوان است؛ معادلِ دقیقش «مشروط بر آنکه»."] },
      { kind: "tip", textFa: "در آزمون CPE، گزینه‌های اشتباه اغلب But for + بند کامل یا لِست با will می‌گذارند. آزمون پس از حرفِ اضافه اسم می‌خواهد و پس از lest شکلِ پایه یا should." },
      {
        kind: "exercise", exercise: {
          kind: "word_order", id: "en-c2-e010", skill: "grammar",
          promptFa: "کلمه‌ها را به ترتیب درست چینید (شرطِ حرفِ اضافه‌ای).",
          taskFa: "یعنی: «اگر مداخله‌ی تو نبود، معامله فرو می‌پوسید.»",
          words: ["But for", "your", "intervention", "the deal", "would have", "collapsed", "."],
          answer: "But for your intervention, the deal would have collapsed.",
          explanationFa: "بعدِ But for اسم می‌آید (your intervention) و جمله‌ی نتیجه ماضیِ شرطی (would have collapsed) می‌خواهد.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "error_detection", id: "en-c2-e011", skill: "grammar",
          promptFa: "بخش نادرست جمله را پیدا کنید.",
          sentence: "He spoke quietly lest anyone should complains about the noise.",
          options: ["He spoke", "quietly lest anyone", "should complains", "about the noise"],
          answerIndex: 2,
          correction: "should complain",
          explanationFa: "پس از lest، شکلِ پایه‌ی فعل می‌آید: should complain، نه should complains — همان منطقِ subjunctive.",
          correctedSentence: "He spoke quietly lest anyone should complain about the noise.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "fill_blank", id: "en-c2-e012", skill: "grammar",
          promptFa: "کلمه‌ی شرطیِ آغازگر را بنویسید (مگر اینکه تأخیری بیفتد).",
          sentence: "___ any last-minute changes, the launch goes ahead on Tuesday.",
          accepted: ["Barring"],
          hintFa: "مگر اینکه؛ جز در صورتِ",
          explanationFa: "barring + اسم یعنی «مگر اینکه» و در نثرِ رسمی جایگزینِ unless می‌شود: Barring any changes, ...",
        },
      },
    ],
  },
  {
    id: "en-c2-m1-l1", level: "C2", module: "en-c2-m1",
    title: { fa: "mandative subjunctive: it is imperative that he be…", en: "Mandative subjunctive: it is imperative that he be informed" },
    objectivesFa: ["بعد از افعالِ الزام (mandate, insist, require) شکلِ bare subjunctive را به‌کار ببرید", "قالب‌های It is imperative/incumbent that... را در نثرِ رسمی بسازید", "تفاوتِ subjunctive بریتانیایی و should را تشخیص دهید"],
    estMinutes: 15,
    vocabIds: ["en-c2-w017", "en-c2-w018", "en-c2-w019", "en-c2-w020"],
    elements: [
      { kind: "explain", titleFa: "قاعده: بعدِ الزام، فعلِ پایه", bodyFa: "وقتی بندِ اصلی الزام یا ضرورت را می‌گوید (mandate, insist, require, demand, propose و صفت‌هایی مثل imperative, essential, vital)، بندِ بعدی که با that شروع می‌شود فعلش را به شکلِ پایه می‌برد: The regulator mandates that every audit be published. در بریتانیا should را هم می‌پذیرند: that every audit should be published. در آمریکا شکلِ بدونِ should استانداردِ نثرِ رسمی است.", examples: [{ text: "It is imperative that the board be informed before the vote.", fa: "حیاتی است که پیش از رأی‌گیری هیئت‌مدیره مطلع شود." }, { text: "The judge insisted that the witness speak the truth.", fa: "قاضی اصرار داشت که شاهد راست بگوید." }, { text: "It is incumbent upon editors to disclose conflicts of interest.", fa: "بر دبیران لازم است تعارضِ منافع را افشا کنند." }], notesFa: ["در منفی، not می‌آید: It is essential that he not be disturbed.", "شکلِ گذشته هم subjunctive می‌ماند: They demanded that she resign.", "قالبِ ثابت: It is incumbent on/upon sb to do sth."] },
      { kind: "explain", titleFa: "در اسناد و مکاتبات: کجا الزام می‌سازیم؟", bodyFa: "در نامه‌های رسمی و قرارداد، این قالب اختیارِ شما را نشان می‌دهد: We would ask that the invoice be settled within thirty days مؤدبانه الزام می‌کند؛ The court enjoined the company from selling the assets الزامِ حقوقی است. در بریتانیا ممکن است بنویسند We ask that he should attend؛ هر دو درست‌اند اما سبک‌ها فرق دارند.", examples: [{ text: "We would ask that all guests be seated by 7 p.m.", fa: "خواهشمندیم همه‌ی مهمانان تا ساعت ۷ سرِ میز باشند." }, { text: "The court enjoined the company from selling the assets.", fa: "دادگاه شرکت را از فروشِ دارایی‌ها نهی کرد." }, { text: "The committee proposes that the deadline be extended by one week.", fa: "کمیته پیشنهاد می‌کند ضرب‌الاجل یک هفته تمدید شود." }], notesFa: ["در نامه‌های مؤدبانه، would ask that ... be... نرم‌ترین شکلِ الزام است.", "enjoin دو قالب دارد: enjoin sb from doing (نهی) و enjoin that + subjunctive (دستور)."] },
      { kind: "tip", textFa: "در CPE Use of English، بعد از insist/require/recommend همیشه گزینه‌ی be را ببینید و گزینه‌های is/are/will be را خط بزنید — این یکی از پرتکرارترین تله‌های سطح C2 است." },
      {
        kind: "exercise", exercise: {
          kind: "multiple_choice", id: "en-c2-e013", skill: "grammar",
          promptFa: "شکلِ درستِ فعل در بندِ الزام را انتخاب کنید.",
          question: "It is essential that every complaint ___ logged within 24 hours.",
          options: ["be", "is", "will be", "has been"],
          answerIndex: 0,
          explanationFa: "بعد از It is essential that، بندِ subjunctive می‌آید: that every complaint be logged — بدونِ s و بدونِ زمانِ آینده.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "translation", id: "en-c2-e014", skill: "writing",
          promptFa: "این جمله را به انگلیسی ترجمه کنید (از imperative و subjunctive استفاده کنید).",
          direction: "from_fa",
          source: "حیاتی است که هیئت‌مدیره پیش از رأی‌گیری مطلع شود.",
          accepted: ["It is imperative that the board be informed before the vote.", "It is imperative that the board be informed prior to the vote.", "It is essential that the board be informed before the vote."],
          explanationFa: "قالبِ It is imperative that + فاعل + be + قسمت سوم؛ فعلِ مطلع‌شدن در subjunctive به be informed می‌رسد.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "word_order", id: "en-c2-e015", skill: "grammar",
          promptFa: "کلمه‌ها را به ترتیب درست چینید (الزامِ نهادِ ناظر).",
          taskFa: "یعنی: «نهادِ ناظر مقرر می‌کند هر گزارش ماهانه ثبت شود.»",
          words: ["The", "regulator", "mandates", "that", "each", "report", "be", "filed", "monthly", "."],
          answer: "The regulator mandates that each report be filed monthly.",
          explanationFa: "mandate that + فاعل + be + قسمت سوم: be filed monthly — شکلِ subjunctive بعد از فعلِ الزام.",
        },
      },
    ],
  },
  {
    id: "en-c2-m1-l2", level: "C2", module: "en-c2-m1",
    title: { fa: "شرط‌های مخلوط و تفکرِ counterfactual", en: "Mixed conditionals and counterfactual thinking" },
    objectivesFa: ["شرطِ مخلوطِ گذشته‌→حال (If we had invested, we would be leaders now) را بسازید", "تفاوتِ پیش‌شرطِ گذشته و نتیجه‌ی زمانِ حال را در تحلیل به‌کار ببرید", "با hindsight و counterfactual، رخدادهای تاریخی را تحلیل کنید"],
    estMinutes: 15,
    vocabIds: ["en-c2-w021", "en-c2-w022", "en-c2-w023", "en-c2-w024"],
    elements: [
      { kind: "explain", titleFa: "چرا مخلوط؟ زمانِ شرط و زمانِ نتیجه فرق می‌کند", bodyFa: "شرطِ مخلوط وقتی می‌آید که علت در گذشته است و نتیجه حالا زنده است: If we had invested earlier (گذشته), we would be market leaders now (حال). نتیجه هم می‌تواند «حالِ کامل» شود: If she had taken the job, she would have been working here for five years by now. قاعده: زمانِ هر نیمه را مستقل انتخاب کنید، نه از جدولِ آماده.", examples: [{ text: "If we had piloted the scheme earlier, the council would save money now.", fa: "اگر طرح را زودتر آزمایش کرده بودیم، شورا حالا پول نجات می‌داد." }, { text: "Had the funding arrived a month earlier, two labs would be running today.", fa: "اگر بودجه یک ماه زودتر می‌رسید، امروز دو آزمایشگاه فعال بودند." }, { text: "If he weren't so cautious, he would have signed the contract last week.", fa: "اگر آن‌قدر محتاط نبود، قرارداد را هفته‌ی پیش امضا کرده بود." }], notesFa: ["در نیمه‌ی شرطِ خلافِ واقعِ حال، were می‌آید نه was: If he were more flexible.", "تحلیلِ سیاست و تاریخ پر از همین ساخت‌هاست: counterfactual analysis.", "خطای آزمونیِ کلاسیک: would have در نیمه‌ی شرط — فقط در نتیجه."] },
      { kind: "explain", titleFa: "hindsight و plausible: زبانِ تحلیلِ پس‌رخداد", bodyFa: "در تحلیلِ counterfactual دو واژه کلیدی‌اند: hindsight (دانشِ پسِ رخداد — in hindsight / with the benefit of hindsight) و plausible (باورپذیر در ظاهر). جمله‌ی حرفه‌ای تحلیل: In hindsight, the merger was the wrong call; still, her explanation is plausible — the timeline just doesn't fit. یعنی هم عقب‌نگاه دارید هم ادعا را قابل‌دفاع نگه می‌دارید.", examples: [{ text: "With the benefit of hindsight, we should have upgraded the servers years ago.", fa: "با دانشِ پسِ رخداد، باید سال‌ها پیش سرورها را ارتقا می‌دادیم." }, { text: "The historian offers a plausible counterfactual: had the bridge held, the war might have ended sooner.", fa: "تاریخ‌نگار یک شرطِ خلافِ واقعِ باورپذیر ارائه می‌کند: اگر پل مقاومت می‌کرد، جنگ شاید زودتر تمام می‌شد." }, { text: "It's purely hypothetical — no one has budgeted for it.", fa: "کاملاً فرضی است — برای آن بودجه‌ای بسته نشده." }], notesFa: ["hindsight bias می‌گوید پس از رخداد همه‌چیز بدیهی به‌نظر می‌رسد؛ در گزارش‌ها با این خطا مقابله کنید.", "plausible ≠ possible: اولی باورپذیریِ ظاهری است، دومی فقط امکانِ منطقی."] },
      { kind: "tip", textFa: "در انشای استدلالی، یک جمله‌ی counterfactual در پاراگرافِ دوم نمره‌ی Grammar را به سطحِ ۸ می‌برد: Had governments acted sooner, ... — اما هر انشا یک بار کافی است." },
      {
        kind: "exercise", exercise: {
          kind: "fill_blank", id: "en-c2-e016", skill: "grammar",
          promptFa: "عبارتِ عقب‌نگاهِ آغازگر را بنویسید.",
          sentence: "___, we should have upgraded the servers years ago.",
          accepted: ["In hindsight", "With hindsight", "With the benefit of hindsight"],
          hintFa: "دانشِ پسِ رخداد",
          explanationFa: "in hindsight / with the benefit of hindsight یعنی «با دانشِ پسِ رخداد» و آغازگرِ کلاسیکِ جمله‌های تجدیدنظرِ در تصمیم است.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "error_detection", id: "en-c2-e017", skill: "grammar",
          promptFa: "بخش نادرست جمله را پیدا کنید (شرطِ مخلوط).",
          sentence: "If we would have invested earlier, we would be market leaders now.",
          options: ["If we", "would have invested", "we would be", "market leaders now"],
          answerIndex: 1,
          correction: "had invested",
          explanationFa: "در نیمه‌ی شرطِ خلافِ واقعِ گذشته، would have نمی‌آید: If we had invested... — would فقط در نیمه‌ی نتیجه.",
          correctedSentence: "If we had invested earlier, we would be market leaders now.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "translation", id: "en-c2-e018", skill: "writing",
          promptFa: "این جمله‌ی counterfactual را به فارسی روان ترجمه کنید.",
          direction: "to_fa",
          source: "Had the funding arrived a month earlier, two labs would be running today.",
          accepted: ["اگر بودجه یک ماه زودتر رسیده بود، امروز دو آزمایشگاه در حالِ کار بودند.", "اگر بودجه یک ماه زودتر می‌رسید، امروز دو آزمایشگاه فعال بودند."],
          explanationFa: "شرطِ مخلوط: علتِ گذشته (رسیدنِ بودجه) و نتیجه‌ی حال (آزمایشگاه‌های فعالِ امروز) — در فارسی با «اگر ... می‌رسید/رسیده بود» و «حالا/امروز ... بودند».",
        },
      },
    ],
  },
  // ---- m2: Rhetorical devices ----
  {
    id: "en-c2-m2-l0", level: "C2", module: "en-c2-m2",
    title: { fa: "کم‌گویی و اغراق: litotes و understatement و hyperbole", en: "Understatement and hyperbole: litotes, understatement, hyperbole" },
    objectivesFa: ["ساختِ litotes (انکارِ نقیضِ مدعا) را در متن تشخیص دهید", "تفاوتِ understatement بریتانیایی و hyperbole را در تحلیلِ لحن به‌کار ببرید", "paradox را از contradictionِ ساده جدا کنید"],
    estMinutes: 15,
    vocabIds: ["en-c2-w025", "en-c2-w026", "en-c2-w027", "en-c2-w028"],
    elements: [
      { kind: "explain", titleFa: "litotes: تحسین با انکارِ کوچکی", bodyFa: "litotes می‌گوید: نمی‌خواهم بگویم عالی بود، پس نقیضِ کوچکی را انکار می‌کنم — no small achievement یعنی achievement بسیار بزرگ؛ not bad at all یعنی بسیار خوب. ساختِ دو بخشی دارد: not/no + صفتِ کوچک‌شده. در نثرِ رسمیِ بریتانیایی، تحسینِ مؤدبانه‌ی استاندارد همین است و تشخیصش در readingِ آزمون‌ها امتیازِ جدی است.", examples: [{ text: "Finishing the marathon was no small feat.", fa: "تمام‌کردنِ ماراتن دستاوردی کوچک نبود." }, { text: "The review called the paper 'not unimportant' — high praise by litotes.", fa: "داور مقاله را «بی‌اهمیت نبود» خواند — تحسینِ بالا با کم‌گوییِ دوپهلو." }, { text: "He was not a little surprised by the verdict.", fa: "از رأی چندان که شگفت‌زده نشد، شگفت‌زده شد." }], notesFa: ["فرمول: انکارِ نقیضِ مدعا — نه انکارِ خودِ مدعا.", "not a little surprised = بسیار شگفت‌زده؛ دامِ کلاسیکِ آزمون‌ها.", "تلفظِ انگلیسی: laɪˈtoʊtiːz «لایتوتیز»."] },
      { kind: "explain", titleFa: "understatement در برابر hyperbole: دو سرِ ترازو", bodyFa: "understatement واقعیت را کوچک‌تر از اندازه می‌گوید: Calling the hurricane 'a bit of weather'. hyperbole بزرگ‌تر: I've told you a thousand times. در فرهنگِ بریتانیایی، کم‌گویی نشانه‌ی خونسردی و حتی همدلی است (It's not the best news = خبری تلخ)؛ در تبلیغ و خطابه، اغراق ابزارِ جذب است. paradox هم تناقضِ ظاهریِ ژرف‌نماست: Less is more — نه contradictionِ ساده که فقط ناسازگار باشد.", examples: [{ text: "Calling the storm 'a bit breezy' is classic British understatement.", fa: "خواندنِ طوفان به‌عنوان «کمی هوای بادی» کم‌گوییِ تمام‌عیارِ بریتانیایی است." }, { text: "Saying the queue was 'a thousand years long' is hyperbole.", fa: "اینکه بگویید صف «هزار سال» بود، اغراق است." }, { text: "'Less is more' is a paradox that shaped modern design.", fa: "«کمتر بیشتر است» تناقضی است که طراحیِ مدرن را شکل داد." }], notesFa: ["در تحلیلِ متن بپرسید: فاصله‌ی ادعا با واقعیت به کدام سوست؟ به سمتِ کوچک = understatement، به سمتِ بزرگ = hyperbole.", "oxymoron جفت‌واژه‌ی فشرده است (deafening silence)؛ paradox جمله یا اندیشه‌ی تناقض‌نماست."] },
      { kind: "tip", textFa: "در Reading آزمون CPE وقتی می‌پرسد tone چیست، گزینه‌ی understated را جدی بگیرید؛ اگر متنِ انگلیسیِ بریتانیاییِ طعن‌آمیز دیدید، تقریباً همیشه پاسخِ درست understatement است، نه sarcasm." },
      {
        kind: "exercise", exercise: {
          kind: "multiple_choice", id: "en-c2-e019", skill: "reading",
          promptFa: "نامِ دستگاهِ بلاغیِ جمله را انتخاب کنید: «It was no small feat to finish the marathon.»",
          question: "'It was no small feat to finish the marathon' is an example of ___.",
          options: ["litotes", "hyperbole", "zeugma", "chiasmus"],
          answerIndex: 0,
          explanationFa: "انکارِ نقیضِ مدعا (no small feat = دستاوردِ بزرگ) تعریفِ litotes است؛ hyperbole بزرگ‌نماییِ مستقیم است.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "matching", id: "en-c2-e020", skill: "vocabulary",
          promptFa: "هر دستگاه را به تعریفش وصل کنید.",
          pairs: [{ a: "litotes", b: "انکارِ نقیضِ مدعا برای تحسین" }, { a: "understatement", b: "کوچک‌نماییِ عمدیِ واقعیت" }, { a: "hyperbole", b: "اغراق و بزرگ‌نماییِ بلاغی" }, { a: "paradox", b: "تناقضِ ظاهریِ ژرف‌نما" }],
          explanationFa: "محورِ تفکیک: جهتِ فاصله با واقعیت — کوچک‌سازِ انکاری (litotes)، کوچک‌سازِ ساده (understatement)، بزرگ‌ساز (hyperbole) و تناقض‌نمای ژرف (paradox).",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "fill_blank", id: "en-c2-e021", skill: "vocabulary",
          promptFa: "نامِ دستگاه را بنویسید: خواندنِ طوفان به‌عنوان «کمی هوای بادی».",
          sentence: "Calling the hurricane 'a bit of weather' is a textbook example of British ___.",
          accepted: ["understatement"],
          hintFa: "کوچک‌نماییِ عمدی",
          explanationFa: "کوچک‌نماییِ عمدیِ واقعیت برای طعنه یا خونسردی همان understatement است — امضای لحنِ بریتانیایی.",
        },
      },
    ],
  },
  {
    id: "en-c2-m2-l1", level: "C2", module: "en-c2-m2",
    title: { fa: "موازنه‌ی بلاغی: antithesis و tricolon و chiasmus", en: "Parallel structures: antithesis, tricolon, chiasmus" },
    objectivesFa: ["ساختارِ موازی با معنای متضاد (antithesis) را بسازید و تحلیل کنید", "الگوی سه‌گانه‌ی صعودی (tricolon) را در خطابه‌های معروف تشخیص دهید", "آینه‌سازیِ AB→BA (chiasmus) را از antithesis جدا کنید"],
    estMinutes: 15,
    vocabIds: ["en-c2-w029", "en-c2-w030", "en-c2-w031", "en-c2-w032"],
    elements: [
      { kind: "explain", titleFa: "antithesis و parallelism: قابِ موازی، محتوای متضاد", bodyFa: "parallelism یعنی تکرارِ ساختارِ دستوری؛ antithesis یعنی داخلِ همین قابِ موازی، دو معنای متضاد گذاشتن: To err is human; to forgive, divine. خطای رایجِ ویرایشی، شکستنِ موازنه است (faulty parallelism): she likes swimming, to run and cycling باید یکدست شود. در ویرایشِ نثرِ حرفه‌ای، بازسازیِ موازنه اولین کار است.", examples: [{ text: "To err is human; to forgive, divine.", fa: "خطا کارِ انسان است؛ آمرزیدن، کارِ خداوند." }, { text: "That's one small step for man, one giant leap for mankind.", fa: "یک گامِ کوچک برای انسان، جهشی بزرگ برای بشریت." }, { text: "She likes swimming, running and cycling — clean parallelism.", fa: "او شنا، دویدن و دوچرخه‌سواری را دوست دارد — موازنه‌ی تمیز." }], notesFa: ["در antithesis، عضوِ دوم اغلب فشرده‌تر است (ellipsis): to forgive, divine.", "خطای faulty parallelism در آزمون‌های Error Identification شکارِ همیشگی است."] },
      { kind: "explain", titleFa: "tricolon و chiasmus: ریتمِ سه و آینه‌ی دو", bodyFa: "tricolon سه عضوِ موازی با ریتمِ صعودی است: We came, we listened, we improved — و نمونه‌ی تاریخی: of the people, by the people, for the people. chiasmus نیمه‌ی دوم را آینه‌وار معکوس می‌کند (AB→BA): Ask not what your country can do for you — ask what you can do for your country. سه جذابیت دارد و دو تقاطع؛ با این دو نشانه به‌راحتی جدا می‌شوند.", examples: [{ text: "We came, we listened, we improved.", fa: "آمدیم، شنیدیم، بهتر شدیم." }, { text: "Government of the people, by the people, for the people.", fa: "حکومتی از آنِ مردم، به‌دستِ مردم، برایِ مردم." }, { text: "Ask not what your country can do for you — ask what you can do for your country.", fa: "مپرس کشورت برای تو چه می‌کند — بپرس تو برای کشورت چه می‌کنی." }], notesFa: ["عضوِ سومِ tricolon معمولاً طولانی‌تر است تا ریتم صعودی بماند.", "chiasmus از حرفِ یونانیِ خی (×) است؛ اغلب با antithesis همراه می‌شود.", "در تحلیلِ سخنرانی، اثرِ tricolon را «برجسته‌سازیِ نهایی» بنویسید."] },
      { kind: "tip", textFa: "در Writing آزمون‌ها یک tricolon کوتاه در نتیجه‌گیری قدرتِ ریتمیک می‌دهد: clear, fair, and achievable — اما بیش از یک بار، نقش‌بازی می‌شود." },
      {
        kind: "exercise", exercise: {
          kind: "word_order", id: "en-c2-e022", skill: "grammar",
          promptFa: "کلمه‌ها را به ترتیب درست چینید (tricolon با فاصله‌بندی).",
          taskFa: "یعنی: «آمدیم، شنیدیم، بهتر شدیم.»",
          words: ["We", "came", "we", "listened", "we", "improved", "."],
          answer: "We came, we listened, we improved.",
          explanationFa: "سه بندِ کوتاهِ موازی با ویرگول — الگوی tricolon؛ عضوها هم‌ساخت‌اند و ریتم صعودی دارد.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "translation", id: "en-c2-e023", skill: "writing",
          promptFa: "این antithesis معروف را به انگلیسی ترجمه کنید.",
          direction: "from_fa",
          source: "خطا کارِ انسان است و آمرزیدن، کارِ خداوند.",
          accepted: ["To err is human; to forgive is divine.", "To err is human, to forgive divine.", "To err is human; to forgive, divine."],
          explanationFa: "قالبِ کلاسیک: To err is human; to forgive (is), divine — موازنه‌ی دو نیمه با معنای متضاد.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "multiple_choice", id: "en-c2-e024", skill: "reading",
          promptFa: "نامِ دستگاهِ جمله‌ی مشهورِ کندی را انتخاب کنید.",
          question: "'Ask not what your country can do for you — ask what you can do for your country' is ___.",
          options: ["chiasmus", "litotes", "zeugma", "synecdoche"],
          answerIndex: 0,
          explanationFa: "نیمه‌ی دوم آینه‌ی معکوسِ نیمه‌ی اول است (AB→BA) — تعریفِ chiasmus؛ litotes انکارِ نقیض است و zeugma یوغِ دو متمم.",
        },
      },
    ],
  },
  {
    id: "en-c2-m2-l2", level: "C2", module: "en-c2-m2",
    title: { fa: "بازیِ معنا: zeugma و metonymy و synecdoche", en: "Playing with meaning: zeugma, metonymy, synecdoche" },
    objectivesFa: ["zeugma را در جمله‌های یک‌فعلِ دومتمم تشخیص دهید", "مرزِ metonymy (هم‌پیوندی) و synecdoche (جزء/کل) را تحلیل کنید", "euphemism را در متنِ اداری و خبری شناسایی و نقد کنید"],
    estMinutes: 15,
    vocabIds: ["en-c2-w033", "en-c2-w034", "en-c2-w035", "en-c2-w036"],
    elements: [
      { kind: "explain", titleFa: "zeugma: یک فعل، دو قربانی", bodyFa: "zeugma یک فعل را با دو متممِ ناهم‌سنخ می‌یوغد: She broke his car and his heart — یکی تحت‌اللفظی، یکی مجازی؛ نتیجه معمولاً طنزِ ظریف است. در تحلیلِ طنز نوشتاری، zeugma را با «تعلیقِ معنایی» توضیح دهید: شنونده تا متممِ دوم صبر می‌کند تا معنای فعل جابه‌جا شود.", examples: [{ text: "She broke his car and his heart.", fa: "ماشینش را شکست و دلش را." }, { text: "He left in a hurry and in disgrace.", fa: "با عجله و با رسوایی رفت." }, { text: "The committee lost its quorum and its patience.", fa: "کمیته هم‌آرا و حوصله‌اش را از دست داد." }], notesFa: ["تلفظ: ˈzuːɡmə «زاوگما»؛ از یونانیِ «بند/یوغ».", "اگر دو متمم هم‌سنخ باشند (left in a hurry and in tears)، سکوتِ طنز جای خود را به نثرِ عادی می‌دهد."] },
      { kind: "explain", titleFa: "metonymy و synecdoche: مجازِ رابطه‌دار و جزءِ نمایانگر", bodyFa: "metonymy چیزی هم‌پیوند را جایگزین می‌کند: The Crown decided (تاج = نهادِ سلطنت)، the pen is mightier than the sword (قلم = نوشتار). synecdoche جزء را به‌جای کل (یا برعکس) می‌نشیند: All hands on deck (دست = دریانورد)، new faces (چهره = آدمِ تازه). آزمونِ عملی: آیا رابطه «هم‌پیوندی» است؟ metonymy. آیا رابطه «جزء از کل» است؟ synecdoche.", examples: [{ text: "'The Crown decided' — the institution stands for the people.", fa: "«تاج تصمیم گرفت» — نهاد به‌جای آدم‌ها." }, { text: "'All hands on deck' — hands for the sailors themselves.", fa: "«همه‌ی دست‌ها روی عرشه» — دست به‌جای دریانورد." }, { text: "Silicon Valley wants tougher regulation.", fa: "وادیِ سیلیکون مقرراتِ سخت‌گیرانه می‌خواهد." }], notesFa: ["synecdoche را می‌توان گونه‌ای خاص از metonymy دانست؛ در آزمون، جهتِ رابطه (جزء/کل) ملاکِ گزینه است.", "euphemism جور دیگری از جابه‌جایی است: جایگزینیِ تلخ با ملایم (passed away برای died) — در اداری‌نویسی نقدش کنید."] },
      { kind: "tip", textFa: "در Readingِ آزمون‌ها، وقتی گزینه‌هایی مثل synecdoche و metonymy با هم می‌آیند، رابطه را بسنجید: جزء/کل؟ synecdoche. هم‌پیوندی نهاد و آدم‌ها؟ metonymy — همین یک پرسش، نیم‌نمره است." },
      {
        kind: "exercise", exercise: {
          kind: "dialogue_complete", id: "en-c2-e025", skill: "reading",
          promptFa: "گفت‌وگوی تحلیلِ متن را کامل کنید (گزینه‌ی درست برای جای خالی).",
          dialogue: [
            { speaker: "Tutor", text: "Look at this line: 'She broke his car and his heart.'" },
            { speaker: "Student", text: "One verb, two very different objects — is that ___?" },
          ],
          blankIndex: 1,
          options: ["zeugma", "metonymy", "litotes", "hyperbole"],
          answerIndex: 0,
          explanationFa: "یک فعلِ یوغ‌شده با دو متممِ ناهم‌سنخ (شیء و احساس) دقیقاً zeugma است.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "multiple_choice", id: "en-c2-e026", skill: "reading",
          promptFa: "نامِ دستگاهِ عبارتِ دریایی را انتخاب کنید.",
          question: "'All hands on deck' — hands standing for the sailors — is ___.",
          options: ["synecdoche", "chiasmus", "antithesis", "hyperbole"],
          answerIndex: 0,
          explanationFa: "جزء (دست) به‌جای کل (دریانورد) — تعریفِ synecdoche؛ بقیه‌ی گزینه‌ها با جزء/کل کاری ندارند.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "fill_blank", id: "en-c2-e027", skill: "vocabulary",
          promptFa: "نامِ دستگاه را بنویسید: «تاج تصمیم گرفت».",
          sentence: "'The Crown has decided' uses ___ : an institution standing in for its people.",
          accepted: ["metonymy"],
          hintFa: "مجازِ هم‌پیوند",
          explanationFa: "رابطه‌ی هم‌پیوندی (تاج و سلطنت) جایگزینِ خودِ چیز می‌شود — metonymy؛ جزء/کل نیست.",
        },
      },
    ],
  },
  // ---- m3: Elite academic writing ----
  {
    id: "en-c2-m3-l0", level: "C2", module: "en-c2-m3",
    title: { fa: "کالبدشکافیِ مقاله‌ی ژورنالی", en: "Inside the journal article" },
    objectivesFa: ["آناتومیِ مقاله را از abstract تا references توصیف کنید", "corroborate را برای تأییدِ مستقل و substantiate را برای مستندسازیِ ادعا به‌کار ببرید", "در نثرِ آکادمیک، ادعا و پشتوانه را با هم‌نشینی‌های درست جفت کنید"],
    estMinutes: 15,
    vocabIds: ["en-c2-w037", "en-c2-w038", "en-c2-w039", "en-c2-w040"],
    elements: [
      { kind: "explain", titleFa: "آناتومیِ مقاله: از چکیده تا مراجع", bodyFa: "یک مقاله‌ی استاندارد: abstract (شکاف، روش، یافته در ~۲۰۰ کلمه)، introduction (شکاف را delineate می‌کند)، methods، results، discussion، references. زبانِ هر بخش لحنِ خودش را دارد: در abstract فعلِ اول‌شخص مجاز است (We propose...)؛ در results بی‌جان و داده‌محور می‌نویسید؛ در discussion ادعا را با hedging مستند می‌کنید.", examples: [{ text: "Your abstract must state the gap, the method and the finding in 200 words.", fa: "چکیده باید در ۲۰۰ کلمه شکاف، روش و یافته را بگوید." }, { text: "The paper survived three rounds of peer review.", fa: "مقاله از سه دورِ داوریِ همتا گذشت." }, { text: "Section 2 situates the study within the existing literature.", fa: "بخشِ دو پژوهش را در ادبیاتِ موجود جای‌گذاری می‌کند." }], notesFa: ["abstract اسمِ شمارشی است: an abstract؛ صفتِ abstract (انتزاعی) معنای جدا دارد.", "در نقشِ صفت، خط‌تیره می‌گیرد: peer-reviewed journal.", "قراردادِ IMRaD (Introduction–Methods–Results–and–Discussion) را برای مقالاتِ تجربی بدانید."] },
      { kind: "explain", titleFa: "دو فعلِ پشتوانه: corroborate و substantiate", bodyFa: "در نثرِ آکادمیک این دو را با دقت انتخاب کنید: corroborate یعنی تأییدِ از مسیرِ مستقل — a second dataset corroborates the pattern؛ substantiate یعنی به ادعا پشتوانه دادن — substantiate the claim with citations. جمله‌ی داورِ سخت‌گیر: The claim is bold; can you substantiate it? پاسخِ حرفه‌ای: Two independent replications corroborate the effect.", examples: [{ text: "A second dataset corroborates the pattern.", fa: "مجموعه‌داده‌ی دوم همین الگو را تأییدِ مستقل می‌کند." }, { text: "The claim is bold; can you substantiate it with citations?", fa: "ادعا جسورانه است؛ می‌توانید با ارجاع مستندش کنید؟" }, { text: "Field interviews corroborate the survey findings.", fa: "مصاحبه‌های میدانی یافته‌های پیمایش را تأییدِ مستقل می‌کند." }], notesFa: ["corroborate ≠ confirm: اولی منبعِ مستقل می‌خواهد، دومی فقط موافقت است.", "substantiate a claim/accusation در پاسخ به داور پرمصرف است."] },
      { kind: "tip", textFa: "در Writing آکادمیک (مثل بخشِ Writing آزمون‌ها)، هر ادعا را با یک substantiate ببندید: claim + citation در همان جمله. داورِ سطح ۸+ دنبالِ همین جفتِ ادعا-شاهد است." },
      {
        kind: "exercise", exercise: {
          kind: "multiple_choice", id: "en-c2-e028", skill: "vocabulary",
          promptFa: "فعلِ تأییدِ مستقل را انتخاب کنید.",
          question: "An independent dataset reaching the same result ___ the findings.",
          options: ["corroborates", "refutes", "conjectures", "stipulates"],
          answerIndex: 0,
          explanationFa: "تأییدِ از مسیرِ مستقل = corroborate؛ refute رد می‌کند، conjecture حدس می‌زند و stipulate در قرارداد شرط می‌بندد.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "fill_blank", id: "en-c2-e029", skill: "vocabulary",
          promptFa: "واژه‌ی بخشِ آغازینِ مقاله را بنویسید.",
          sentence: "State the gap, the method and the finding in your ___, in about 200 words.",
          accepted: ["abstract"],
          hintFa: "چکیده",
          explanationFa: "چکیده‌ی مقاله abstract است و فرمولِ استانداردش: gap + method + finding.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "translation", id: "en-c2-e030", skill: "reading",
          promptFa: "این جمله‌ی آکادمیک را به فارسی روان ترجمه کنید.",
          direction: "to_fa",
          source: "A second dataset corroborates the pattern.",
          accepted: ["داده‌ی دوم همین الگو را تأییدِ مستقل می‌کند.", "مجموعه‌داده‌ی دوم این الگو را هم‌سنگ تأیید می‌کند."],
          explanationFa: "corroborate یعنی تأیید از مسیرِ دیگر؛ در فارسی «تأییدِ مستقل» یا «هم‌سنگ تأیید کردن» ظرافتش را نگه می‌دارد.",
        },
      },
    ],
  },
  {
    id: "en-c2-m3-l1", level: "C2", module: "en-c2-m3",
    title: { fa: "پاسخِ به داور: نامه‌ی rejoinder", en: "Responding to reviewers: the rejoinder" },
    objectivesFa: ["ساختارِ نامه‌ی پاسخ به داور را به‌کار ببرید: نقلِ نقد، پذیرش، اصلاح", "caveat را برای اعلامِ محدودیت و discrepancy را برای ناهمخوانیِ داده به‌کار ببرید", "با rectify و rejoinder، لحنِ مستدل و مؤدبانه بسازید"],
    estMinutes: 15,
    vocabIds: ["en-c2-w041", "en-c2-w042", "en-c2-w043", "en-c2-w044"],
    elements: [
      { kind: "explain", titleFa: "معماریِ نامه‌ی پاسخ", bodyFa: "فرمولِ موفق: (۱) نقلِ verbatimِ نقدِ داور؛ (۲) پاسخِ سه‌ضرب: acknowledge (پذیرشِ درست‌بودن)، act (اصلاحِ انجام‌شده)، evidence (نشانه). جمله‌های طلایی: We thank the reviewer for this careful observation. The discrepancy arose from... We have rectified the error and re-ran the analysis. لحن همیشه مستدل است، نه دفاعی؛ داور شریکِ بهبود است نه دشمن.", examples: [{ text: "One caveat: the sample covers only public universities.", fa: "یک قیدِ احتیاط: نمونه فقط دانشگاه‌های دولتی را پوشش می‌دهد." }, { text: "The discrepancy between the two tables arose from an outdated script.", fa: "ناهمخوانیِ دو جدول از یک اسکریپتِ قدیمی بود." }, { text: "Our rejoinder addresses each of the reviewer's four objections.", fa: "جوابیه‌ی ما به هر چهار اعتراضِ داور پاسخ می‌دهد." }], notesFa: ["caveat زدن نشانه‌ی صداقتِ علمی است؛ پنهان‌کردنِ محدودیت، بوی دفاعِ ضعیف می‌دهد.", "discrepancy ناسازگاریِ دو داده است، نه error؛ در نامه، منشأ discrepancy را بگویید.", "rectify رسمی‌تر از fix: rectify the error/the situation."] },
      { kind: "explain", titleFa: "لحنِ مستدل: از معذرت‌خواهی تا مستندسازی", bodyFa: "در C2، لحنِ نامه‌ی پاسخ را با افعالِ دقیق کنترل می‌کنید: پذیرشِ نرم با We accept that...؛ اصلاحِ شفاف با We have rectified...؛ مستندسازی با As Table 3 now shows...؛ و اختلافِ موجه با respectfully و در ادامه شاهد. جمله‌ی Rejoinder حرفه‌ای هرگز نمی‌گوید the reviewer is wrong؛ می‌گوید We respectfully disagree, for two reasons.", examples: [{ text: "We respectfully disagree on this point, for two reasons.", fa: "در این نقطه با احترام مخالفیم، به دو دلیل." }, { text: "We have rectified the typo and re-run the analysis; results are unchanged.", fa: "غلط را اصلاح و تحلیل را دوباره اجرا کردیم؛ نتایج بی‌تغییر است." }, { text: "The revised text now addresses the reviewer's concern in §3.2.", fa: "متنِ اصلاح‌شده حالا در §۳.۲ نگرانیِ داور را پاسخ می‌دهد." }], notesFa: ["هرگز نقد را نقل نکنید بدونِ quote دقیق — متنِ کامل‌ترِ داور را ببینید.", "پایانِ استاندارد: We hope the revisions now meet the standard for publication."] },
      { kind: "tip", textFa: "در آزمون‌های نوشتاریِ آکادمیک، تمرینِ «پاسخ به نقد» را با همین سه‌ضربِ acknowledge–act–evidence بنویسید؛ ساختارش در هر سطحی از IELTS Task 2 هم امتیاز می‌آورد." },
      {
        kind: "exercise", exercise: {
          kind: "matching", id: "en-c2-e031", skill: "vocabulary",
          promptFa: "هر واژه‌ی نامه‌ی داوری را به معنی‌اش وصل کنید.",
          pairs: [{ a: "caveat", b: "قیدِ احتیاط" }, { a: "discrepancy", b: "ناهمخوانیِ دو داده" }, { a: "rectify", b: "اصلاح کردن" }, { a: "rejoinder", b: "پاسخِ دوباره به نقد؛ جوابیه" }],
          explanationFa: "چهار واژه‌ی کلیدیِ پاسخ به داور: محدودیت را با caveat اعلام، ناهمخوانی را با discrepancy نام‌گذاری، خطا را rectify کن و کلِ پاسخ rejoinder است.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "translation", id: "en-c2-e032", skill: "writing",
          promptFa: "این جمله را به انگلیسی ترجمه کنید (با caveat شروع کنید).",
          direction: "from_fa",
          source: "یک قیدِ احتیاط: نمونه فقط دانشگاه‌های دولتی را پوشش می‌دهد.",
          accepted: ["One caveat: the sample covers only public universities.", "One caveat: the sample only covers public universities."],
          explanationFa: "قالبِ استانداردِ اعلامِ محدودیت: One caveat: + توضیح — آغازِ مؤدبانه و صادقانه در پاسخ به داور.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "error_detection", id: "en-c2-e033", skill: "grammar",
          promptFa: "بخش نادرست جمله را پیدا کنید.",
          sentence: "We rectify the discrepancy and resubmitted the manuscript.",
          options: ["We", "rectify", "the discrepancy", "and resubmitted"],
          answerIndex: 1,
          correction: "rectified",
          explanationFa: "دو فعلِ با هماهنگیِ زمان: rectified ... and resubmitted ... — فعلِ اول هم باید گذشته باشد.",
          correctedSentence: "We rectified the discrepancy and resubmitted the manuscript.",
        },
      },
    ],
  },
  {
    id: "en-c2-m3-l2", level: "C2", module: "en-c2-m3",
    title: { fa: "چکیده‌ی کنفرانس و نامه‌ی به سردبیر", en: "Conference abstracts and cover letters" },
    objectivesFa: ["چکیده‌ی کنفرانس را با فرمولِ شکاف-روش-یافته-پیامد بنویسید", "delineate و synthesize را در معرفیِ دامنه و ترکیبِ یافته‌ها به‌کار ببرید", "نامه‌ی به سردبیر را با جملاتِ situate و juxtapose حرفه‌ای کنید"],
    estMinutes: 15,
    vocabIds: ["en-c2-w045", "en-c2-w046", "en-c2-w047", "en-c2-w048"],
    elements: [
      { kind: "explain", titleFa: "چکیده‌ی ۲۰۰ کلمه‌ای: چهار جمله‌ی طلایی", bodyFa: "فرمولِ چکیده‌ی کنفرانسی: (۱) شکاف: While X has been studied extensively, Y remains underexplored؛ (۲) روش: This study delineates the boundaries of...؛ (۳) یافته: Our results synthesize forty studies into one model؛ (۴) پیامد: The findings suggest... هر جمله یک کار، بدونِ ارجاع و بدونِ جداول. در پایان کلماتِ کلیدی می‌آید.", examples: [{ text: "Section 2 delineates the scope of the study.", fa: "بخشِ دو دامنه‌ی پژوهش را ترسیم می‌کند." }, { text: "The final chapter synthesizes forty studies into one model.", fa: "فصلِ پایانی چهل پژوهش را در یک مدل ترکیب می‌کند." }, { text: "This paper situates the debate within comparative education research.", fa: "این مقاله مناقشه را در پژوهشِ آموزشِ تطبیقی جای‌گذاری می‌کند." }], notesFa: ["delineate دقیق‌تر از describe است: مرزها را می‌کشد.", "مرزِ synthesize و summarize: یکی کلِ تازه می‌سازد، دیگری فشرده می‌کند.", "املاِ بریتانیایی synthesise هم درست است؛ با ژورنالِ مقصد یکدست باشید."] },
      { kind: "explain", titleFa: "نامه‌ی به سردبیر: pitch در سه پاراگراف", bodyFa: "cover letter به سردبیر سه کار می‌کند: (۱) situate — می‌گوید مقاله در کدام گفت‌وگوی علمی می‌نشیند؛ (۲) juxtapose — می‌گوید با کدام رقیب/هم‌تا فرق دارد؛ (۳) fit — چرا برای این ژورنال. جمله‌ی الگو: We situate our contribution at the intersection of A and B, juxtaposing two national datasets to show what single-country studies cannot.", examples: [{ text: "We situate our contribution at the intersection of migration and labor economics.", fa: "سهم‌مان را در تقاطعِ مهاجرت و اقتصادِ کار جای‌گذاری می‌کنیم." }, { text: "The essay juxtaposes two national curricula to reveal hidden assumptions.", fa: "مقاله دو برنامه‌ی درسیِ ملی را برای آشکارسازیِ پیش‌فرض‌ها کنار هم می‌نهد." }, { text: "The study addresses the gap that Dr. Ahmed's recent review delineates.", fa: "این پژوهش همان شکافی را پاسخ می‌دهد که مرورِ اخیرِ دکتر احمد ترسیم کرده است." }], notesFa: ["در cover letter از داورها اسم نبرید؛ بی‌طرفیِ داوری حفظ می‌شود.", "جمله‌ی juxtapose X with/and Y برای تأکیدِ بر کنتراست است، نه شباهت."] },
      { kind: "tip", textFa: "برای IELTS ۸+، تمرینِ چکیده‌ی ۲۰۰ کلمه‌ای همان تمرینِ خلاصه‌نویسیِ داوِرست‌پسند است: یک جمله‌ی شکاف، یک روش، یک یافته — همین سه‌ضربِ ساده‌شده." },
      {
        kind: "exercise", exercise: {
          kind: "fill_blank", id: "en-c2-e034", skill: "vocabulary",
          promptFa: "فعلِ ترسیمِ مرزهای دامنه را بنویسید.",
          sentence: "Section 2 ___ the boundaries of the study and rules out adjacent questions.",
          accepted: ["delineates"],
          hintFa: "مرزها را دقیق می‌کشد",
          explanationFa: "delineate مرزِ دامنه را ترسیم می‌کند: delineate the boundaries/scope؛ فعلِ سوم‌شخص با s.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "word_order", id: "en-c2-e035", skill: "grammar",
          promptFa: "کلمه‌ها را به ترتیب درست چینید (جمله‌ی ترکیبِ یافته‌ها).",
          taskFa: "یعنی: «فصلِ پایانی یافته‌ها را در یک مدلِ واحد ترکیب می‌کند.»",
          words: ["The", "final", "chapter", "synthesizes", "the", "findings", "into", "a", "single", "model", "."],
          answer: "The final chapter synthesizes the findings into a single model.",
          explanationFa: "الگوی synthesize X into Y: ترکیبِ چند یافته در یک کلِ تازه؛ ترتیبِ فاعل-فعل-مفعول-into-نتیجه.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "multiple_choice", id: "en-c2-e036", skill: "grammar",
          promptFa: "حرفِ اضافه‌ی درست را انتخاب کنید (جای‌گذاری در ادبیات).",
          question: "Situate your argument ___ the existing literature before claiming novelty.",
          options: ["within", "on", "into", "among"],
          answerIndex: 0,
          explanationFa: "قالبِ استاندارد: situate something within the literature — جای‌گذاری درونِ نقشه‌ی دانش.",
        },
      },
    ],
  },
  // ---- m4: Media deep-dive ----
  {
    id: "en-c2-m4-l0", level: "C2", module: "en-c2-m4",
    title: { fa: "satire و parody: مرزِ هنر و هجو", en: "Satire and parody: where art meets attack" },
    objectivesFa: ["تفاوتِ satire (هجای اصلاح‌جو) و parody (تقلیدِ شکل) را تحلیل کنید", "لحنِ lampoon را در نقدِ رسانه‌ای تشخیص دهید", "caricature را هم‌به‌عنوان تصویر و هم‌به‌عنوان اغراقِ شخصیت به‌کار ببرید"],
    estMinutes: 15,
    vocabIds: ["en-c2-w049", "en-c2-w050", "en-c2-w051", "en-c2-w052"],
    elements: [
      { kind: "explain", titleFa: "دو عمودِ طنز: هدف و شکل", bodyFa: "دو محور طنز نوشتاری را جدا کنید: satire به هدف می‌کوبد (قدرت، ریاکاری) تا اصلاح کند؛ parody از شکلِ یک اثر تقلید می‌کند تا شناسا باشد. یک کار می‌تواند هر دو باشد: اسکچی که قالبِ خبرِ شب را تقلید می‌کند (parody) تا سیاست‌مدار را بخنداند (satire). در تحلیلِ متن، اول بپرسید «چه چیزی را تقلید می‌کند؟»، بعد «چه کسی را می‌کوبد؟».", examples: [{ text: "The show's satire of the summit went viral.", fa: "هجوی این برنامه به نشستِ سران وایرال شد." }, { text: "The sketch is a parody of the nightly news format.", fa: "اسکچ، تقلیدی طنزآمیز از قالبِ خبرِ شب است." }, { text: "Swift's satire targets not poverty itself but the indifference of the rich.", fa: "هجویِ سویفت نه فقر بلکه بی‌تفاوتیِ ثروتمندان را نشانه می‌گیرد." }], notesFa: ["satire صفتش satirical است؛ در نقدِ ادبی، سنتِ Swift و Voltaire را با همین واژه می‌خوانند.", "parody فعل هم هست: parody the genre."] },
      { kind: "explain", titleFa: "lampoon و caricature: شدتِ حمله و یک‌بعدی‌سازی", bodyFa: "lampoon فعلِ حمله‌ی بی‌رحمانه است — تندتر از mock و نزدیک به diatribe در شدت. caricature دو کاربرد دارد: تصویرِ اغراق‌شده (کاریکاتورِ روزنامه) و استعاره‌ی یک‌بعدی‌سازیِ شخصیت یا دیدگاه: The villain is a caricature of a corporate lawyer. در نقدِ رسانه، هشدارِ حرفه‌ای این است: استدلالِ رقیب را caricature نکنید — strawman همان جرمِ بلاغی است.", examples: [{ text: "The column lampooned the mayor's traffic plan.", fa: "ستون، طرحِ ترافیکی شهردار را بی‌رحمانه هجو کرد." }, { text: "The villain is a caricature of a corporate lawyer.", fa: "شرورِ داستان کاریکاتوری از وکیلِ شرکت‌هاست." }, { text: "Critics accused the op-ed of caricaturing the reform as a total ban.", fa: "منتقدان گفتند مقاله، اصلاح را به‌شکلِ ممنوعیتِ کامل اغراق کرده است." }], notesFa: ["a savage lampoon در نقدِ نشریاتِ طنز قالبِ ثابت است.", "caricature فعل هم هست: caricatured as a villain.", "در بحثِ منصفانه، استدلالِ رقیب را با steelmanning (قوی‌ترین شکلش) پاسخ دهید نه caricature."] },
      { kind: "dialogue", titleFa: "تحلیلِ یک اسکچ", situationFa: "دبیر و دستیارش یک اسکچِ تلویزیونی را از نظرِ ژانرِ طنز تحلیل می‌کنند.", lines: [{ speaker: "Editor", text: "The sketch copies our studio set, our music, even my hand gestures.", fa: "اسکچ همان دکورِ استودیو، همان موسیقی و حتی حرکتِ دستِ من را کپی کرده است." }, { speaker: "Assistant", text: "So the parody part is airtight — the format is unmistakable.", fa: "پس بخشِ تقلیدِ شکل کامل است — قالب بی‌ابهام است." }, { speaker: "Editor", text: "But the target is the minister's press conference, not us.", fa: "اما هدفش نشستِ خبریِ وزیر است، نه ما." }, { speaker: "Assistant", text: "Then it's satire too — and it lampoons the spin more than the person.", fa: "پس هجو هم هست — و بیشتر چرخشِ روایت را می‌کوبد تا خودِ شخص را." }, { speaker: "Editor", text: "Good analysis. Write it up; readers love a clean taxonomy.", fa: "تحلیلِ خوب است. بنویس؛ خواننده‌ها رده‌بندیِ تمیز را دوست دارند." }] },
      { kind: "tip", textFa: "در Reading آزمون‌ها اگر متن از satirical tone حرف زد، گزینه‌هایی با mock/criticize را بسنجید: satire همیشه هدفِ اصلاح دارد؛ نقدِ صِرف کافی نیست." },
      {
        kind: "exercise", exercise: {
          kind: "multiple_choice", id: "en-c2-e037", skill: "reading",
          promptFa: "ژانرِ درست را انتخاب کنید (تقلیدِ قالبِ خبر برای خنداندن).",
          question: "A late-night show that imitates the news format to mock it is a ___ of television journalism.",
          options: ["parody", "censorship", "plagiarism", "biography"],
          answerIndex: 0,
          explanationFa: "تقلیدِ طنزآمیزِ شکلِ یک اثر = parody؛ censorship سانسور است و plagiarism سرقتِ بی‌طنز.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "dialogue_complete", id: "en-c2-e038", skill: "reading",
          promptFa: "گفت‌وگوی تحلیلِ طنز را کامل کنید.",
          dialogue: [
            { speaker: "Editor", text: "The sketch copies our studio set exactly." },
            { speaker: "Reviewer", text: "Then it's a ___ of the news format, aimed at the politician, not at you." },
          ],
          blankIndex: 1,
          options: ["parody", "lampoon", "caricature", "diatribe"],
          answerIndex: 0,
          explanationFa: "تقلیدِ شکل = parody؛ lampoon حمله‌ی نوشتاری، caricature اغراقِ شخصیت و diatribe خطابه‌ی پرخاش است.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "fill_blank", id: "en-c2-e039", skill: "vocabulary",
          promptFa: "فعلِ هجویِ تند را در گذشته بنویسید.",
          sentence: "The column ___ the mayor's traffic plan with brutal wit.",
          accepted: ["lampooned"],
          hintFa: "هجوِ بی‌رحمانه",
          explanationFa: "lampoon فعلِ حمله‌ی طنزآمیزِ تند است؛ در گذشته: lampooned.",
        },
      },
    ],
  },
  {
    id: "en-c2-m4-l1", level: "C2", module: "en-c2-m4",
    title: { fa: "تحلیلِ framing: spin و agenda و sound bite", en: "Framing analysis: spin, agenda, sound bites" },
    objectivesFa: ["spin را به‌عنوان چرخشِ روایتِ یکسان روی اعداد تحلیل کنید", "agenda-setting را در انتخابِ تیتر و ترتیبِ خبر تشخیص دهید", "اثرِ sound bite را در کوتاه‌شدنِ موضع به تحلیل بگذارید"],
    estMinutes: 15,
    vocabIds: ["en-c2-w053", "en-c2-w054", "en-c2-w055", "en-c2-w056"],
    elements: [
      { kind: "explain", titleFa: "spin: همان عدد، روایتِ دیگر", bodyFa: "spin یعنی چرخشِ روایت بدونِ دروغ: هر دو حزب روی اعدادِ یکسان چرخشِ خودشان را می‌زنند. ابزارهایش: انتخابِ مخرجِ کسر (record job growth در برابر slowest recovery since...), قابِ زمانی، و قهرمان‌سازی. تحلیل‌گرِ حرفه‌ای spin را با این سؤال می‌گیرد: با کدام عدد همین جمله خلافِ جهت می‌خواند؟", examples: [{ text: "Both parties put their own spin on the same numbers.", fa: "هر دو حزب روی اعدادِ یکسان چرخشِ روایتِ خودشان را می‌زنند." }, { text: "Unemployment fell by one point — or, in the opposition's framing, rose to its highest in a decade.", fa: "بیکاری یک واحد افت کرد — یا در قابِ مخالف، به بالاترینِ یک دهه رسید." }, { text: "The spin doctor turned a Cabinet split into a 'healthy debate'.", fa: "متخصصِ چرخش، اختلافِ کابینت را «مناظره‌ی سالم» کرد." }], notesFa: ["spin doctor متخصصِ چرخشِ روایت است؛ در گزارش‌ها توصیفِ نقش است نه توهین.", "put a spin on something قالبِ پرمصرف است."] },
      { kind: "explain", titleFa: "agenda و sound bite: انتخابِ موضوع و بریدنِ موضع", bodyFa: "agenda-setting می‌گوید رسانه شاید حکم ندهد، اما تعیین می‌کند به چه فکر کنیم: انتخابِ تیتر و ترتیبِ خبر خودش یک قاب است. sound bite یعنی جمله‌ی بریده‌ی چندثانیه‌ای؛ موضعِ سه‌پاراگرافی وزیر ممکن است فقط نیمه‌اش پخش شود. جمله‌ی طلاییِ تحلیل: Question the agenda before you quote the source — and always ask what the cut removed.", examples: [{ text: "Question the agenda before you quote the source.", fa: "پیش از نقل از منبع، از دستورِ پنهانش بپرس." }, { text: "The minister's sound bite ran on every channel — with the caveat cut out.", fa: "جمله‌ی بریده‌ی وزیر در همه‌ی شبکه‌ها رفت — قیدِ احتیاطش حذف شده بود." }, { text: "By leading with the protest, the bulletin editorialized the budget story.", fa: "با آغاز از تجمع، بولتن خبرِ بودجه را قابِ اعتراضی گرفت." }], notesFa: ["editorialize در متنِ خبری یعنی نظر دادن؛ op-ed فضای مجازِ نظر است.", "sound bite در املاِ بریتانیایی soundbite هم می‌آید.", "تحلیلِ framing از سه سؤال شروع می‌شود: چه‌کسی گفت، چه حذف شد، چه سودی دارد؟"] },
      { kind: "tip", textFa: "در Reading، وقتی گزینه‌ای با framing و گزینه‌ای با lying می‌آید، framing را انتخاب کنید: چارچوب‌بندی انتخابِ قاب است، نه جعلِ واقعیت — این تمایز خودش سؤالِ آزمون است." },
      {
        kind: "exercise", exercise: {
          kind: "matching", id: "en-c2-e040", skill: "vocabulary",
          promptFa: "هر واژه‌ی تحلیلِ رسانه را به معنی‌اش وصل کنید.",
          pairs: [{ a: "spin", b: "چرخشِ روایت به سودِ خود" }, { a: "agenda", b: "دستورِ پنهان؛ اولویتِ پشت‌پرده" }, { a: "sound bite", b: "جمله‌ی کوتاهِ بریده‌شده برای خبر" }, { a: "editorialize", b: "در متنِ خبری نظر دادن" }],
          explanationFa: "چهار مفهومِ سواد رسانه‌ای: چرخش (spin)، اولویت‌سازی (agenda)، برشِ موضع (sound bite) و ورودِ نظر به خبر (editorialize).",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "fill_blank", id: "en-c2-e041", skill: "vocabulary",
          promptFa: "فعلِ ورودِ نظر به خبر را بنویسید.",
          sentence: "Report the facts and attribute the opinions — don't ___ in the final paragraph.",
          accepted: ["editorialize", "editorialise"],
          hintFa: "نظر دادن در متنِ خبری",
          explanationFa: "در گزارشِ خبری، نظر فقط در صفحه‌ی opinion مجاز است؛ ورودِ آن به متنِ خبر editorialize نام دارد.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "translation", id: "en-c2-e042", skill: "reading",
          promptFa: "این جمله را به فارسی روان ترجمه کنید.",
          direction: "to_fa",
          source: "Both parties put their own spin on the same numbers.",
          accepted: ["هر دو حزب روی اعدادِ یکسان چرخشِ روایتِ خودشان را می‌زنند.", "هر دو جناح همان اعداد را به سودِ خود تعبیر می‌کنند."],
          explanationFa: "spin یعنی چرخشِ روایت؛ در فارسی «چرخشِ روایت» یا «تعبیرِ سودمند» ظرافتش را می‌رساند — نه «دروغ».",
        },
      },
    ],
  },
  {
    id: "en-c2-m4-l2", level: "C2", module: "en-c2-m4",
    title: { fa: "زبانِ بارگذاری‌شده و استقلالِ تحریریه", en: "Loaded language and editorial independence" },
    objectivesFa: ["واژه‌های loaded را از واژه‌های neutral در یک متن جدا کنید", "نقشِ watchdog را برای رسانه توصیف و استقلالِ تحریریه را تحلیل کنید", "مرزِ diatribe و critique را در ارزیابیِ متن‌های انتقادی تشخیص دهید"],
    estMinutes: 15,
    vocabIds: ["en-c2-w057", "en-c2-w058", "en-c2-w059", "en-c2-w060"],
    elements: [
      { kind: "explain", titleFa: "loaded در برابر neutral: وزنِ واژه‌ها را بسنجید", bodyFa: "loaded language قابِ احساسی می‌سازد: regime به‌جای government، activist به‌جای campaigner، bogus به‌جای disputed. آزمونِ سریع: جانشینِ خنثی بگذارید — اگر بارِ متن عوض شد، واژه loaded بوده. در Reading، جدولِ دو ستونی «واژه‌ی متن / جانشینِ خنثی» سریع‌ترین ابزارِ تحلیل است.", examples: [{ text: "'Regime' is a loaded word; 'government' is neutral.", fa: "«رژیم» واژه‌ای سوگیرانه است؛ «دولت» خنثی." }, { text: "The loaded question — 'When did you stop hiding the data?' — assumed guilt.", fa: "سؤالِ تله‌دار «از کی پنهان‌کاری را رها کردی؟» گناه را پیش‌فرض گرفته بود." }, { text: "Compare: 'reform' versus 'crackdown' for the same policy.", fa: "مقایسه کنید: «اصلاح» در برابر «سرکوب» برای یک سیاستِ واحد." }], notesFa: ["loaded question یعنی سؤالی که جواب را در خودش پیش‌فرض گرفته.", "در ترجمه، واژه‌ی loaded را نباید خنثی کرد؛ قابِ احساسی باید منتقل شود."] },
      { kind: "explain", titleFa: "watchdog، impartial و diatribe: سه سنجه‌ی استقلال", bodyFa: "سه واژه برای ارزیابیِ استقلالِ رسانه: watchdog (نگهبانِ عموم در برابر قدرت)، impartial (بی‌طرفِ منصف — گزینه‌ی unpartial وجود ندارد!)، و diatribe (خطابه‌ی پرخاش — آنتی‌تزِ critique). نقدِ مستقل critique است: مستدل، مستند، متوازن؛ diatribe فقط می‌کوبد. جمله‌ی الگو: A free press is the public's watchdog — but only if its criticism remains a critique, not a diatribe.", examples: [{ text: "A free press is the public's watchdog.", fa: "رسانه‌ی آزاد نگهبانِ مردم است." }, { text: "An impartial panel must review the complaint against the outlet.", fa: "پنلی بی‌طرف باید شکایت از رسانه را بررسی کند." }, { text: "His speech turned into a diatribe against the courts rather than a critique of the ruling.", fa: "سخنرانی‌اش به خطابه‌ای پرخاش علیه دادگاه‌ها بدل شد، نه نقدی بر رأی." }], notesFa: ["impartial = منصفانه بی‌طرف؛ neutral فقط توصیفِ لحن است.", "a diatribe against قالبِ ثابت است؛ critique با of می‌آید.", "استقلالِ تحریریه (editorial independence) یعنی هزینه‌ی تبلیغ روی انتخابِ خبر اثر نکند."] },
      { kind: "tip", textFa: "در تحلیلِ متنِ آزمون، سه سنجه را روی هر outlet اعمال کنید: آیا watchdog است؟ آیا impartial می‌نویسد؟ آیا critique دارد یا diatribe؟ همین چک‌لیست پاسخِ سؤال‌های writer's stance است." },
      {
        kind: "exercise", exercise: {
          kind: "error_detection", id: "en-c2-e043", skill: "vocabulary",
          promptFa: "بخش نادرست جمله را پیدا کنید.",
          sentence: "An unpartial panel must review the complaint against the outlet.",
          options: ["An", "unpartial", "panel must review", "against the outlet"],
          answerIndex: 1,
          correction: "impartial",
          explanationFa: "واژه‌ی unpartial وجود ندارد! شکلِ درست impartial است: im- + partial (بی‌طرف).",
          correctedSentence: "An impartial panel must review the complaint against the outlet.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "multiple_choice", id: "en-c2-e044", skill: "reading",
          promptFa: "واژه‌ی سوگیرانه‌ی متن را شناسایی کنید.",
          question: "Choosing 'regime' instead of 'government' is an example of ___ language.",
          options: ["loaded", "neutral", "technical", "formal"],
          answerIndex: 0,
          explanationFa: "واژه‌ای که قابِ احساسی می‌سازد و جانشینِ خنثی دارد، loaded است؛ formal فقط سطحِ رسمیت را می‌گوید.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "translation", id: "en-c2-e045", skill: "writing",
          promptFa: "این جمله را به انگلیسی ترجمه کنید (با watchdog).",
          direction: "from_fa",
          source: "رسانه‌ی آزاد نگهبانِ مردم است.",
          accepted: ["A free press is the public's watchdog.", "The free press is the watchdog of the public.", "Free media are the public's watchdog."],
          explanationFa: "استعاره‌ی watchdog برای نقشِ رسانه؛ press/media با صفتِ free/free press و مالکیتِ public's.",
        },
      },
    ],
  },
  // ---- m5: Legal English ----
  {
    id: "en-c2-m5-l0", level: "C2", module: "en-c2-m5",
    title: { fa: "بندهای اصلیِ قرارداد: indemnification و force majeure", en: "Core contract clauses: indemnification and force majeure" },
    objectivesFa: ["بندِ indemnification را بخوانید و بگویید چه‌کسی چه خسارتی را می‌پذیرد", "کارکردِ شرطِ force majeure و فهرستِ بسته‌ی رخدادهایش را تشریح کنید", "breach و jurisdiction را در بافتِ قراردادِ بین‌المللی به‌کار ببرید"],
    estMinutes: 15,
    vocabIds: ["en-c2-w061", "en-c2-w062", "en-c2-w063", "en-c2-w064"],
    elements: [
      { kind: "explain", titleFa: "indemnification: جدولِ «چه‌کسی می‌پردازد»", bodyFa: "بندِ indemnity توزیعِ خسارت را از قبل می‌بندد: The vendor will indemnify the client against third-party claims — یعنی اگر شخصِ ثالثی به دادخواست آمد، پول از جیبِ فروشنده است. در خواندنِ قرارداد سه چیز را ببینید: چه‌کسی indemnify می‌کند، علیه چه خسارت‌هایی، و آیا سقف و استثنا دارد. اسمِ آن indemnity و indemnification؛ با insurance که ریسک را بیرون می‌برد فرق دارد — indemnity خسارت را بینِ طرف‌ها پخش می‌کند.", examples: [{ text: "The vendor will indemnify the client against third-party claims.", fa: "فروشنده خسارتِ ادعاهای ثالث را به مشتری جبران خواهد کرد." }, { text: "The indemnity clause caps the vendor's exposure at the contract value.", fa: "بندِ جبران، حداکثرِ مسئولیتِ فروشنده را به اندازه‌ی قرارداد می‌بندد." }, { text: "Neither party shall indemnify the other for losses caused by its own negligence.", fa: "هیچ‌یک از طرف‌ها خسارتِ ناشی از قصورِ خود را جبران نخواهد کرد." }], notesFa: ["قالب: indemnify sb against/from...؛ در متن‌های آمریکایی از against بیشتر می‌آید.", "سقفِ خسارت (cap) و استثناها را در همین بند جست‌وجو کنید.", "insurance ریسک را بیرون می‌برد؛ indemnity داخلِ قرارداد توزیع می‌کند."] },
      { kind: "explain", titleFa: "force majeure و breach و jurisdiction: سه بندِ سرنوشت‌ساز", bodyFa: "force majeure تعهد را در بلایای خارجی تعلیق می‌کند — اما فهرستش بسته است: جنگ، سیل، قرنطینه‌ی رسمی؛ «بازار بد» قوه‌ی قهریه نیست. breach نقضِ تعهد است و material breach حقِ فسخ می‌سازد. jurisdiction می‌گوید قانونِ کدام کشور حاکم است؛ در قراردادِ بین‌المللی، این بند را پیش از امضا با وکیل بخوانید.", examples: [{ text: "The force majeure clause covers war, flood and official lockdowns.", fa: "بندِ قوه‌ی قهریه جنگ، سیل و قرنطینه‌ی رسمی را می‌پوشاند." }, { text: "Late delivery is a material breach of the contract.", fa: "تحویلِ دیرهنگام نقضی اساسی از قرارداد است." }, { text: "The dispute falls under English jurisdiction.", fa: "این اختلاف در صلاحیتِ قانونِ انگلستان است." }], notesFa: ["force majeure فرانسه‌مانده است و «فورس ماژِر» خوانده می‌شود.", "آثارِ force majeure دو گونه است: تعلیق (suspension) یا فسخ (termination) — بند مشخصش می‌کند.", "breach با bridge که هم‌آواست اشتباه نشود."] },
      { kind: "dialogue", titleFa: "پرسشِ مشتری از وکیل", situationFa: "مدیرِ یک شرکتِ سرویس‌دهنده پیش از امضا، وکیل را درباره‌ی بندهای کلیدی می‌آزماید.", lines: [{ speaker: "Client", text: "What happens if a war breaks out and we can't deliver?", fa: "اگر جنگ درگیر شود و نتوانیم تحویل بدهیم چه می‌شود؟" }, { speaker: "Lawyer", text: "Good news — the force majeure clause excuses performance for events beyond your control.", fa: "خبرِ خوب — بندِ قوه‌ی قهریه تعهد را در رخدادهای خارج از کنترلت آزاد می‌کند." }, { speaker: "Client", text: "And if the client's own data leaks through our software?", fa: "و اگر داده‌ی خودِ مشتری از نرم‌افزار ما لو برود؟" }, { speaker: "Lawyer", text: "Then you indemnify them against third-party claims — that's what this indemnity clause means.", fa: "آن‌گاه خسارتِ ادعاهای ثالث را تو جبران می‌کنی — این معنای بندِ جبران است." }, { speaker: "Client", text: "And the governing law?", fa: "و قانونِ حاکم؟" }, { speaker: "Lawyer", text: "English jurisdiction, arbitration in London. Read clause 12 before you sign.", fa: "صلاحیتِ انگلستان، داوری در لندن. بندِ ۱۲ را پیش از امضا بخوان." }] },
      { kind: "tip", textFa: "هرگز قرارداد را فقط برای «لغت‌های سخت» نخوانید؛ سه بند را اول ببینید: indemnity، force majeure، jurisdiction — همین سه بند هزینه‌ی سال‌های بعد را تعیین می‌کند." },
      {
        kind: "exercise", exercise: {
          kind: "multiple_choice", id: "en-c2-e046", skill: "vocabulary",
          promptFa: "فعلِ جبرانِ قراردادی را انتخاب کنید.",
          question: "The vendor will ___ the client against third-party claims arising from the software.",
          options: ["indemnify", "breach", "warrant", "settle"],
          answerIndex: 0,
          explanationFa: "قالبِ بندِ جبران: indemnify sb against third-party claims؛ breach نقض است، warranty تضمینِ کیفیت و settlement سازش.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "fill_blank", id: "en-c2-e047", skill: "vocabulary",
          promptFa: "نامِ شرطِ بلایای خارجی را بنویسید.",
          sentence: "The contract includes a ___ clause covering war, flood and official lockdowns.",
          accepted: ["force majeure", "force-majeure"],
          hintFa: "قوه‌ی قهریه",
          explanationFa: "شرطِ آزادسازی از تعهد در بلایای خارجی force majeure است؛ فهرستش در قرارداد بسته است.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "dialogue_complete", id: "en-c2-e048", skill: "vocabulary",
          promptFa: "گفت‌وگوی وکیل و مشتری را کامل کنید.",
          dialogue: [
            { speaker: "Client", text: "What if an official lockdown stops the delivery?" },
            { speaker: "Lawyer", text: "Then the ___ clause excuses performance — it's listed right there in clause 9." },
          ],
          blankIndex: 1,
          options: ["force majeure", "severability", "arbitration", "jurisdiction"],
          answerIndex: 0,
          explanationFa: "قرنطینه‌ی رسمی رخدادِ قوه‌ی قهریه است؛ بندِ مرتبط force majeure نام دارد.",
        },
      },
    ],
  },
  {
    id: "en-c2-m5-l1", level: "C2", module: "en-c2-m5",
    title: { fa: "liability و boilerplate: بندهای ریزِ پرمخاطره", en: "Liability and boilerplate: the small print" },
    objectivesFa: ["تفاوتِ liable for (مسئولیتِ خسارت) و liable to (مستعدِ) را تشخیص دهید", "عناصرِ سه‌گانه‌ی negligence را در یک پرونده‌ی فرضی شناسایی کنید", "کارکردِ بندهای severability و warranty در boilerplate را توضیح دهید"],
    estMinutes: 15,
    vocabIds: ["en-c2-w065", "en-c2-w066", "en-c2-w067", "en-c2-w068"],
    elements: [
      { kind: "explain", titleFa: "liable: دو معنی، دو قالب", bodyFa: "liable دو زندگی دارد: liable for = مسئولِ خسارتِ حقوقی (The company is liable for any data breach) و liable to do = مستعدِ رفتن به سمتِ چیزی (The valley is liable to flood). در متن‌های حقوقی تقریباً همیشه معنیِ اول است. liability اسمِ آن است و در گزارش‌های مالی هم liability یعنی بدهی — سه بافت، یک خانواده.", examples: [{ text: "The company is liable for any data breach.", fa: "شرکت در صورتِ هرگونه نقضِ داده مسئول است." }, { text: "The old bridge is liable to collapse under heavy loads.", fa: "پلِ قدیم زیرِ بارِ سنگین مستعدِ فروریختن است." }, { text: "The court limited the firm's liability to direct damages.", fa: "دادگاه مسئولیتِ شرکت را به خسارت‌های مستقیم محدود کرد." }], notesFa: ["قالب‌ها را با هم حفظ کنید: liable for + خسارت؛ liable to + فعل.", "در مالی: assets and liabilities = دارایی و بدهی.", "limited liability شرکت را از اموالِ شخصیِ سهام‌داران جدا می‌کند."] },
      { kind: "explain", titleFa: "negligence و boilerplate: بارتِ اثبات و ریزِ قرارداد", bodyFa: "negligence سه عنصر می‌خواهد: duty of care (تعهدِ مراقبت)، breach (شکستنِ آن)، و خسارتِ ناشی. بدونِ هر سه، دادخواستِ قصور می‌افتد. boilerplate بندهای استانداردِ انتهای قرارداد است: severability (مرگِ یک بند به بقیه سرایت نمی‌کند)، warranty (تضمینِ راستیِ گزاره‌ها)، entire agreement. این «ریزها» را از سرِ عادت نمی‌خوانند — دقیقاً همان‌جاست که دعوا زاده می‌شود.", examples: [{ text: "The claim alleges negligence in the safety inspection.", fa: "دادخواست از قصور در بازرسیِ ایمنی می‌گوید." }, { text: "The severability clause keeps the rest of the contract valid if one clause falls.", fa: "بندِ تفکیک‌پذیری، باطل‌شدنِ یک بند را به بقیه سرایت نمی‌دهد." }, { text: "The two-year warranty excludes water damage.", fa: "ضمانتِ دوساله خسارتِ آب را پوشش نمی‌دهد." }], notesFa: ["negligent صفتش است: negligent driving؛ با neglect (غفلتِ عمومی) فرق دارد.", "warranty در قرارداد بندِ تعهدی است؛ guarantee اغلب ضمانتِ ثالث.", "همیشه بخشِ exclusions در warranty را بخوانید — پوششِ واقعی همان‌جا تعیین می‌شود."] },
      { kind: "tip", textFa: "در Reading آزمون‌های CPE متن‌های حقوقی کوتاه می‌آیند؛ قاعده‌ی طلایی: هر جمله‌ای با shall/must/liable شروع می‌شود، یک تعهد است — فاعلش را پیدا کنید تا بدانید کی مدیون است." },
      {
        kind: "exercise", exercise: {
          kind: "matching", id: "en-c2-e049", skill: "vocabulary",
          promptFa: "هر واژه‌ی حقوقی را به معنی‌اش وصل کنید.",
          pairs: [{ a: "liable", b: "مسئولِ خسارت (حقوقی)" }, { a: "negligence", b: "قصور؛ بی‌احتیاطیِ مسئولانه" }, { a: "warranty", b: "ضمانتِ کیفیت در قرارداد" }, { a: "severability", b: "تفکیک‌پذیریِ بندها" }],
          explanationFa: "چهار واژه‌ی ریزِ قرارداد: مسئولیت (liable)، قصور (negligence)، تضمین (warranty) و بقایِ بقیه‌ی بندها (severability).",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "translation", id: "en-c2-e050", skill: "writing",
          promptFa: "این جمله را به انگلیسی ترجمه کنید (با liable for).",
          direction: "from_fa",
          source: "شرکت در صورتِ هرگونه نقضِ داده مسئول است.",
          accepted: ["The company is liable for any data breach.", "The company is liable in the event of any data breach."],
          explanationFa: "قالبِ مسئولیتِ حقوقی: be liable for + خسارت؛ نقضِ داده = data breach.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "error_detection", id: "en-c2-e051", skill: "grammar",
          promptFa: "بخش نادرست جمله را پیدا کنید.",
          sentence: "The company is liable of any data breach under clause 7.",
          options: ["The company", "is liable", "of any data breach", "under clause 7"],
          answerIndex: 2,
          correction: "for any data breach",
          explanationFa: "liable با for می‌آید: liable for any breach — با of غلط است؛ liable to فقط برای «مستعدِ فعل» است.",
          correctedSentence: "The company is liable for any data breach under clause 7.",
        },
      },
    ],
  },
  {
    id: "en-c2-m5-l2", level: "C2", module: "en-c2-m5",
    title: { fa: "حل‌وفصلِ اختلاف: arbitrate یا litigate؟", en: "Resolving disputes: arbitrate or litigate?" },
    objectivesFa: ["مقایسه‌ی داوری (arbitration) و دادگاه (litigation) را با معیارِ هزینه، زمان و محرمانگی تحلیل کنید", "settlement و injunction را در مسیرِ یک پرونده به‌کار ببرید", "بندِ حل‌وفصلِ اختلاف را در یک قراردادِ نمونه تفسیر کنید"],
    estMinutes: 15,
    vocabIds: ["en-c2-w069", "en-c2-w070", "en-c2-w071", "en-c2-w072"],
    elements: [
      { kind: "explain", titleFa: "دو مسیر: داوری و دادگاه", bodyFa: "arbitrate یعنی واگذاریِ حل‌وفصل به داورِ منتخبِ طرف‌ها — سریع‌تر، محرمانه، و رأی‌اش معمولاً binding است و جای تجدیدنظرِ کم دارد. litigate یعنی دادگاه: عمومی، کند، هزینه‌بر، اما سابقه‌ی قضایی می‌سازد. بندِ disputes resolution در قرارداد همین انتخاب را از قبل می‌بندد: The parties agreed to arbitrate rather than litigate.", examples: [{ text: "The parties agreed to arbitrate rather than litigate.", fa: "طرف‌ها توافق کردند به‌جای دادگاه، داوری کنند." }, { text: "They chose to litigate despite the cost, to set a public precedent.", fa: "با وجود هزینه راهِ دادگاه را برگزیدند تا رویه‌ای عمومی بسازند." }, { text: "The arbitration clause names a single arbitrator in Geneva.", fa: "بندِ داوری یک داورِ واحد در ژنو نام می‌برد." }], notesFa: ["اسم‌ها: arbitration و litigation؛ صفتِ موازی‌شان: arbitral و litigious.", "محرمانگی مزیتِ داوری است؛ برندها معمولاً آن را ترجیح می‌دهند.", "در قرارداد‌های بین‌المللی، مقرِ داوری (seat) را همیشه ببینید."] },
      { kind: "explain", titleFa: "settlement و injunction: پایانِ توافقی و توقفِ فوری", bodyFa: "بیشتر پرونده‌ها به دادگاهِ نهایی نمی‌رسند: settlement سازشی است که پرونده را می‌بندد — غالباً confidential و بدونِ پذیرشِ خطا (without admission of liability). injunction حکمِ منع یا الزامِ فوری است: دادگاه پیش از رأیِ نهایی رفتاری را متوقف می‌کند — The court granted an injunction blocking the sale. ترتیبِ واقعیِ یک پرونده: تهدید به injunction → مذاکره → settlement.", examples: [{ text: "The case ended in a confidential settlement.", fa: "پرونده با سازشی محرمانه تمام شد." }, { text: "The court granted an injunction blocking the sale.", fa: "دادگاه حکمِ منعی صادر کرد که فروش را متوقف کرد." }, { text: "They settled out of court, with neither side admitting liability.", fa: "بیرون از دادگاه سازش کردند، بدونِ آنکه هیچ‌طرف مسئولیت را بپذیرد." }], notesFa: ["settle out of court قالبِ ثابت است؛ سندش settlement agreement.", "injunction دو گونه دارد: temporary (میان‌حکمی) و permanent.", "در اخبارِ فناوری، injunction ابزارِ آشنای توقفِ عرضه‌ی محصول است."] },
      { kind: "tip", textFa: "در خواندنِ متن‌های حقوقیِ آزمون، افعال را رهگیری کنید: agreed to arbitrate، granted an injunction، ended in settlement — هر فعل یک فازِ پرونده است؛ ترتیبِ فعل‌ها = خطِ زمانیِ پرونده." },
      {
        kind: "exercise", exercise: {
          kind: "fill_blank", id: "en-c2-e052", skill: "vocabulary",
          promptFa: "فعلِ داوری را در جمله بنویسید.",
          sentence: "The parties agreed to ___ the dispute rather than go to court.",
          accepted: ["arbitrate"],
          hintFa: "حل‌وفصل با داورِ منتخب",
          explanationFa: "arbitrate یعنی واگذاریِ حل‌وفصل به داور؛ متضادِ مسیرش litigate (دادگاهی کردن).",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "word_order", id: "en-c2-e053", skill: "grammar",
          promptFa: "کلمه‌ها را به ترتیب درست چینید (حکمِ منع).",
          taskFa: "یعنی: «دادگاه حکمِ منعی صادر کرد که فروش را متوقف کرد.»",
          words: ["The", "court", "granted", "an", "injunction", "blocking", "the", "sale", "."],
          answer: "The court granted an injunction blocking the sale.",
          explanationFa: "قالبِ ثابت: grant an injunction + شکلِ -ing برای توصیفِ کارِ حکم: blocking the sale.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "multiple_choice", id: "en-c2-e054", skill: "vocabulary",
          promptFa: "واژه‌ی پایانِ توافقیِ پرونده را انتخاب کنید.",
          question: "Both sides avoided trial and signed a confidential ___.",
          options: ["settlement", "injunction", "jurisdiction", "breach"],
          answerIndex: 0,
          explanationFa: "پایانِ توافقیِ پرونده با سندِ محرمانه = settlement؛ injunction توقفِ فوری است نه پایانِ سازش.",
        },
      },
    ],
  },
  // ---- m6: Pragmatics and implicature ----
  {
    id: "en-c2-m6-l0", level: "C2", module: "en-c2-m6",
    title: { fa: "کم‌گویی و معنای ضمنی: downplay و understate و tacit", en: "Understatement and implicature: downplay, understate, tacit" },
    objectivesFa: ["تفاوتِ downplay (کوچک‌سازی) و deny (انکار) را در تحلیلِ سخنگویی تشخیص دهید", "understate را به‌عنوان راهبردِ فرهنگیِ کم‌گویی تحلیل کنید", "معنای tacit و innuendo را در گفت‌وگوهای ناگفته بخوانید"],
    estMinutes: 15,
    vocabIds: ["en-c2-w073", "en-c2-w074", "en-c2-w075", "en-c2-w076"],
    elements: [
      { kind: "explain", titleFa: "downplay: کوچک‌سازی، نه دروغ", bodyFa: "downplay یعنی کم‌جلوه دادنِ رخدادِ واقعی — هیچ چیزی را انکار نمی‌کند، فقط اندازه‌اش را کوچک می‌کند: The spokesperson downplayed the delay as routine. در تحلیلِ سخنگویی‌های رسمی، سه پله را جدا کنید: confirm (تأیید)، downplay (کوچک‌سازی)، deny (انکار). جمله‌ی تحلیلی: The ministry neither denied the outage nor confirmed it; it simply downplayed it.", examples: [{ text: "The spokesperson downplayed the delay as routine.", fa: "سخنگو تأخیر را روتین جلوه داد." }, { text: "Officials downplayed the risks in the months before the leak.", fa: "مقام‌ها در ماه‌های پیش از نشتی خطرها را کوچک نشان دادند." }, { text: "He never denied the losses; he simply downplayed them.", fa: "هرگز زیان‌ها را انکار نکرد؛ فقط کوچکشان کرد." }], notesFa: ["downplay ≠ deny: یکی اندازه را کوچک می‌کند، دیگری وجود را رد می‌کند.", "in تحلیلِ رسانه، جانشینِ هم‌خانواده: minimize، gloss over.", "قیدِ as routine/as minor در جمله‌های downplay نشان‌دهنده‌ی قابِ کوچک‌ساز است."] },
      { kind: "explain", titleFa: "tacit و innuendo: آنچه گفته نشد", bodyFa: "tacit یعنی ضمنی و بی‌گفت‌وشنید: tacit agreement به توافقی می‌گوید که هیچ‌کس امضا نکرده اما همه می‌فهمند. innuendo اشاره‌ی دوپهلوست: جمله‌ی سطحی بی‌آزار، معنای ثانویه‌ی زهردار. هر دو در خانواده‌ی implicature می‌نشینند: معنایی که از «آنچه گفته شد» بیرون می‌زند. جمله‌ی تحلیلی: The article stops short of an accusation, but the innuendo is unmistakable.", examples: [{ text: "There was tacit agreement to postpone the vote.", fa: "توافقِ ضمنی‌ای بود که رأی‌گیری به تعویق بیفتد." }, { text: "The tabloid thrives on innuendo.", fa: "این تابلید از کنایه جان می‌گیرد." }, { text: "Her praise was tacit approval of the plan.", fa: "تحسینِ او تأییدِ ضمنیِ طرح بود." }], notesFa: ["تلفظِ tacit: «تَسیت» — c صدای s می‌دهد.", "innuendo در حقوقِ افترا می‌تواند مستندِ دعوا باشد: معنای ثانویه‌ی قابلِ اثبات.", "implicature اصطلاحِ گرایس است: آنچه گوینده می‌خواهد بفهمانید، نه آنچه جمله می‌گوید."] },
      { kind: "tip", textFa: "در Listeningِ آزمون‌ها به معنای ناگفته گوش دهید: وقتی گوینده می‌گوید It could have gone better، حتماً بد رفته — همین understatementها پاسخِ سؤال‌های speaker's attitude هستند." },
      {
        kind: "exercise", exercise: {
          kind: "multiple_choice", id: "en-c2-e055", skill: "reading",
          promptFa: "راهبردِ کلامیِ سخنگو را شناسایی کنید.",
          question: "The spokesperson described the outage as 'a minor blip in an excellent year' — this is ___.",
          options: ["understatement", "hyperbole", "a diatribe", "loaded language"],
          answerIndex: 0,
          explanationFa: "خواندنِ رخدادِ جدی به‌عنوان «لغزشِ کوچک» کوچک‌نمایی است — understatement؛ بزرگ‌نمایی نیست و خطابه‌ی پرخاش هم نیست.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "translation", id: "en-c2-e056", skill: "reading",
          promptFa: "این جمله را به فارسی روان ترجمه کنید.",
          direction: "to_fa",
          source: "There was tacit agreement to postpone the vote.",
          accepted: ["توافقِ ضمنی برای به‌تعویق‌انداختنِ رأی‌گیری وجود داشت.", "توافقِ ضمنی‌ای بود که رأی‌گیری عقب بیفتد."],
          explanationFa: "tacit یعنی ضمنی و بی‌گفت‌وشنید؛ «توافقِ ضمنی» دقیق‌ترین معادل است.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "fill_blank", id: "en-c2-e057", skill: "vocabulary",
          promptFa: "فعلِ کوچک‌سازی را بنویسید.",
          sentence: "The spokesperson tried to ___ the delay as a routine scheduling issue.",
          accepted: ["downplay"],
          hintFa: "کم‌جلوه دادن",
          explanationFa: "کوچک‌سازیِ رخدادِ واقعی با قابِ «روتین» همان downplay است — انکار نیست، کوچک‌نمایی است.",
        },
      },
    ],
  },
  {
    id: "en-c2-m6-l1", level: "C2", module: "en-c2-m6",
    title: { fa: "sarcasm و irony و deadpan: سه چهره‌ی طعنه", en: "Sarcasm, irony and deadpan: three faces of mockery" },
    objectivesFa: ["مرزِ sarcasm (طعنه‌ی تیز) و irony (تناقضِ ادراک) را در متن تشخیص دهید", "facetious و mocking را به‌عنوان شوخیِ نابجا و ریشخندِ تهاجمی به‌کار ببرید", "لحنِ wry و اجرای deadpan را در تحلیلِ طنز توصیف کنید"],
    estMinutes: 15,
    vocabIds: ["en-c2-w077", "en-c2-w078", "en-c2-w079", "en-c2-w080"],
    elements: [
      { kind: "explain", titleFa: "سه لایه: چه می‌گوید، چه می‌خواهد، چطور می‌گوید", bodyFa: "irony تناقضِ میانِ گفته و واقعیت است — «چه هوای عالی برای خانه‌تکانی» وسطِ رگبار. sarcasm طعنه‌ی تیز و شخصی است و معمولاً زخم می‌زند. deadpan روشِ اجراست: متنِ خنده‌دار با چهره‌ی خنثی. facetious شوخیِ نابجا در موقعیتِ جدی است و mocking ریشخندِ مستقیم. در تحلیل، همیشه سه پرسش: هدف کیست؟ فاصله‌ی گفته با واقعیت چیست؟ چهره‌ی اجرا چیست؟", examples: [{ text: "'Lovely weather for moving house' — said as it poured. Pure irony.", fa: "«چه هوای خوبی برای اسباب‌کشی» — وسطِ رگبار. طعنه‌ی تمام‌عیار." }, { text: "Please don't be facetious; this is a formal hearing.", fa: "لطفاً شوخ‌بازی نکنید؛ این جلسه رسمی است." }, { text: "He delivers the wildest jokes deadpan.", fa: "طنزهای عجیبش را با چهره‌ی خنثی می‌گوید." }], notesFa: ["irony خنثی‌تر است و می‌تواند بی‌هدفِ انسانی باشد؛ sarcasm تقریباً همیشه می‌زند.", "facetious همیشه بارِ منفی دارد؛ witty تحسین‌آمیز است.", "deadpan قید هم هست: said deadpan، با چهره‌ی بی‌حال."] },
      { kind: "explain", titleFa: "wry در برابر mocking: طعنه‌ی نرم، ضربه‌ی سخت", bodyFa: "wry طعنه‌ی تلخ‌شیرین و نرم است — اغلب خودِ گوینده را هم می‌گیرد: She gave a wry smile at her own typo. mocking مستقیماً شکار را مسخره می‌کند و در بافت‌های حرفه‌ای هزینه دارد: The mocking tone cost him the interview. در نامه‌های کاری و مصاحبه‌ها، wry قابلِ پذیرش است، mocking هرگز. تلفظِ wry را یادتان باشد: «رای» — w بی‌صداست.", examples: [{ text: "She gave a wry smile at her own typo.", fa: "به غلطِ تایپیِ خودش لبخندی تلخ‌شیرین زد." }, { text: "The mocking tone cost him the interview.", fa: "لحنِ ریشخندآمیز، مصاحبه‌اش را خراب کرد." }, { text: "His wry comment defused the tension in the room.", fa: "طعنه‌ی نرمش تنشِ اتاق را خنثی کرد." }], notesFa: ["wry humor/smile/comment قالب‌های ثابت‌اند.", "mock از تمسخرِ صحنه و تئاتر می‌آید؛ mock exam (آزمونِ شبیه‌سازی) معنای جدا دارد!", "در ترجمه، wry را با «طعنه‌ی نرم/تلخ‌شیرین» و mocking با «ریشخندآمیز» جدا کنید."] },
      { kind: "tip", textFa: "در Listening، امضای sarcasm آهنگِ کشیده‌ی واژه‌های مثبت است (Lovely! Just lovely!); امضای deadpan نبودِ آهنگ است. گوش‌تان را روی آهنگ تربیت کنید، نه فقط واژه‌ها." },
      {
        kind: "exercise", exercise: {
          kind: "dialogue_complete", id: "en-c2-e058", skill: "reading",
          promptFa: "تحلیلِ لحنِ جمله را کامل کنید.",
          dialogue: [
            { speaker: "Colleague", text: "He said 'brilliant weather for moving house' while it poured." },
            { speaker: "Editor", text: "That's ___ humor — dry, bitter-sweet, and aimed at fate rather than a person." },
          ],
          blankIndex: 1,
          options: ["wry", "hyperbolic", "verbose", "solemn"],
          answerIndex: 0,
          explanationFa: "طعنه‌ی تلخ‌شیرینِ نرم که شکارِ انسانی ندارد wry است؛ hyperbolic اغراق است و verbose پرگویی.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "matching", id: "en-c2-e059", skill: "vocabulary",
          promptFa: "هر صفتِ طعنه را به معنی‌اش وصل کنید.",
          pairs: [{ a: "facetious", b: "شوخِ نابجا در موقعیتِ جدی" }, { a: "wry", b: "تلخ‌شیرین و طعنه‌آمیزِ نرم" }, { a: "deadpan", b: "متنِ خنده‌دار با چهره‌ی خنثی" }, { a: "mocking", b: "ریشخندآمیز و تهاجمی" }],
          explanationFa: "چهار لحنِ طعنه از نرم به تند: wry (نرمِ خودخند)، facetious (نابجا)، deadpan (اجرای خنثی)، mocking (تیز و مستقیم).",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "multiple_choice", id: "en-c2-e060", skill: "reading",
          promptFa: "واژه‌ی اجرای بی‌حال‌وتعهد را انتخاب کنید.",
          question: "He delivers the wildest jokes without cracking a smile — completely ___.",
          options: ["deadpan", "facetious", "verbose", "eloquent"],
          answerIndex: 0,
          explanationFa: "خنده‌دار گفتن با چهره‌ی کاملاً خنثی تعریفِ deadpan است؛ facetious شوخیِ نابجاست و eloquent سخنورِ فصیح.",
        },
      },
    ],
  },
  {
    id: "en-c2-m6-l2", level: "C2", module: "en-c2-m6",
    title: { fa: "انتقادِ نرم و حفظِ آبرو: tactful و conciliatory", en: "Hedged criticism and face-saving: tactful, conciliatory" },
    objectivesFa: ["انتقاد را با tactful و جمله‌سازیِ نرم بدونِ تخریبِ آبروی مخاطب بیان کنید", "equivocate را در تحلیلِ پاسخ‌های گریزان تشخیص دهید", "insinuate را از imply جدا کنید: تلویحِ موذیانه در برابر استلزامِ خنثی"],
    estMinutes: 15,
    vocabIds: ["en-c2-w081", "en-c2-w082", "en-c2-w083", "en-c2-w084"],
    elements: [
      { kind: "explain", titleFa: "face-saving: هنرِ ردّ بدونِ تحقیر", bodyFa: "در فرهنگِ انگلیسیِ کاری، ردّ مستقیم rude است؛ به‌جایش سه ابزار: قدردانیِ آغازین (Thank you for this thoughtful proposal)، نرم‌کننده‌ی حکم (This doesn't quite fit our current priorities)، و درِ بازِ آینده (I'd be happy to revisit next quarter). صفتِ کلیدی tactful است؛ لحنِ آشتی‌جویانه conciliatory. این «حفظِ آبرو» (face-saving) نه ریا که مدیریتِ رابطه است.", examples: [{ text: "A tactful email softened the rejection.", fa: "یک ایمیلِ دوراندیشانه، ردّ را نرم کرد." }, { text: "Her conciliatory tone ended the standoff.", fa: "لحنِ آشتی‌جویانه‌ی او به بن‌بست پایان داد." }, { text: "It's a strong proposal; it just doesn't fit this quarter's priorities.", fa: "پیشنهاد قوی‌ای است؛ فقط اولویت‌های این فصل نیست." }], notesFa: ["الگوی سه‌لایه: قدردانی → نرم‌کننده → درِ باز.", "tact اسمِ صفتِ tactful است؛ diplomatic هم‌خانواده‌ی رسمی‌تر.", "در مذاکره، openerِ conciliatory نرخِ موفقیتِ توافق را بالا می‌برد."] },
      { kind: "explain", titleFa: "equivocate و insinuate: دو شکلِ ناراستِ نرم", bodyFa: "دو واژه از این خانواده بارِ منفی دارند: equivocate یعنی دوپهلو حرف زدن برای فرار از پاسخِ روشن — The minister equivocated when asked for the exact figure. insinuate یعنی تلویحِ بدگمانی بدونِ ادعای صریح — He insinuated that the data had been massaged. مرزِ مهم: imply خنثی است (جمله استلزام می‌کند)؛ insinuate آدمِ گوینده را موذی می‌کند. در تحلیلِ مصاحبه‌های سیاسی این تمایز نمره‌ساز است.", examples: [{ text: "The minister equivocated when asked for the exact figure.", fa: "وقتی عددِ دقیق را پرسیدند، وزیر دوپهلو حرف زد." }, { text: "He insinuated that the data had been massaged.", fa: "تلویح کرد که داده‌ها دست‌کاری شده‌اند." }, { text: "The results imply a seasonal effect — nothing more sinister.", fa: "نتایج اثرِ فصلی را استلزام می‌کند — هیچِ شوم‌تری نه." }], notesFa: ["equivocation اسمِ equivocate است؛ در تحلیلِ سخنرانی، پرسش‌گریِ دوباره (follow-up) ضدِ آن است.", "insinuate بدگمانی را زیرِ پوست می‌کارد؛ imply فقط منطقِ زبان است.", "در نامه‌های حقوقی، از insinuate پرهیز کنید: اتهامِ ضمنی می‌سازد."] },
      { kind: "tip", textFa: "در Writing آزمون‌ها، ردِّ پیشنهاد را با الگوی سه‌لایه بنویسید؛ داورِ IELTS ۸+ به «tone control» نمره می‌دهد: هیچ حکمی بدونِ نرم‌کننده و درِ باز نیست." },
      {
        kind: "exercise", exercise: {
          kind: "fill_blank", id: "en-c2-e061", skill: "vocabulary",
          promptFa: "فعلِ دوپهلوگویی را در گذشته بنویسید.",
          sentence: "Asked for the exact figure, the minister ___ rather than answer.",
          accepted: ["equivocated"],
          hintFa: "فرار از پاسخِ روشن",
          explanationFa: "دوپهلو حرف زدن برای گریز از شفافیت = equivocate؛ در گذشته: equivocated.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "translation", id: "en-c2-e062", skill: "writing",
          promptFa: "این جمله را به انگلیسی ترجمه کنید (با conciliatory).",
          direction: "from_fa",
          source: "لحنِ آشتی‌جویانه‌ی او به بن‌بست پایان داد.",
          accepted: ["Her conciliatory tone ended the standoff.", "His conciliatory tone ended the standoff.", "A conciliatory tone ended the standoff."],
          explanationFa: "لحنِ آشتی‌جویانه = conciliatory tone؛ بن‌بستِ تقابلی = standoff — جفتِ رایجِ نامه‌های تعارض.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "error_detection", id: "en-c2-e063", skill: "grammar",
          promptFa: "بخش نادرست جمله را پیدا کنید.",
          sentence: "She gave a wry smile and tactful declined to comment.",
          options: ["gave", "a wry smile", "tactful declined", "to comment"],
          answerIndex: 2,
          correction: "tactfully",
          explanationFa: "قیدِ لازم است نه صفت: tactfully declined — صفت نمی‌تواند قیدِ فعل شود.",
          correctedSentence: "She gave a wry smile and tactfully declined to comment.",
        },
      },
    ],
  },
  // ---- m7: Professional translation ----
  {
    id: "en-c2-m7-l0", level: "C2", module: "en-c2-m7",
    title: { fa: "نظریه به میدان: equivalence و modulation و calque", en: "Translation theory in practice: equivalence, modulation, calque" },
    objectivesFa: ["دوگانه‌ی هم‌ارزیِ صوری و پویا را در انتخابِ ترجمه توضیح دهید", "modulation را برای تغییرِ زاویه‌ی نگاه بدونِ تغییرِ معنا به‌کار ببرید", "calque را در وام‌واژه‌های ساخت‌ترجمه‌ی فارسی تشخیص دهید"],
    estMinutes: 15,
    vocabIds: ["en-c2-w085", "en-c2-w086", "en-c2-w087", "en-c2-w088"],
    elements: [
      { kind: "explain", titleFa: "equivalence: وفاداری به شکل یا به اثر؟", bodyFa: "هیچ ترجمه‌ای کامل نیست؛ مترجم انتخاب می‌کند: هم‌ارزیِ صوری (formal equivalence) نحو و ترتیب را نگه می‌دارد و خواننده به سمتِ متن می‌رود؛ هم‌ارزیِ پویا (dynamic equivalence) اثر و عملکرد را نگه می‌دارد و متن به سمتِ خواننده می‌آید. قانونِ ترجمه‌ی حرفه‌ای: قبل از ترجمه‌ی جمله، نوعِ هم‌ارزیِ متن را انتخاب کنید و یکدست بمانید.", examples: [{ text: "Formal equivalence keeps the syntax; dynamic equivalence keeps the effect.", fa: "هم‌ارزیِ صوری نحو را نگه می‌دارد؛ هم‌ارزیِ پویا اثر را." }, { text: "In legal translation, formal equivalence is often the safer default.", fa: "در ترجمه‌ی حقوقی، هم‌ارزیِ صوری معمولاً امن‌تر است." }, { text: "In advertising, dynamic equivalence wins: sell the effect, not the words.", fa: "در تبلیغ، هم‌ارزیِ پویا می‌برد: اثر را بفروش، نه واژه‌ها را." }], notesFa: ["دوگانه‌ی نایدا: formal/dynamic equivalence — پایه‌ی درس‌های ترجمه‌شناسی.", "ترجمه‌ی قرارداد و قانون: صوری؛ تبلیغ و طنز: پویا.", "هرگز در وسطِ متن بین دو نوع هم‌ارزی نوسان نکنید."] },
      { kind: "explain", titleFa: "modulation و calque: دو ابزار، دو خطر", bodyFa: "modulation زاویه‌ی نگاه را عوض می‌کند و معنا را نگه می‌دارد: It is not difficult → «آسان است» (منفی به مثبت)، the entrance → «ورودی». نشانه‌ی مترجمِ ماهر است، نه خیانت. calque ترجمه‌ی واژه‌به‌واژه‌ی یک ترکیب است: skyscraper → «آسمان‌خراش» (موفق)؛ اما calque‌ی ناخواسته اصطلاح‌ها متن را مسخ می‌کند: kick the bucket را «سطل را لگد بزن» ترجمه نکنید!", examples: [{ text: "'It is not difficult' → «آسان است» is classic modulation.", fa: "«دشوار نیست» ← «آسان است» مدولاسیونِ کلاسیک است." }, { text: "Persian آسمان‌خراش is partly a calque of 'skyscraper'.", fa: "«آسمان‌خراش» فارسی تا حدی عین‌الترجمه‌ی skyscraper است." }, { text: "Translating 'kick the bucket' word-for-word is the classic calque trap.", fa: "ترجمه‌ی واژه‌به‌واژه‌ی kick the bucket تله‌ی کلاسیکِ calque است." }], notesFa: ["modulation از روش‌های ونیو و داربله‌نه است: تغییرِ نقطه‌ی دید.", "calque موفق تاریخی شده (آسمان‌خراش)؛ calqueِ ناخواسته طنزناک می‌شود.", "اسامیِ خاص به transliteration می‌روند، نه translation."] },
      { kind: "tip", textFa: "در آزمون‌های ترجمه، وقتی بین دو گزینه‌ی ترجمه تردید دارید بپرسید: کدام‌یک «اثر» را در فارسی بازتولید می‌کند؟ پاسخِ اثرمحور معمولاً همان dynamic equivalence است و نمره‌ی کامل می‌گیرد." },
      {
        kind: "exercise", exercise: {
          kind: "matching", id: "en-c2-e064", skill: "vocabulary",
          promptFa: "هر اصطلاحِ ترجمه‌شناسی را به تعریفش وصل کنید.",
          pairs: [{ a: "equivalence", b: "هم‌ارزیِ متنِ مبدأ و مقصد" }, { a: "modulation", b: "تغییرِ زاویه‌ی نگاه بدونِ تغییرِ معنا" }, { a: "calque", b: "ترجمه‌ی واژه‌به‌واژه‌ی یک ترکیب" }, { a: "transliteration", b: "آوانویسیِ حرف‌به‌حرف" }],
          explanationFa: "چهار ستونِ نظری: انتخابِ کلان (equivalence)، تکنیکِ جمله (modulation)، ساخت‌ترجمه (calque) و انتقالِ صدا (transliteration).",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "multiple_choice", id: "en-c2-e065", skill: "vocabulary",
          promptFa: "نامِ تکنیک را انتخاب کنید: «It is not difficult» ← «آسان است».",
          question: "Translating 'It is not difficult' as «آسان است» is an example of ___.",
          options: ["modulation", "calque", "transliteration", "omission"],
          answerIndex: 0,
          explanationFa: "چرخش از منفی به مثبت با حفظِ معنا، مدولاسیون است — تغییرِ زاویه‌ی نگاه، نه حذف.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "fill_blank", id: "en-c2-e066", skill: "vocabulary",
          promptFa: "فرایندِ درست برای اسامیِ خاص را بنویسید.",
          sentence: "Proper nouns usually need ___, not translation.",
          accepted: ["transliteration"],
          hintFa: "آوانویسی",
          explanationFa: "نامِ خاص معنا ندارد تا ترجمه شود؛ صدایش را منتقل می‌کنیم: transliteration.",
        },
      },
    ],
  },
  {
    id: "en-c2-m7-l1", level: "C2", module: "en-c2-m7",
    title: { fa: "تله‌های واژگانی: false friends و راهبردهای جبران", en: "Lexical traps and strategies: false friends, paraphrase" },
    objectivesFa: ["loanword را از calque و false friend تشخیص دهید", "untranslatable را تشخیص دهید و با paraphrase یا compensation نجات دهید", "تفاوتِ translation و localization را در پروژه‌های نرم‌افزار توضیح دهید"],
    estMinutes: 15,
    vocabIds: ["en-c2-w089", "en-c2-w090", "en-c2-w091", "en-c2-w092"],
    elements: [
      { kind: "explain", titleFa: "سه سرنوشتِ یک واژه: loanword، calque، false friend", bodyFa: "واژه‌ی خارجی سه سرنوشت دارد: بریده می‌آید (loanword: telephone → تلفن)؛ ترجمه‌شده می‌آید (calque: skyscraper → آسمان‌خراش)؛ یا دام می‌شود (false friend: واژه‌ای آشنا با معنای فریبنده). دامِ رایجِ فارسی‌زبانان: eventually یعنی «در نهایت/سرانجام» نه «احتمالاً»؛ sensible یعنی «عاقل» نه «حس‌شونده». همیشه معنای فرهنگیِ لغت‌نامه را با بافت بسنجید.", examples: [{ text: "'Telephone' entered Persian as تلفن — a loanword.", fa: "«تلفن» به‌عنوان وام‌واژه وارد فارسی شد." }, { text: "He eventually agreed — years later, not probably.", fa: "سرانجام پذیرفت — سال‌ها بعد، نه «احتمالاً»." }, { text: "The pun is untranslatable; paraphrase it or compensate later.", fa: "این بازیِ کلامی بازناترجمه است؛ بازگویی‌اش کن یا بعداً جبرانش کن." }], notesFa: ["loanword بریده و مصرف می‌شود؛ calque ترجمه‌شده است — مرزِ اصلی.", "false friend یعنی شباهتِ ظاهری + واگراییِ معنا: دقیق‌ترین دشمنِ مترجم.", "برای untranslatable دو راه هست: paraphrase (بازگوییِ مفهوم) یا compensation (جبران در جای دیگر)."] },
      { kind: "explain", titleFa: "از ترجمه تا localization: محصول برای مردمِ مقصد", bodyFa: "localization بزرگ‌تر از ترجمه است: تاریخ و ساعتِ محلی، واحدِ پول، جهتِ متن (RTL)، رنگ‌ها و حتی نمادها را بومی می‌کند — در صنعت l10n می‌نویسندش. مترجمِ نرم‌افزار باید بداند رشته‌ها (strings) طولِ متفاوت می‌گیرند و جمله‌های ساخته‌شده با الحاقِ رشته‌ها در فارسی می‌شکنند. جمله‌ی استانداردِ بریف: App stores demand localization, not just translation.", examples: [{ text: "App stores demand localization, not just translation.", fa: "فروشگاه‌های اپ بومی‌سازی می‌خواهند، نه صرفاً ترجمه." }, { text: "Localize the date format: 2025-06-14 reads oddly in Persian.", fa: "قالبِ تاریخ را بومی کن: 2025-06-14 در فارسی عجیب می‌خواند." }, { text: "Concatenated strings break RTL layout — localize the whole sentence.", fa: "رشته‌های الحاق‌شده چیدمانِ راست‌به‌چپ را می‌شکنند — جمله‌ی کامل را بومی کن." }], notesFa: ["localization شامل RTL، تاریخ، پول و نمادهاست؛ ترجمه فقط بخشی از آن است.", "در پروژه‌های بین‌المللی، glossary و style guide پیش از ترجمه بسته می‌شود.", "بازگویی (paraphrase) در UI همیشه دفاعِ آخر است: متنِ دکمه کوتاه بماند."] },
      { kind: "tip", textFa: "قبل از هر ترجمه، سه سؤال بپرسید: مخاطب کیست؟ ژانر چیست؟ اثرِ مطلوب چیست؟ پاسخ‌ها نوعِ هم‌ارزی را تعیین می‌کند — نه برعکس." },
      {
        kind: "exercise", exercise: {
          kind: "translation", id: "en-c2-e067", skill: "reading",
          promptFa: "این جمله را به فارسی روان ترجمه کنید.",
          direction: "to_fa",
          source: "When the idiom dies in translation, paraphrase the sense.",
          accepted: ["وقتی اصطلاح در ترجمه می‌میرد، مفهومش را بازگو کن.", "وقتی اصطلاح در ترجمه از دست می‌رود، معنی را بازگویی کن."],
          explanationFa: "paraphrase یعنی بازگوییِ آزاد؛ وقتی شکلِ اصطلاح قابلِ انتقال نیست، مفهوم را با بازگویی نجات می‌دهیم.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "dialogue_complete", id: "en-c2-e068", skill: "vocabulary",
          promptFa: "گفت‌وگوی تیمِ محصول را کامل کنید.",
          dialogue: [
            { speaker: "PM", text: "The app must feel native in Iran: dates, currency, colors, even humor." },
            { speaker: "Developer", text: "Understood — so we need full ___, not just translated strings." },
          ],
          blankIndex: 1,
          options: ["localization", "transliteration", "calque", "equivalence"],
          answerIndex: 0,
          explanationFa: "بومی‌سازیِ تاریخ، پول و رنگ‌ها localization است؛ ترجمه فقط بخشی از آن — گزینه‌های دیگر تکنیک‌های واژگانی‌اند.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "word_order", id: "en-c2-e069", skill: "grammar",
          promptFa: "کلمه‌ها را به ترتیب درست چینید (عین‌الترجمه).",
          taskFa: "یعنی: «این عبارت به‌عنوان عین‌الترجمه از فرانسه وام گرفته شد.»",
          words: ["The", "phrase", "was", "borrowed", "as", "a", "calque", "from", "French", "."],
          answer: "The phrase was borrowed as a calque from French.",
          explanationFa: "قالبِ مجهولِ وام‌گیری: was borrowed as a calque from...؛ ترتیبِ فعلِ مجهول + قیدِ روش.",
        },
      },
    ],
  },
  {
    id: "en-c2-m7-l2", level: "C2", module: "en-c2-m7",
    title: { fa: "جهت‌گیریِ ترجمه: domestication و foreignization و compensation", en: "Translation orientation: domestication, foreignization, compensation" },
    objectivesFa: ["دوگانه‌ی ونوتی (بومی‌گرایی/بیگانه‌گرایی) را در تصمیم‌های ترجمه تحلیل کنید", "compensation را برای نجاتِ بازی‌های کلامی به‌کار ببرید", "explicitation را در ترجمه‌ی فارسی به‌عنوان ضرورتِ دستوری بشناسید"],
    estMinutes: 15,
    vocabIds: ["en-c2-w093", "en-c2-w094", "en-c2-w095", "en-c2-w096"],
    elements: [
      { kind: "explain", titleFa: "دو قطبِ ونوتی: متن به خواننده یا خواننده به متن؟", bodyFa: "domestication متن را به فرهنگِ مقصد نزدیک می‌کند — خواندنش روان و «محلی» است؛ foreignization بافتِ بیگانه را عامدانه نگه می‌دارد — خواننده حسِ سفر می‌کند. ونوتی هشدار می‌دهد domesticationِ افراطی صدای مترجم و متن را نامرئی می‌کند. قانونِ عملی: در متن‌های فرهنگ‌سنگین (شعر، دعا، آیین) foreignization؛ در راهنما و UI، domestication.", examples: [{ text: "Venuti attacks extreme domestication as erasing the translator's voice.", fa: "ونوتی بومی‌گراییِ افراطی را پاک‌کردنِ صدای مترجم می‌داند." }, { text: "Foreignization keeps the foreign texture deliberately.", fa: "بیگانه‌گرایی بافتِ بیگانه را عامدانه نگه می‌دارد." }, { text: "Translating 'brownie points' as «امتیازِ قهوه‌ای» is domestication gone wrong.", fa: "ترجمه‌ی brownie points به «امتیازِ قهوه‌ای» بومی‌گراییِ بدراه است." }], notesFa: ["دوگانه‌ی ونوتی: domestication (خواننده‌محور) در برابر foreignization (متن‌محور).", "هیچ قطبِ مطلقی نیست؛ مترجمِ حرفه‌ای per-text تصمیم می‌گیرد.", "در ترجمه‌ی شعرِ فارسی به انگلیسی، foreignization رایج است تا غزالیّت حفظ شود."] },
      { kind: "explain", titleFa: "compensation و explicitation: جبران و آشکارسازی", bodyFa: "دو ابزارِ نجات: compensation یعنی زیانِ گریزناپذیر را در نقطه‌ای دیگر جبران کن — بازیِ کلامیِ این‌جا را که می‌بازیم، در خطِ بعد می‌سازیم. explicitation یعنی ضمنیِ متن را آشکار کن، چون زبانِ مقصد می‌خواهد — فارسیِ نثرِ بلند اغلب فاعلِ حذف‌شده را می‌خواهد. فرضیه‌ی بلوم-کولکا می‌گوید متن‌های ترجمه‌شده آشکارتر از اصل‌های‌اند؛ مهارت، آشکارسازیِ به‌جا و به‌اندازه است.", examples: [{ text: "Losing the pun here, we compensate with wordplay in the next line.", fa: "بازیِ کلامیِ این‌جا را که می‌بازیم، در خطِ بعد با بازیِ واژه‌ای جبران می‌کنیم." }, { text: "Persian often needs explicitation of the dropped subject.", fa: "فارسی اغلب به آشکارسازیِ فاعلِ حذف‌شده نیاز دارد." }, { text: "We compensated for the lost rhyme with an internal echo.", fa: "قافیه‌ی ازدست‌رفته را با پژواکِ درون‌گویی جبران کردیم." }], notesFa: ["compensation نوعی «صندوقِ بیمه» است: زیان را ثبت کن و در جای دیگر بپرداز.", "explicitation به‌اندازه: هر اضافه‌ای وفاداری را می‌فرساید.", "در دفاع از ترجمه‌ی خود، نامِ تکنیک را بگوید — از compensation استفاده کردم چون ..."] },
      { kind: "tip", textFa: "در آزمون‌های ترجمه، وقتی بازیِ کلامیِ اصل باطل می‌شود، پاسخِ نمره‌آور همیشه «ترجمه‌ی تحت‌اللفظی» نیست؛ راهبردِ جبرانِ هوشمند را نشان بدهید — داور دنبالِ تصمیمِ مترجم است، نه کپی." },
      {
        kind: "exercise", exercise: {
          kind: "fill_blank", id: "en-c2-e070", skill: "vocabulary",
          promptFa: "اصطلاحِ ونوتی را بنویسید (آوردنِ متن به‌سوی خواننده).",
          sentence: "Venuti criticizes extreme ___ for hiding both the source culture and the translator's voice.",
          accepted: ["domestication"],
          hintFa: "بومی‌گرایی",
          explanationFa: "آوردنِ متن به‌سوی خواننده و نامرئی‌کردنِ بافتِ مبدأ = domestication؛ قطبِ مقابلش foreignization است.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "multiple_choice", id: "en-c2-e071", skill: "vocabulary",
          promptFa: "نامِ راهبرد را انتخاب کنید: زیانِ این‌جا، پرداختِ آن‌جا.",
          question: "Losing the pun here and recreating wordplay later in the text is called ___.",
          options: ["compensation", "explicitation", "modulation", "calque"],
          answerIndex: 0,
          explanationFa: "جبرانِ زیانِ ترجمه در نقطه‌ی دیگرِ متن تعریفِ compensation است؛ explicitation آشکارسازیِ ضمنیات است.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "translation", id: "en-c2-e072", skill: "writing",
          promptFa: "این جمله را به انگلیسی ترجمه کنید (با compensate).",
          direction: "from_fa",
          source: "ما زیانِ بازیِ کلامی را در جمله‌ی بعدی جبران کردیم.",
          accepted: ["We compensated for the lost pun in the next sentence.", "We compensated for the lost wordplay in the next sentence.", "We made up for the lost pun in the following sentence."],
          explanationFa: "قالبِ compensation: compensate for + زیان؛ بازیِ کلامی = pun/wordplay.",
        },
      },
    ],
  },
  // ---- m8: Public speaking ----
  {
    id: "en-c2-m8-l0", level: "C2", module: "en-c2-m8",
    title: { fa: "آغازینِ سخنرانی: hook و anecdote", en: "Keynote openers: hook and anecdote" },
    objectivesFa: ["سی‌ثانیه‌ی آغازین را با hook (سؤال/واقعیت/صحنه) طراحی کنید", "anecdote را برای انسانی‌کردنِ پیام به‌کار ببرید و مرزش با anecdotal evidence را بدانید", "پیامِ keynote را در یک جمله‌ی محوری خلاصه کنید"],
    estMinutes: 15,
    vocabIds: ["en-c2-w097", "en-c2-w098", "en-c2-w099", "en-c2-w100"],
    elements: [
      { kind: "explain", titleFa: "hook: سی‌ثانیه‌ای که همه‌چیز را می‌بندد", bodyFa: "سخنرانیِ خوب از شماره‌ی یک شروع نمی‌شود؛ از یک قلاب شروع می‌شود: سؤالِ بی‌پاسخ، آمارِ تکان‌دهنده، یا یک صحنه‌ی روایی. hook کارِ فیزیکی دارد: گوش‌های سالن را تا پایانِ جمله‌ی دوم نگه می‌دارد. قاعده‌ی طلایی: hook → وعده‌ی پیام (one sentence) → نقشه‌ی راه. keynote اسمش از موسیقی است: نُتِ کلیدی که کلِ قطعه را تنظیم می‌کند.", examples: [{ text: "Open with a hook: a question, a fact, a scene.", fa: "با یک قلاب آغاز کن: یک سؤال، یک واقعیت، یک صحنه." }, { text: "Her keynote opened with a single statistic: 'Eleven seconds. That's all it took.'", fa: "سخنرانیِ محوری‌اش با یک عدد گشود: «یازده ثانیه. همین و بس.»" }, { text: "Promise the takeaway early: 'By the end, you'll know the one metric that matters.'", fa: "پیام را زود وعده بده: «در پایان، همان یک سنجه‌ی مهم را می‌دانید.»" }], notesFa: ["keynote speech/address؛ گوینده‌اش keynote speaker.", "hook در آهنگ‌سازی هم همان قلابِ ملودیک است — مفهومِ مشترک: نگه‌داشتنِ مخاطب.", "آغازِ متعارفِ ضعیف: Good morning, my name is... — سالن را می‌خواباند."] },
      { kind: "explain", titleFa: "anecdote: انسان‌سازی با یک خاطره‌ی کوتاه", bodyFa: "یک anecdote سی‌ثانیه‌ای، پیامِ انتزاعی را انسانی می‌کند: آدم، مکان، چرخش، درس. قاعده: یک anecdote برای یک پیام — بیش از آن، نمایشِ شخصی است. مرزِ مهم: در خطابه حیاتی است، در متنِ پژوهشی anecdotal evidence بارِ منفی دارد و داورها ردش می‌کنند — یک واژه، دو بافتِ متضاد.", examples: [{ text: "A thirty-second anecdote humanized the CEO's speech.", fa: "یک خاطره‌ی سی‌ثانیه‌ای، سخنرانیِ مدیرعامل را انسانی کرد." }, { text: "Start the anecdote in the middle of the action: 'The alarm went off at 3 a.m.'", fa: "خاطره را از میانه‌ی ماجرا آغاز کن: «ساعت سهِ شب آژیر رفت.»" }, { text: "In academic writing, anecdotal evidence is dismissed; in keynotes, it captivates.", fa: "در نوشتارِ پژوهشی شاهدِ خاطره‌ای رد می‌شود؛ در سخنرانی مسحور می‌کند." }], notesFa: ["تلفظ: «اَنیک‌دوت» — بدونِ «دو»ی طولانی.", "ساختارِ استاندارد: context → twist → lesson، در سه جمله.", "captivate قوی‌تر از attract است: توجه را اسیر می‌کند (هم‌خانواده‌ی captive)."] },
      { kind: "tip", textFa: "برای IELTS Speaking بخشِ دوم، ساختارِ hook–story–lesson را به‌عنوان پاسخِ دو دقیقه‌ای تمرین کنید؛ همین قالبِ سخنرانی، نمره‌ی Fluency و Coherence را بالا می‌برد." },
      {
        kind: "exercise", exercise: {
          kind: "multiple_choice", id: "en-c2-e073", skill: "vocabulary",
          promptFa: "واژه‌ی قلابِ آغازین را انتخاب کنید.",
          question: "Your first thirty seconds need a ___: a question, a fact or a scene.",
          options: ["hook", "cadence", "rapport", "tribute"],
          answerIndex: 0,
          explanationFa: "قلابِ آغازینِ سخنرانی hook است؛ cadence ریتمِ کلام، rapport هم‌ذات‌پنداری و tribute بزرگداشت.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "fill_blank", id: "en-c2-e074", skill: "vocabulary",
          promptFa: "واژه‌ی خاطره‌ی کوتاه را بنویسید.",
          sentence: "A thirty-second ___ about a missed flight humanized the CEO's keynote.",
          accepted: ["anecdote"],
          hintFa: "خاطره‌ی کوتاهِ روایی",
          explanationFa: "خاطره‌ی کوتاهِ روایی برای انسانی‌کردنِ پیام anecdote است — با تلفظِ «اَنیک‌دوت».",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "word_order", id: "en-c2-e075", skill: "grammar",
          promptFa: "کلمه‌ها را به ترتیب درست چینید.",
          taskFa: "یعنی: «او بدونِ حتی یک اسلاید، سالن را مسحور کرد.»",
          words: ["She", "captivated", "the", "room", "without", "a", "single", "slide", "."],
          answer: "She captivated the room without a single slide.",
          explanationFa: "قالبِ captivate + مکان/مخاطب + without: ساختِ ساده‌ی گذشته با قیدِ بدونِ.",
        },
      },
    ],
  },
  {
    id: "en-c2-m8-l1", level: "C2", module: "en-c2-m8",
    title: { fa: "ژانرهای سخت: eulogy و toast", en: "Hard genres: eulogy and toast" },
    objectivesFa: ["ساختارِ سه‌ضربِ eulogy (خاطره، ویژگی، درسِ زندگی) را بشناسید", "toast را کوتاه، ضربتی و با یک شادباشِ روشن اجرا کنید", "صفتِ poignant را برای لحظه‌های ژرفِ ژانرهای سوگ و شادمانی به‌کار ببرید"],
    estMinutes: 15,
    vocabIds: ["en-c2-w101", "en-c2-w102", "en-c2-w103", "en-c2-w104"],
    elements: [
      { kind: "explain", titleFa: "eulogy و tribute: سخن گفتن برای فقدان و بزرگی", bodyFa: "eulogy مرثیه‌ی رسمیِ مراسمِ درگذشت است: خاطره‌ی مشخص، ویژگیِ انسانی، و درسِ زندگی — بدونِ خطابه و ادعا. tribute بزرگداشت است و برای زنده‌ها هم می‌آید: pay tribute to. فرقِ ظریفش: eulogy ژانرِ سوگ است، tribute ژانرِ ستایش در هر بافتی. در هر دو، یک خاطره‌ی کوچکِ واقعی از هر تحسینِ کلی قوی‌تر است.", examples: [{ text: "He delivered a moving eulogy at the memorial.", fa: "در بزرگداشت، مرثیه‌ای تأثربر خواند." }, { text: "The film is a tribute to the studio's early animators.", fa: "این فیلم بزرگداشتی است برای انیماتورهای اولیه‌ی استودیو." }, { text: "End the eulogy with her own words, not yours.", fa: "مرثیه را با سخنِ خودِ او ببند، نه سخنِ تو." }], notesFa: ["قالب: deliver/give a eulogy؛ تلفظ «یولِجی».", "pay tribute to sb/sth قالبِ ثابتِ بزرگداشت است.", "در مرثیه، جزئیاتِ کوچک (پارکینگِ همیشه اشتباه) از صفاتِ بزرگ مؤثرتر است."] },
      { kind: "explain", titleFa: "toast و poignant: ضربتِ کوتاه و ضربه‌ی ژرف", bodyFa: "toast انگلیسی کوتاه است: معرفی (Everyone, raise your glasses)، یک خاطره یا یک ویژگی، و یک شادباشِ روشن (To the happy couple!). طولِ ایده‌آل زیرِ یک دقیقه. poignant صفتِ لحظه‌های ژرف و دل‌خراش است — و تلفظش آزمون است: «پوی‌نی‌اِنت»، غ خوانده نمی‌شود. یک جمله‌ی poignant پایانی، سالن را خاموش می‌کند و اجرا را یادماندنی می‌سازد.", examples: [{ text: "Raise a toast to the retiring editor.", fa: "به افتخارِ سردبیرِ بازنشسته سلام‌نوشی کنیم." }, { text: "Keep the toast under a minute — one memory, one wish.", fa: "تُست را زیرِ یک دقیقه نگه دار — یک خاطره، یک آرزو." }, { text: "A poignant final line left the hall silent.", fa: "خطِ پایانیِ دل‌خراش، سالن را خاموش گذاشت." }], notesFa: ["give/propose a toast؛ toast در معنای «نانِ برشته» جدا است — بافت می‌بندد.", "در toast، شادباش با To... آغاز می‌شود و سالن تکرار می‌کند.", "poignant با touching نزدیک است اما ادبی‌تر و تلخ‌تر."] },
      { kind: "tip", textFa: "در مراسم‌های انگلیسی‌زبان، طولِ سخن نشانه‌ی احترام نیست: toast را زیرِ یک دقیقه و eulogy را حدودِ پنج دقیقه نگه دارید؛ بلندیِ سخن در سوگ، بارِ ناخواسته می‌گذارد." },
      {
        kind: "exercise", exercise: {
          kind: "dialogue_complete", id: "en-c2-e076", skill: "vocabulary",
          promptFa: "تُستِ عروسی را کامل کنید.",
          dialogue: [
            { speaker: "Best man", text: "Everyone, raise your glasses — I'd like to propose a ___ to the happy couple." },
            { speaker: "Guests", text: "To the happy couple!" },
          ],
          blankIndex: 0,
          options: ["toast", "eulogy", "keynote", "diatribe"],
          answerIndex: 0,
          explanationFa: "قالبِ سلام‌نوشی: propose a toast to...؛ eulogy ژانرِ سوگ است و diatribe خطابه‌ی پرخاش.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "translation", id: "en-c2-e077", skill: "reading",
          promptFa: "این جمله را به فارسی روان ترجمه کنید.",
          direction: "to_fa",
          source: "A poignant final line left the hall silent.",
          accepted: ["خطِ پایانیِ دل‌خراش، سالن را خاموش کرد.", "جمله‌ی پایانیِ تأثربر، سالن را ساکت گذاشت."],
          explanationFa: "poignant یعنی دل‌خراش و ژرف؛ «خاموش کرد» ظرافتِ سکوتِ سالن را می‌رساند.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "matching", id: "en-c2-e078", skill: "vocabulary",
          promptFa: "هر واژه‌ی ژانرهای مراسم را به معنی‌اش وصل کنید.",
          pairs: [{ a: "eulogy", b: "مرثیه‌ی رسمیِ درگذشته" }, { a: "tribute", b: "بزرگداشت؛ ادایِ احترام" }, { a: "toast", b: "تُست؛ سلام‌نوشیِ رسمی" }, { a: "poignant", b: "دل‌خراش و ژرف" }],
          explanationFa: "سه ژانر و یک صفت: مرثیه (eulogy)، بزرگداشت (tribute)، سلام‌نوشی (toast) و صفتِ لحظه‌های ژرف (poignant).",
        },
      },
    ],
  },
  {
    id: "en-c2-m8-l2", level: "C2", module: "en-c2-m8",
    title: { fa: "بلاغتِ اجرا: cadence و inflection و rapport", en: "Rhetorical delivery: cadence, inflection, rapport" },
    objectivesFa: ["ریتمِ کلام (cadence) را برای برجسته‌سازیِ نکات طراحی کنید", "آهنگِ کلام (inflection) را روی واژه‌های کلیدی به‌کار ببرید", "rapport را با تماسِ چشمی و پرسش‌گری در چند دقیقه بسازید"],
    estMinutes: 15,
    vocabIds: ["en-c2-w105", "en-c2-w106", "en-c2-w107", "en-c2-w108"],
    elements: [
      { kind: "explain", titleFa: "cadence و inflection: موسیقیِ متنِ خوب", bodyFa: "متنِ خوب با اجرای صاف می‌میرد. cadence ریتمِ آغاز و فرودِ جمله‌هاست: جمله‌های پیروزی را با فرودِ کوتاه ببندید (cadence drop)، جمله‌های پرسشی را معلق نگه دارید. inflection آهنگِ درونِ جمله است: روی واژه‌ی کلیدی بالا بروید، روی نتیجه پایین بیایید. تمرینِ ساده: همان جمله را سه بار بخوانید — یک‌بار صاف، یک‌بار با تکیه‌ی ابتدایی، یک‌بار با تکیه‌ی پایانی — و خودتان گوش کنید.", examples: [{ text: "Vary your cadence or the audience drifts.", fa: "ریتمِ کلامت را عوض کن وگرنه حاضران آواره می‌شوند." }, { text: "Flat inflection kills even good content.", fa: "آهنگِ صاف، حتی محتوای خوب را می‌کشد." }, { text: "Drop the cadence on the last word: 'And we shipped.'", fa: "روی واژه‌ی آخر فرود بیا: «و ما فرستادیم.»" }], notesFa: ["rising/falling inflection دو آهنگِ اصلی‌اند.", "جمله‌های کوتاهِ پایان‌بخش با مکث، جایگزینِ هر بلاغتِ گران‌قیمت است.", "ضبطِ صدای خودتان تنها آزمونِ واقعیِ cadence است."] },
      { kind: "explain", titleFa: "rapport: سه دقیقه تا هم‌ذات‌پنداری", bodyFa: "rapport یعنی پلِ زنده‌ی میانِ گوینده و حاضران — و ساختنش تکنیک دارد: تماسِ چشمیِ چرخشی (سه‌ثانیه با هر ناحیه)، یک ارجاعِ محلی به تالار یا شهر، و پرسش‌گریِ دست‌بلند. تلفظش فرانسه‌مانده است: «راپور» — t خوانده نمی‌شود. در نقدِ اجرا، عبارتِ build rapport with the audience قالبِ ثابت است.", examples: [{ text: "Eye contact builds rapport fast.", fa: "تماسِ چشمی به‌سرعت هم‌ذات‌پنداری می‌سازد." }, { text: "Open with a nod to the host city — instant rapport.", fa: "با اشاره‌ای به شهرِ میزبان آغاز کن — هم‌ذات‌پنداریِ فوری." }, { text: "Old schools taught elocution as a discipline; today we call it vocal delivery.", fa: "مکتب‌های قدیم فنِ ادای کلام را رشته می‌دانستند؛ امروزش می‌گوییم اجرای صوتی." }], notesFa: ["قالب: build (up) rapport with sb.", "elocution اصطلاحی کلاسیک برای فنِ ادای کلام است.", "rapport در مذاکره هم کلیدی است: نخستین پنج دقیقه تعیین‌کننده‌تر از جدولِ اعداد است."] },
      { kind: "tip", textFa: "در IELTS Speaking، همین سه ابزار نمره‌ی Pronunciation را می‌سازند: آهنگِ درست (intonation)، ریتمِ جمله (sentence stress) و مکثِ به‌جا — داور گوش می‌دهد، نه فقط واژه‌ها را." },
      {
        kind: "exercise", exercise: {
          kind: "multiple_choice", id: "en-c2-e079", skill: "vocabulary",
          promptFa: "واژه‌ی ریتمِ کلام را انتخاب کنید.",
          question: "Vary your ___ or the audience drifts off by minute three.",
          options: ["cadence", "verbatim", "rigor", "grant"],
          answerIndex: 0,
          explanationFa: "ریتمِ آغاز و فرودِ جمله‌ها cadence است؛ verbatim یعنی عین‌العباره و rigor سخت‌گیریِ روش‌شناختی.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "fill_blank", id: "en-c2-e080", skill: "vocabulary",
          promptFa: "واژه‌ی هم‌ذات‌پنداری را بنویسید.",
          sentence: "Eye contact builds ___ with the audience within minutes.",
          accepted: ["rapport"],
          hintFa: "پلِ زنده با حاضران",
          explanationFa: "قالبِ ثابت: build rapport with the audience؛ تلفظ «راپور»، بدونِ t.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "error_detection", id: "en-c2-e081", skill: "grammar",
          promptFa: "بخش نادرست جمله را پیدا کنید.",
          sentence: "Flat inflections kills even good content.",
          options: ["Flat", "inflections", "kills", "good content"],
          answerIndex: 2,
          correction: "kill",
          explanationFa: "فاعلِ جمع (inflections) فعلِ جمع می‌خواهد: kill؛ هماهنگیِ فاعل-فعلِ پایه.",
          correctedSentence: "Flat inflections kill even good content.",
        },
      },
    ],
  },
  // ---- m9: C2 capstone ----
  {
    id: "en-c2-m9-l0", level: "C2", module: "en-c2-m9",
    title: { fa: "دفاعِ پایان‌نامه: viva و rigor", en: "Thesis defense: the viva" },
    objectivesFa: ["ساختارِ viva را توصیف کنید: عرضه، بازجوییِ متقابل، جمع‌بندی", "rigor را در پاسخِ به سؤال‌های روش‌شناختی به‌کار ببرید", "تفاوتِ dissertation و thesis را در بافت‌های بریتانیایی و آمریکایی تشخیص دهید"],
    estMinutes: 15,
    vocabIds: ["en-c2-w109", "en-c2-w110", "en-c2-w111", "en-c2-w112"],
    elements: [
      { kind: "explain", titleFa: "viva: سه ساعتِ گفت‌وگوی سخت اما مؤدبانه", bodyFa: "viva (کوتاه‌شده‌ی viva voce، «به‌صورتِ شفاهی») دفاعِ بریتانیاییِ پایان‌نامه است: دو داور (یکی بیرونی)، سه ساعت گفت‌وگو، و نتیجه‌های استاندارد: pass، minor revisions، major revisions. آمریکایی‌ها می‌گویند oral defense. قاعده‌ی طلاییِ پاسخ‌گویی: قبل از جواب، سؤال را بازگویی کنید (If I understand correctly, you're asking whether...) — هم وقت می‌خری، هم نشان می‌دهی دقیق شنیده‌ای.", examples: [{ text: "The viva lasted three hours and both examiners took notes.", fa: "دفاع سه ساعت طول کشید و هر دو داور یادداشت برمی‌داشتند." }, { text: "Her dissertation passed with minor revisions.", fa: "پایان‌نامه‌اش با اصلاحاتِ جزئی پذیرفته شد." }, { text: "If I understand correctly, you're questioning the sample size — let me address that.", fa: "اگر درست فهمیده‌ام، حجمِ نمونه را زیرِ سؤال می‌برید — بگذار پاسخ دهم." }], notesFa: ["تفاوتِ امریکی/بریتانیایی: dissertation و thesis جایشان عوض است!", "تلفظِ viva: «وایوَ» — از لاتینِ viva voce.", "در دفاع، phrase بازگوییِ سؤال، نرخِ پاسخ‌های مؤثر را بالا می‌برد."] },
      { kind: "explain", titleFa: "rigor و cross-examine: سخت‌گیری و زیرِ فشار", bodyFa: "داورها یک واژه‌ی ستایشی دارند: rigor — سخت‌گیریِ روش‌شناختی. و یک ابزارِ آزمون: cross-examine، بازجوییِ متقابل از بافتِ دادگاه — سؤال‌های پشتِ‌سرهم برای آزمودنِ مرزِ ادعاها. پاسخِ حرفه‌ای سه‌ضرب است: acknowledge (نکته‌ی درستِ داور)، defend (دلایلِ خودت با rigor)، concede (آنچه واقعاً محدودیت است). جمله‌ی نمونه: You're right that the sample is small; what it lacks in breadth it gains in depth, as Section 4 shows.", examples: [{ text: "The committee praised the statistical rigor of the study.", fa: "کمیته سخت‌گیریِ آماریِ پژوهش را ستود." }, { text: "Expect the external examiner to cross-examine your methods.", fa: "منتظر باشید داورِ بیرونی روش‌هایتان را زیرِ فشار ببرد." }, { text: "Academic rigor means every claim travels with its evidence.", fa: "سخت‌گیریِ علمی یعنی هر ادعا با شاهدش سفر می‌کند." }], notesFa: ["املای بریتانیایی rigour؛ در هر دفاع و داوری پرمصرف است.", "cross-examination اسمِ بازجوییِ متقابل است.", "در پاسخ، concede کردنِ محدودیتِ واقعی اعتمادِ داور را می‌خرد — انکارِ همه‌چیز می‌سوزاند."] },
      { kind: "tip", textFa: "برای هر مصاحبه‌ی فنی، لیستِ ده سؤالِ «کُشنده» را از قبل بنویسید و برای هرکدام یک پاسخِ سه‌ضرب (acknowledge–defend–concede) تمرین کنید؛ همین آمادگی، تفاوتِ minor و major revisions است." },
      {
        kind: "exercise", exercise: {
          kind: "multiple_choice", id: "en-c2-e082", skill: "vocabulary",
          promptFa: "اصطلاحِ بریتانیاییِ دفاعِ شفاهی را انتخاب کنید.",
          question: "In British universities, the oral defense of a PhD is called the ___.",
          options: ["viva", "abstract", "grant", "warranty"],
          answerIndex: 0,
          explanationFa: "دفاعِ شفاهیِ بریتانیایی viva (از viva voce) است؛ معادلِ آمریکایی oral defense.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "fill_blank", id: "en-c2-e083", skill: "vocabulary",
          promptFa: "واژه‌ی سخت‌گیریِ روش‌شناختی را بنویسید.",
          sentence: "The committee praised the statistical ___ of the study.",
          accepted: ["rigor", "rigour"],
          hintFa: "دقتِ پژوهشی",
          explanationFa: "سخت‌گیریِ روش‌شناختی rigor است (بریتانیایی: rigour) — ستایشِ استانداردِ داورها.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "word_order", id: "en-c2-e084", skill: "grammar",
          promptFa: "کلمه‌ها را به ترتیب درست چینید (هشدارِ پیش از دفاع).",
          taskFa: "یعنی: «منتظر باشید داورِ بیرونی روزِ جمعه روش‌هایت را زیرِ فشار ببرد.»",
          words: ["Expect", "the", "external", "examiner", "to", "cross-examine", "your", "methodology", "on", "Friday", "."],
          answer: "Expect the external examiner to cross-examine your methodology on Friday.",
          explanationFa: "قالبِ expect + مفعول + to + فعل: expect sb to do sth؛ cross-examine فعلِ تقسیم‌نشدنی است.",
        },
      },
    ],
  },
  {
    id: "en-c2-m9-l1", level: "C2", module: "en-c2-m9",
    title: { fa: "grant proposal: feasibility و milestones", en: "Grant proposals: feasibility and milestones" },
    objectivesFa: ["ساختارِ grant proposal را بنویسید: مسئله، روش، بودجه، نشر", "feasibility را با گاه‌شمار و بودجه اثبات کنید", "milestones و allocate را در برنامه‌ی اجرایی به‌کار ببرید"],
    estMinutes: 15,
    vocabIds: ["en-c2-w113", "en-c2-w114", "en-c2-w115", "en-c2-w116"],
    elements: [
      { kind: "explain", titleFa: "grant: پولِ با قاعده", bodyFa: "grant کمک‌هزینه‌ی پژوهشی است که نهادِ حامی می‌دهد: win/receive a grant. proposal درخواست‌نامه‌ای است که باید سه چیز را اثبات کند: اهمیتِ مسئله، توانِ تیم، و feasibility — امکان‌پذیریِ عملی با همین بودجه و همین گاه‌شمار. اعضای پانل اول feasibility را می‌سنجند: صفتش feasible و سؤالِ همیشگی‌شان: Can this team deliver this on this budget?", examples: [{ text: "The team won a three-year grant for coastal research.", fa: "تیم گرنتی سه‌ساله برای پژوهشِ ساحلی برد." }, { text: "Panel members questioned the feasibility of fieldwork in winter.", fa: "اعضای پانل از امکان‌پذیریِ کارِ میدانی در زمستان پرسیدند." }, { text: "The proposal is feasible only if two field assistants are funded.", fa: "این طرح فقط با تأمینِ دو دستیارِ میدانی عملی است." }], notesFa: ["grant proposal و grant writing حرفه‌ای جداگانه‌اند.", "فعلِ grant به‌معنای «اعطا کردن» هم هست: grant permission.", "در proposal، هر ادعا را با یک شماره یا یک سند ببندید — پانل خاطره‌ای نمی‌خواهد."] },
      { kind: "explain", titleFa: "milestones و allocate: نقشه و پول", bodyFa: "بخشِ اجراییِ proposal دو ابزار دارد: milestones (نقاطِ گذرِ زمان‌دار) و بودجه‌ی allocate‌شده. جفتِ ثابتِ جدول‌ها: milestones & deliverables — یکی زمان را می‌بندد، دیگری محصولِ تحویلی را. جمله‌ی استانداردِ بودجه: Allocate 15% of the budget to dissemination — نشرِ یافته‌ها را جدی بگیرید؛ پانل‌ها به آن نمره می‌دهند.", examples: [{ text: "Deliverable milestones keep funders calm.", fa: "سنگ‌میل‌های تحویل‌شدنی، حامیانِ مالی را آرام نگه می‌دارد." }, { text: "Allocate 15% of the budget to dissemination.", fa: "۱۵٪ بودجه را به نشرِ یافته‌ها تخصیص دهید." }, { text: "Each milestone maps to a deliverable and a payment stage.", fa: "هر سنگ‌میل به یک محصولِ تحویلی و یک مرحله‌ی پرداخت وصل است." }], notesFa: ["milestone نقطه‌ی گذر است؛ deliverable محصولِ تحویلی — هر دو را جدول کنید.", "allocate sth to/for sth؛ اسمش allocation.", "بودجه‌ی بدونِ justification (توجیهِ هر سطر) رد می‌شود."] },
      { kind: "tip", textFa: "قاعده‌ی سرانگشتیِ proposal: هر ادعا = یک سند. در آزمون‌های Writing آکادمیک همین قاعده نمره می‌دهد: هر ادعا با یک ارجاع یا یک عددِ دقیق بیاید." },
      {
        kind: "exercise", exercise: {
          kind: "matching", id: "en-c2-e085", skill: "vocabulary",
          promptFa: "هر واژه‌ی proposal را به معنی‌اش وصل کنید.",
          pairs: [{ a: "grant", b: "کمک‌هزینه‌ی پژوهشی" }, { a: "feasibility", b: "امکان‌پذیریِ عملی" }, { a: "milestone", b: "نقطه‌عطفِ زمان‌دارِ پروژه" }, { a: "allocate", b: "تخصیص دادن؛ سهم‌بندی کردن" }],
          explanationFa: "چهار واژه‌ی بودجه و اجرا: پول (grant)، امکان‌سنجی (feasibility)، زمان‌بندی (milestone) و تخصیص (allocate).",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "translation", id: "en-c2-e086", skill: "writing",
          promptFa: "این جمله را به انگلیسی ترجمه کنید (با feasibility).",
          direction: "from_fa",
          source: "اعضای پانل از امکان‌پذیریِ کارِ میدانی در زمستان ابرازِ تردید کردند.",
          accepted: ["The panel members questioned the feasibility of fieldwork in winter.", "Panel members questioned the feasibility of winter fieldwork.", "The panel questioned the feasibility of fieldwork in winter."],
          explanationFa: "امکان‌پذیری = feasibility؛ ابرازِ تردید = question/doubt — قالبِ رایجِ جلساتِ پانل.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "fill_blank", id: "en-c2-e087", skill: "vocabulary",
          promptFa: "فعلِ تخصیص را به‌شکلِ امری بنویسید.",
          sentence: "___ 15% of the budget to dissemination and outreach.",
          accepted: ["Allocate"],
          hintFa: "سهم‌بندی کردن",
          explanationFa: "در جدول‌های بودجه، فعلِ امری allocate استاندارد است: Allocate X% of the budget to...",
        },
      },
    ],
  },
  {
    id: "en-c2-m9-l2", level: "C2", module: "en-c2-m9",
    title: { fa: "rebuttal letter و پایانِ مسیر: vindicate و culmination", en: "The rebuttal letter and the road's end: vindicate, culmination" },
    objectivesFa: ["نامه‌ی rebuttal را با نقلِ verbatim و پاسخِ سه‌ضرب بنویسید", "vindicate را برای اثباتِ درستی با داده‌ی تازه به‌کار ببرید", "پایانِ مسیرِ آموختن را با culmination توصیف کنید و اختلاف‌ها را amicable ببندید"],
    estMinutes: 15,
    vocabIds: ["en-c2-w117", "en-c2-w118", "en-c2-w119", "en-c2-w120"],
    elements: [
      { kind: "explain", titleFa: "rebuttal: نقد را عیناً نقل کن، سپس سه‌ضرب پاسخ بده", bodyFa: "نامه‌ی rebuttal (جوابیه) آخرین هنرِ نویسنده‌ی آکادمیک است: نقدِ داور را verbatim — عین‌العباره — نقل کن، بعد با سه‌ضربِ acknowledge–act–evidence پاسخ بده. اگر داده‌ی تازه ادعایت را تأیید کند، فعلش vindicate است: The replication study vindicated the original findings. جمله‌ی طلاییِ آغاز: We thank the reviewer for this careful reading and quote the comment in full.", examples: [{ text: "Quote the reviewer verbatim before answering.", fa: "پیش از پاسخ، سخنِ داور را عیناً نقل کن." }, { text: "The replication study vindicated the original authors after years of doubt.", fa: "پژوهشِ بازتکرار پس از سال‌ها تردید، نویسندگانِ اولیه را مبرا کرد." }, { text: "The new dataset vindicates the claim that the effect is robust.", fa: "مجموعه‌داده‌ی تازه درستیِ «پایدار بودنِ اثر» را اثبات می‌کند." }], notesFa: ["verbatim تلفظ: «وِربِیتِم»؛ نقلِ عین‌العباره احترامِ حرفه‌ای است.", "vindicate یعنی مبرا و درست‌آمدن نشان‌دادن — ربطی به revenge ندارد!", "نقلِ verbatim دو کار می‌کند: داور را جدی می‌گیرد و پاسخ‌ات را قابلِ ردیابی می‌کند."] },
      { kind: "explain", titleFa: "culmination و amicable: بستنِ درست", bodyFa: "دو واژه برای پایان‌ها: culmination نقطه‌ی اوجِ یک مسیرِ صعودی است — The defense is the culmination of four years' work؛ فقط «آخر» نیست، بلندترین نقطه است. amicable برای اختلاف‌هایی است که با سازش تمام می‌شوند: The disagreement ended amicably — و یادتان باشد amicable ≠ amiable: یکی برای جدایی‌ها و دعواهاست، دیگری صفتِ شخصیتِ دوست‌داشتنی. در نامه‌های حرفه‌ای، پایانِ amicable حرفه‌ای‌ترین حالتِ ممکن است.", examples: [{ text: "The defense is the culmination of four years' work.", fa: "دفاع، اوجِ چهار سال کار است." }, { text: "The disagreement ended amicably.", fa: "اختلاف با سازش پایان یافت." }, { text: "They parted amicably and cited each other ever since.", fa: "با سازش از هم جدا شدند و از آن پس به هم ارجاع می‌دهند." }], notesFa: ["قالب: the culmination of + مسیر/کارِ بلند.", "amicable divorce/settlement/disagreement قالب‌های ثابت‌اند.", "در سخنرانیِ پایان‌دوره، culmination واژه‌ی طلاییِ جمع‌بندی است."] },
      { kind: "tip", textFa: "در هر پاسخِ به نقد، اول نقلِ verbatim، بعد قدردانیِ صادقانه، بعد سه‌ضرب — همین ترتیبِ ثابت، در داوری‌های واقعی و در آزمون‌های Writing، بیشترین اعتماد را می‌خرد." },
      {
        kind: "exercise", exercise: {
          kind: "multiple_choice", id: "en-c2-e088", skill: "vocabulary",
          promptFa: "فعلِ اثباتِ درستی را انتخاب کنید.",
          question: "The replication study ___ the original authors after years of doubt.",
          options: ["vindicated", "litigated", "mandated", "insinuated"],
          answerIndex: 0,
          explanationFa: "اثباتِ درستی و مبرا کردنِ اشتباه‌شده‌ها = vindicate؛ litigate دادگاهی کردن و insinuate تلویحِ موذیانه است.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "translation", id: "en-c2-e089", skill: "reading",
          promptFa: "این جمله را به فارسی روان ترجمه کنید.",
          direction: "to_fa",
          source: "The disagreement ended amicably.",
          accepted: ["اختلاف با سازش پایان یافت.", "اختلاف به‌طورِ دوستانه حل‌وفصل شد."],
          explanationFa: "amicable برای اختلاف‌های دوستانه‌پایان‌یافته است؛ «با سازش» یا «دوستانه» ظرافتش را می‌رساند.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "word_order", id: "en-c2-e090", skill: "grammar",
          promptFa: "کلمه‌ها را به ترتیب درست چینید (جمله‌ی جمع‌بندی).",
          taskFa: "یعنی: «دفاع، اوجِ چهار سال کار است.»",
          words: ["The", "defense", "is", "the", "culmination", "of", "four", "years", "of", "work", "."],
          answer: "The defense is the culmination of four years of work.",
          explanationFa: "قالبِ the culmination of + مسیر: اوجِ یک کارِ بلند؛ ترتیبِ ساده‌ی فعلِ پیوندی is.",
        },
      },
    ],
  },
];

export const c2Dialogues: StructuredDialogue[] = [
  {
    id: "en-c2-dlg-12",
    level: "C2",
    titleFa: "نشستِ بازبینیِ قرارداد",
    situationFa: "پیش از امضای قراردادِ پلتفرم، دو بندِ پرخطر را با وکیلِ طرفِ مقابل بازخوانی می‌کنید: جبرانِ خسارت و قوه‌ی قهریه؛ با شرطِ مؤدبانه و redline جلو می‌روید.",
    lines: [
      { speaker: "You", text: "Before we sign, I need clarity on two clauses — indemnification and force majeure.", fa: "پیش از امضا، دو بند را شفاف کنیم — جبرانِ خسارت و قوه‌ی قهریه." },
      { speaker: "Maya", text: "Fair. Under the indemnity clause, the vendor indemnifies you against third-party claims arising from the platform.", fa: "منصفانه است. طبق بندِ جبران، فروشنده خسارتِ ادعاهای ثالثِ ناشی از پلتفرم را به شما جبران می‌کند." },
      { speaker: "You", text: "And what counts as force majeure? I want war, flood and official lockdowns named explicitly.", fa: "و چه چیزی قوه‌ی قهریه شمرده می‌شود؟ می‌خواهم جنگ، سیل و قرنطینه‌ی رسمی صریحاً ذکر شوند." },
      { speaker: "Maya", text: "All three are listed. A slow quarter is not — the courts have been strict on that.", fa: "هر سه ذکر شده‌اند. فصلی که فروش کند نه — دادگاه‌ها در این‌بار سخت‌گیر بوده‌اند." },
      { speaker: "You", text: "Then clause 9 works for us, provided that the notice period for invoking it extends to thirty days.", fa: "پس بندِ ۹ برای ما کار می‌کند، به‌شرطِ آنکه دوره‌ی اطلاع‌رسانی برای استناد به آن به سی روز برسد." },
      { speaker: "Maya", text: "Acceptable. I'll redline the period and send the revised draft today.", fa: "قابلِ قبول است. دوره را قرمزنویسی می‌کنم و پیش‌نویسِ اصلاح‌شده را امروز می‌فرستم." },
      { speaker: "You", text: "Good. And if a dispute ever does arise, we arbitrate in London — as drafted.", fa: "خوب. و اگر روزی اختلافی دربیاید، در لندن داوری می‌کنیم — همان‌طور که نوشته شده." },
    ],
    exerciseIds: ["en-c2-e046", "en-c2-e047", "en-c2-e048"],
  },
  {
    id: "en-c2-dlg-13",
    level: "C2",
    titleFa: "تحلیلِ کم‌گویی در مصاحبه‌ی تلویزیونی",
    situationFa: "دو همکار مصاحبه‌ی سخنگوی وزارت را واگوشه‌ای تحلیل می‌کنند: understatement، downplay و کنایه‌ی مؤدبانه را می‌شمارند.",
    lines: [
      { speaker: "Neda", text: "Did you catch the minister's interview? She called the outage 'a minor blip in an excellent year'.", fa: "مصاحبه‌ی وزیر را دیدی؟ قطعی را «لغزشِ کوچکی در سالی عالی» خواند." },
      { speaker: "You", text: "That's textbook understatement — millions lost power, and it's a blip.", fa: "این همان کم‌گوییِ کتاب‌درسی است — میلیون‌ها نفر بی‌برق ماندند و آن لغزشِ کوچک است." },
      { speaker: "Neda", text: "The host pressed her for the exact figure, and she equivocated for two minutes.", fa: "مجری برای عددِ دقیق فشار آورد و او دو دقیقه دوپهلو حرف زد." },
      { speaker: "You", text: "Classic downplay: she never denied the failure, she simply made it small.", fa: "کوچک‌سازیِ کلاسیک: هرگز خطا را انکار نکرد؛ فقط کوچکش کرد." },
      { speaker: "Neda", text: "And her compliment to the regulator felt like innuendo — 'as diligent as ever, of course'.", fa: "و تعریفش از نهادِ ناظر کنایه‌وار بود — «همان‌طور که همیشه، کوشا البته»." },
      { speaker: "You", text: "Read between the lines: tacit criticism, delivered with a smile. That's C2 listening.", fa: "میانِ سطرها بخوان: نقدِ ضمنی، با لبخند. این همان شنیدنِ سطحِ C2 است." },
    ],
    exerciseIds: ["en-c2-e055", "en-c2-e056", "en-c2-e057"],
  },
];

export const c2Culture: CultureNote[] = [
  {
    id: "en-c2-cul-10",
    level: "C2",
    titleFa: "هنرِ کم‌گویی: وقتی بریتانیایی‌ها معنیِ برعکس می‌گویند",
    bodyFa: "در فرهنگِ بریتانیایی، جمله‌ها اغلب لایه‌ای زیرِ لایه دارند و «کم‌گویی» (understatement) هم خونسردی است و هم ادب و هم گاه عمیق‌ترین شکلِ همدلی. وقتی همکار می‌گوید It's not the best news، خبری تلخ در راه است؛ وقتی درباره‌ی فرسودگیِ شغلی می‌گوید I'm a bit tired، یعنی دیگر توانِ این هفته را ندارد؛ و وقتی از کوه‌نوردیِ در طوفان می‌گوید The weather wasn't entirely on our side، بدانید که جان‌شان به لب رسیده بوده. جدولِ رمزگشاییِ جلساتِ کاریِ لندن، دستورِ کتبیِ دیپلمات‌هاست: With the greatest respect یعنی «داری اشتباه می‌کنی»؛ I hear what you say یعنی «قبول ندارم و بحث تمام است»؛ Very interesting درباره‌ی ایده‌ی شما یعنی «دور انداختنش بهتر است»؛ I'll bear it in mind یعنی «هرگز»؛ و Perhaps you could think about... یک دستورِ مستقیم است، نه پیشنهاد. ریشه‌ی این رفتار ترکیبی است از آدابِ طبقه‌ی متوسط، ترسِ «برجسته‌شدن» (tall poppy syndromeِ بریتانیایی) و سنتِ طنزِ خودخند — بریتانیایی دوست دارد خودش را جدی‌تر از آنچه هست کوچک نشان دهد تا دیگران هم اجازه‌ی ستایشِ بی‌پرده را پیدا کنند. برای فارسی‌زبانان دو خطر هست: اول، گرفتنِ این جمله‌ها تحت‌اللفظی که به سوءتفاهم‌های تاریخی می‌رسد (سوییچِ قرارداد که «amendable» خوانده شده و در عمل بسته بوده)؛ دوم، پاسخِ متقارن: اگر به understatement با اغراقِ فارسی‌وار (خیلی عالی بود!) جواب دهید، صمیمانه‌تر دیده می‌شوید ولی «باوجه‌تر» نه. راهِ میانه: در ستایش از مقیاس‌های بریتانیایی استفاده کنید — not bad at all و no small achievement — و در نقل‌قول‌های خودتان یک litotes به‌کار ببرید؛ در جلسه‌ی لندن، این دقیقاً همان زبانِ قدرت است. سؤالِ تمرینیِ همیشگی: هر بار جمله‌ای شنیدید که صفتِ آن ضعیف است اما بافتش قوی، ترجمه‌ی داخلی‌اش را بنویسید — این تمرین، گوشِ C2 را می‌سازد.",
    topic: "expressions",
  },
  {
    id: "en-c2-cul-11",
    level: "C2",
    titleFa: "آیینِ viva: چگونه در دفاعِ پایان‌نامه‌ی انگلیسی‌زبان قضاوت می‌شوید",
    bodyFa: "در بریتانیا و اویْرِ آسیاییِ انگلیسی‌زبان، دفاعِ پایان‌نامه viva voce یا ساده‌تر: the viva است — گفت‌وگویی سه‌ساعته با دو داور (یک داخلی که پژوهش را می‌شناسد و یک بیرونی از دانشگاهِ دیگر که مرزهای رشته را می‌سنجد) پشتِ درهای بسته، بدونِ سالنِ تماشاچی و بدونِ اسلاید. آمریکایی‌ها برعکس: oral defense در برابرِ کمیته‌ای پنج‌شش‌نفره، اغلب همراه با سمینارِ عمومی. در هر دو سنت، آدابِ نانوشته‌ای حاکم است که نمره می‌دهد: با نسخه‌ی چاپیِ پایان‌نامه بیایید — چسبانده با برگه‌های مارگادار و یادداشت‌های حاشیه‌ای؛ داوران انتظار دارند نسخه‌ی شما از نسخه‌ی خودشان خوانده‌تر باشد. سؤال را قبل از پاسخ بازگویی کنید (If I understand correctly, you're asking whether...)؛ این مؤدبانه است و دو ثانیه‌ی تنفس می‌خرد. هیچ‌وقت با داور بحثِ برنده‌شدن نکنید: concessionِ هوشمندانه بر تخته، نمره می‌آورد؛ صبرِ بی‌پاسخ، می‌سوزاند. اگر محدودیتی واقعی در کارتان هست، خودتان اول بگویید — داورها محدودیت را دوست دارند، پنهان‌کاری را نه. در آکسفورد و کمبریج حقِ چاپر (حضورِ شاهدِ بی‌طرف برای یادداشت‌برداری) رسمیت دارد و اتفاقاً هرگز از آن استفاده نمی‌شود، چون چاپر را نمی‌برند. نتایجِ استاندارد: pass، minor revisions، major revisions، resubmission؛ خطای رایجِ فارسی‌زبانان این است که minor revisions را شکست می‌خوانند — در این فرهنگ، اصلاحِ جزئی یعنی «پذیرفته شدی، برو جشن بگیر». و جشن هم آیین دارد: بعد از viva، رسم است که داوطلب داورها را به پاب یا کافه دعوت کند؛ اگر داورها آمدند، پیامِ ضمنی‌اش این است: «دفاعت فوق‌العاده بود» — شاید تنها جمله‌ای که در آن فرهنگ بدونِ هیچ understatementی گفته می‌شود.",
    topic: "customs",
  },
];

export const c2LevelExam: LevelExam = {
  level: "C2",
  passPercent: 70,
  sections: [
    {
      skill: "vocabulary",
      exercises: [
        {
          kind: "multiple_choice", id: "en-c2-t-v01", skill: "vocabulary",
          promptFa: "گزینه‌ی درست را انتخاب کنید.",
          question: "The drainage works will ___ the flood risk in the old quarter.",
          options: ["mitigate", "allay", "insinuate", "abolish"],
          answerIndex: 0,
          explanationFa: "با risk/impact فعلِ استاندارد mitigate است؛ allay مخصوص احساسات، insinuate تلویحِ موذیانه و abolish لغوِ کامل.",
        },
        {
          kind: "fill_blank", id: "en-c2-t-v02", skill: "vocabulary",
          promptFa: "عبارتِ شرطیِ آغازگر را بنویسید (اگر ... نبود).",
          sentence: "___ your timely warning, the merger would have collapsed.",
          accepted: ["But for"],
          hintFa: "پس از آن اسم می‌آید",
          explanationFa: "but for + اسم یعنی «اگر ... نبود» و با ماضیِ شرطی (would have collapsed) می‌آید.",
        },
        {
          kind: "translation", id: "en-c2-t-v03", skill: "writing",
          promptFa: "این جمله را به انگلیسی ترجمه کنید (با indemnify).",
          direction: "from_fa",
          source: "شرکت در برابرِ ادعاهای ثالث خسارت را جبران خواهد کرد.",
          accepted: ["The company will indemnify against third-party claims.", "The company will indemnify the client against third-party claims.", "The firm will indemnify against third-party claims."],
          explanationFa: "قالبِ بندِ جبران: indemnify (sb) against third-party claims؛ ادعای ثالث = third-party claims.",
        },
        {
          kind: "matching", id: "en-c2-t-v04", skill: "vocabulary",
          promptFa: "هر واژه را به معنی دقیقش وصل کنید.",
          pairs: [{ a: "zeugma", b: "یوغِ یک فعل با دو متممِ ناهم‌جنس" }, { a: "litotes", b: "انکارِ نقیضِ مدعا برای تحسین" }, { a: "force majeure", b: "قوه‌ی قهریه" }, { a: "calque", b: "عین‌الترجمه؛ ترجمه‌ی واژه‌به‌واژه‌ی یک ترکیب" }],
          explanationFa: "چهار واژه‌ی امضای C2: یک دستگاهِ بلاغی، یک کم‌گوییِ انکاری، یک بندِ حقوقی و یک اصطلاحِ ترجمه‌شناسی.",
        },
        {
          kind: "translation", id: "en-c2-t-v05", skill: "reading",
          promptFa: "این جمله را به فارسی روان ترجمه کنید.",
          direction: "to_fa",
          source: "Barring a last-minute veto, the law takes effect in June.",
          accepted: ["مگر در صورتِ وتوی آخرِ لحظه، قانون از ژوئن اجرا می‌شود.", "جز در صورت وتوی دمِ آخر، این قانون از ژوئن لازم‌الاجرا می‌شود."],
          explanationFa: "barring + اسم یعنی «مگر اینکه»؛ takes effect یعنی اجرا/لازم‌الاجرا شدن.",
        },
      ],
    },
    {
      skill: "grammar",
      exercises: [
        {
          kind: "multiple_choice", id: "en-c2-t-g01", skill: "grammar",
          promptFa: "گزینه‌ی درست را انتخاب کنید (وارونگیِ شرطی).",
          question: "___ not for the mediator's patience, the talks would have collapsed.",
          options: ["Were it", "Had it", "It were", "Been it"],
          answerIndex: 0,
          explanationFa: "قالبِ وارونگیِ شرطیِ حال: Were it not for...؛ گزینه‌ی Had it برای گذشته است (Had it not been for) و It were ترتیبِ غلط.",
        },
        {
          kind: "fill_blank", id: "en-c2-t-g02", skill: "grammar",
          promptFa: "شکلِ درستِ فعل را بنویسید (mandative subjunctive).",
          sentence: "The panel insists that every raw dataset ___ archived for ten years.",
          accepted: ["be"],
          hintFa: "بدونِ s و بدونِ should",
          explanationFa: "بعد از insist that، بندِ subjunctive می‌آید: that every dataset be archived — شکلِ پایه.",
        },
        {
          kind: "word_order", id: "en-c2-t-g03", skill: "grammar",
          promptFa: "کلمه‌ها را به ترتیب درست چینید (شرطِ معکوس).",
          taskFa: "یعنی: «اگر بودجه تمدید می‌شد، پروژه در آوریل از سر گرفته می‌شد.»",
          words: ["Were", "the", "funding", "renewed", "the", "project", "would", "resume", "in", "April", "."],
          answer: "Were the funding renewed, the project would resume in April.",
          explanationFa: "حذفِ if با وارونگی: Were the funding renewed، سپس نتیجه‌ی شرطی: the project would resume in April.",
        },
        {
          kind: "error_detection", id: "en-c2-t-g04", skill: "grammar",
          promptFa: "بخش نادرست جمله را پیدا کنید.",
          sentence: "Had the audit failed, the license will be suspended.",
          options: ["Had the audit failed", "the license", "will be suspended"],
          answerIndex: 2,
          correction: "would be suspended",
          explanationFa: "نیمه‌ی نتیجه‌ی شرطِ خلافِ واقع، would می‌خواهد نه will: Had the audit failed, the license would be suspended.",
          correctedSentence: "Had the audit failed, the license would be suspended.",
        },
      ],
    },
    {
      skill: "reading",
      exercises: [
        {
          kind: "multiple_choice", id: "en-c2-t-r01", skill: "reading",
          promptFa: "متن را بخوانید و پاسخ دهید. «When the Weekly Standard ran a four-hundred-word item headlined 'Council Achieves Moderately Adequate Parking Reform', few readers laughed out loud — and that was the point. The piece, a meticulous parody of municipal press releases, congratulated the council for repainting eleven parking spaces 'ahead of schedule' after a year of promises. The council's spokesman called the item 'disappointing journalism' and demanded a correction. The editor refused, arguing that satire has held local government to account for centuries and that no reasonable reader would mistake irony for reporting. The council petitioned the press regulator, invoking an accuracy clause. The regulator declined to investigate, noting that parody is protected so long as no ordinary reader could be misled, and observing that the item never pretended to be a factual report. Media scholars who followed the case argued that the dispute was less about accuracy than about framing: the regulator asked whether the item was 'true', while the productive question was what the item was doing — and to whom. — Why did the editor refuse to print a correction?»",
          question: "Why did the editor refuse to print a correction?",
          options: ["He argued that parody is not literal reporting and no reasonable reader would be misled", "He admitted the piece contained invented statistics", "He said the council had approved the item in advance", "He claimed the paper no longer covered local politics"],
          answerIndex: 0,
          explanationFa: "دو جمله‌ی میانی: satire has held local government to account for centuries و no reasonable reader would mistake irony for reporting — ردِّ درخواستِ تصحیح بر همین استدلال بود.",
        },
        {
          kind: "multiple_choice", id: "en-c2-t-r02", skill: "reading",
          promptFa: "همان متن: «When the Weekly Standard ran a four-hundred-word item headlined 'Council Achieves Moderately Adequate Parking Reform', few readers laughed out loud — and that was the point. The piece, a meticulous parody of municipal press releases, congratulated the council for repainting eleven parking spaces 'ahead of schedule' after a year of promises. The council's spokesman called the item 'disappointing journalism' and demanded a correction. The editor refused, arguing that satire has held local government to account for centuries and that no reasonable reader would mistake irony for reporting. The council petitioned the press regulator, invoking an accuracy clause. The regulator declined to investigate, noting that parody is protected so long as no ordinary reader could be misled, and observing that the item never pretended to be a factual report. Media scholars who followed the case argued that the dispute was less about accuracy than about framing: the regulator asked whether the item was 'true', while the productive question was what the item was doing — and to whom. — What did the press regulator conclude?»",
          question: "What did the press regulator conclude?",
          options: ["Parody is protected where ordinary readers could not be misled", "The council had been libelled by the paper", "Satire should be banned from local newspapers", "The item was factual reporting in disguise"],
          answerIndex: 0,
          explanationFa: "جمله‌ی ششم: declined to investigate، چون parody is protected so long as no ordinary reader could be misled — حمایت تا وقتی خواننده‌ی عادی فریب نمی‌خورد.",
        },
        {
          kind: "multiple_choice", id: "en-c2-t-r03", skill: "reading",
          promptFa: "همان متن: «When the Weekly Standard ran a four-hundred-word item headlined 'Council Achieves Moderately Adequate Parking Reform', few readers laughed out loud — and that was the point. The piece, a meticulous parody of municipal press releases, congratulated the council for repainting eleven parking spaces 'ahead of schedule' after a year of promises. The council's spokesman called the item 'disappointing journalism' and demanded a correction. The editor refused, arguing that satire has held local government to account for centuries and that no reasonable reader would mistake irony for reporting. The council petitioned the press regulator, invoking an accuracy clause. The regulator declined to investigate, noting that parody is protected so long as no ordinary reader could be misled, and observing that the item never pretended to be a factual report. Media scholars who followed the case argued that the dispute was less about accuracy than about framing: the regulator asked whether the item was 'true', while the productive question was what the item was doing — and to whom. — What do the media scholars suggest the real issue was?»",
          question: "What do the media scholars suggest the real issue was?",
          options: ["Framing rather than factual accuracy", "The length of the item", "The paper's ownership structure", "The cost of repainting the parking spaces"],
          answerIndex: 0,
          explanationFa: "جمله‌ی پایانی: the dispute was less about accuracy than about framing — مسئله‌ی واقعی، قاب‌بندی است نه صدق و کذب.",
        },
      ],
    },
    {
      skill: "writing",
      exercises: [
        {
          kind: "fill_blank", id: "en-c2-t-w01", skill: "writing",
          promptFa: "کلمه‌ی آغازگرِ وارونگیِ شرطی را بنویسید.",
          sentence: "___ it not for the peer reviewers' comments, the paper would have misfired.",
          accepted: ["Were"],
          hintFa: "شرطِ خلافِ واقعِ حال",
          explanationFa: "قالبِ Were it not for...: شرطِ خلافِ واقع با حذفِ if و وارونگیِ were.",
        },
        {
          kind: "open_writing", id: "en-c2-t-w02", skill: "writing",
          promptFa: "بندِ پاسخ به داور (۱۲۰ تا ۱۵۰ کلمه) بنویسید: داوری ادعا کرده نمونه‌ی شما کوچک است (n = 38) و یافته‌ها تعمیم‌پذیر نیست. الزامات: (۱) آغاز با نقلِ verbatim نقدِ داور؛ (۲) الگوی acknowledge–act–evidence: بپذیرید که نمونه کوچک است، محدودیت را با caveat صادقانه اعلام کنید، و با داده یا تحلیلِ مکمل نشان دهید که اثر پایدار است؛ (۳) لحنِ مؤدبانه و مستدل؛ (۴) به‌کارگیریِ حداقل سه واژه از این مسیر: caveat, substantiate, corroborate, rigor, rejoinder.",
          taskFa: "بندِ جوابیه به نقدِ «حجمِ نمونه» با الگوی سه‌ضربِ acknowledge–act–evidence.",
          sampleAnswer: "Thank you for this careful observation, which we quote in full: 'The sample (n = 38) is too small to support the generalisation drawn in Section 5.' We accept the premise: the sample is modest, and this caveat is now stated explicitly in §5.2 rather than left to the reader. Nevertheless, we would defend the inference on three grounds. First, a post-hoc power analysis (Appendix B) substantiates that the reported effect survives at 80% power. Second, an independent replication wave (n = 112), now reported in Table 4, corroborates the pattern across both cohorts. Third, the study's contribution is the mechanism rather than the prevalence estimate, and the mechanism is tested with two convergent methods. We hope these revisions, carried out with the rigor the reviewer's own work models, now meet the standard for publication.",
          criteriaFa: ["حداقل ۱۲۰ و حداکثر ۱۵۰ کلمه", "آغاز با نقلِ verbatimِ نقدِ داور", "الگوی acknowledge–act–evidence: پذیرش، اقدام، شاهد", "به‌کارگیریِ حداقل سه واژه‌ی مسیر (caveat, substantiate, corroborate, rigor, rejoinder)", "لحنِ مؤدبانه؛ بدونِ حمل‌هور یا تسلیمِ بی‌دلیل"],
          explanationFa: "جوابیه‌ی الگو: نقلِ عین‌العباره، پذیرشِ صادقانه با caveat، سه شاهدِ مستقل (power analysis، بازتولید، تمرکزِ بر سازوکار) و بستنِ مؤدبانه — همان معماری‌ای که در ماژولِ نهم تمرین کردید.",
        },
      ],
    },
  ],
};


