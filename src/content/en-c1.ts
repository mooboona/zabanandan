// English content — C1 path (advanced). Appended to en.ts via spreads; A1–B2 untouched.
import type { CultureNote, LevelExam, Lesson, Module, StructuredDialogue, VocabEntry } from "@/lib/content/types";

export const c1Vocab: VocabEntry[] = [
  // m0-l0 — formal vs informal register
  { id: "en-c1-w001", term: "commence", meaningFa: "آغاز کردن؛ شروع کردن (رسمی)", pronunciation: "/kəˈmens/ کُمِنس", pos: "v", level: "C1", topic: "register", example: { text: "The ceremony will commence at noon sharp.", fa: "مراسم دقیقاً ظهر آغاز می‌شود." }, noteFa: "معادل رسمیِ start/begin؛ در گفتار روزمره start می‌گویید و commence بیشتر در مراسم، اسناد و عبارت حقوقی commence proceedings دیده می‌شود." },
  { id: "en-c1-w002", term: "obtain", meaningFa: "به‌دست آوردن؛ کسب کردن (رسمی)", pronunciation: "/əbˈteɪn/ اُبتِین", pos: "v", level: "C1", topic: "register", example: { text: "You must obtain written permission before filming here.", fa: "پیش از فیلم‌برداری در اینجا باید اجازه‌ی کتبی بگیرید." }, noteFa: "معادل رسمیِ get؛ با permission, approval, information, funding به‌کار می‌رود؛ در فرم‌ها و ایمیل‌های رسمی جای get را می‌گیرد." },
  { id: "en-c1-w003", term: "terminate", meaningFa: "خاتمه دادن؛ پایان دادن (رسمی و شدید)", pronunciation: "/ˈtɜːmɪneɪt/ تِرمینِیت", pos: "v", level: "C1", topic: "register", example: { text: "The company terminated his contract with immediate effect.", fa: "شرکت قراردادش را بی‌درنگ خاتمه داد." }, noteFa: "terminate a contract/agreement = پایان رسمی و یک‌طرفه؛ بار معنایی شدیدتر از end دارد و در اسناد حقوقی پرمصرف است." },
  // m0-l1 — hedging language
  { id: "en-c1-w004", term: "arguably", meaningFa: "به‌جا می‌شود گفت؛ بی‌شکِ قابل‌دفاع", pronunciation: "/ˈɑːɡjuəbli/ آرگ‌یواَبلی", pos: "adv", level: "C1", topic: "hedging", example: { text: "She is arguably the finest violinist of her generation.", fa: "می‌توان گفت او بهترین ویلونیست نسل خود است." }, noteFa: "ادعایی می‌سازد که می‌توان از آن دفاع کرد، بدون قاطعیتِ قطعی؛ معمولاً با صفت عالی یا اسم پرمایه می‌آید." },
  { id: "en-c1-w005", term: "presumably", meaningFa: "احتمالاً؛ به‌احتمال قوی (بر پایه‌ی استدلال)", pronunciation: "/prɪˈzjuːməbli/ پری‌زوومَبلی", pos: "adv", level: "C1", topic: "hedging", example: { text: "Presumably the delay is caused by the strike.", fa: "احتمالاً علتِ تأخیر اعتصاب است." }, noteFa: "نتیجه‌گیریِ منطقی را می‌رساند، نه قطعیت؛ با obviously و definitely تفاوت دارد چون از شواهد می‌آید نه از یقین." },
  { id: "en-c1-w006", term: "to some extent", meaningFa: "تا حدی؛ تا اندازه‌ای", pronunciation: "/tə sʌm ɪkˈstent/ تو سام اِکس‌تِنت", pos: "phrase", level: "C1", topic: "hedging", example: { text: "The criticism is, to some extent, justified.", fa: "انتقاد تا حدی بجا است." }, noteFa: "در وسط جمله با دو ویرگول می‌آید؛ برای موازنه در انشای استدلالی ابزار طلایی است: پذیرفتنِ بخشی از ادعای طرف مقابل." },
  // m0-l2 — precision reporting verbs
  { id: "en-c1-w007", term: "claim", meaningFa: "ادعا کردن (بدون اثبات روشن)", pronunciation: "/kleɪm/ کلِیم", pos: "v", level: "C1", topic: "reporting verbs", example: { text: "The company claims its app is completely secure.", fa: "شرکت ادعا می‌کند اپلیکیشنش کاملاً امن است." }, noteFa: "بارِ شبهه دارد: گوینده، درستی را ثابت نکرده است؛ claim that... یا claim to do...؛ اسمش هم هست: make a claim." },
  { id: "en-c1-w008", term: "assert", meaningFa: "با قاطعیت بیان کردن", pronunciation: "/əˈsɜːt/ اَسِرت", pos: "v", level: "C1", topic: "reporting verbs", example: { text: "The minister asserted that the reforms would not be reversed.", fa: "وزیر با قاطعیت گفت اصلاحات برگردانده نمی‌شود." }, noteFa: "قاطع‌تر از claim و بدون بار شبهه؛ اطمینانِ گوینده را می‌رساند؛ assert oneself یعنی «خود را مطرح کردن»." },
  { id: "en-c1-w009", term: "contend", meaningFa: "استدلال کردن؛ بر این باور بودن (در برابر مخالف)", pronunciation: "/kənˈtend/ کُنتِند", pos: "v", level: "C1", topic: "reporting verbs", example: { text: "The author contends that remote work benefits small cities.", fa: "نویسنده استدلال می‌کند دورکاری به شهرهای کوچک سود می‌رساند." }, noteFa: "در نقد آکادمیک پرمصرف: contend that...؛ ضمناً می‌رساند مخالفی هست و نویسنده در برابر او می‌ایستد." },
  // m1-l0 — negative inversion
  { id: "en-c1-w010", term: "scarcely", meaningFa: "به‌ندرت؛ به‌سختی", pronunciation: "/ˈskeəsli/ اسکِرزلی", pos: "adv", level: "C1", topic: "emphasis", example: { text: "Scarcely had the show begun when the power failed.", fa: "به‌سختی نمایش شروع شده بود که برق رفت." }, noteFa: "در آغاز جمله سازنده‌ی وارونگی است: Scarcely had... when...؛ قالب ثابتِ همراهش when است." },
  { id: "en-c1-w011", term: "under no circumstances", meaningFa: "در هیچ شرایطی", pronunciation: "/ˌʌndə nəʊ ˈsɜːkəmstənsɪz/ آندِر نُو سِرکُمستَنسِز", pos: "phrase", level: "C1", topic: "emphasis", example: { text: "Under no circumstances should you share your password.", fa: "در هیچ شرایطی نباید رمزتان را در اختیار کسی بگذارید." }, noteFa: "وقتی در آغاز جمله می‌آید وارونگی می‌سازد: Under no circumstances should/should you...؛ در قوانین و هشدارهای رسمی پرمصرف." },
  { id: "en-c1-w012", term: "no sooner", meaningFa: "به‌محض اینکه؛ نه دیرتر از آنکه", pronunciation: "/nəʊ ˈsuːnə/ نو سونِر", pos: "phrase", level: "C1", topic: "emphasis", example: { text: "No sooner had we sat down than the phone rang.", fa: "به‌محض اینکه نشستیم، تلفن زنگ خورد." }, noteFa: "جفتِ ثابتِ آن than است، نه when! ساختار: No sooner had + فاعل + قسمت سوم ... than + گذشته‌ی ساده." },
  // m1-l1 — fronting and emphatic do
  { id: "en-c1-w013", term: "not until", meaningFa: "تا وقتی که... نه؛ فقط از هنگامِ", pronunciation: "/nɒt ənˈtɪl/ نات اُنتیل", pos: "phrase", level: "C1", topic: "emphasis", example: { text: "Not until the second draft did the essay take shape.", fa: "تا پیش‌نویس دوم، مقاله شکل نگرفته بود." }, noteFa: "در آغاز جمله وارونگی می‌سازد: Not until X did we...؛ شکل عادی: We didn't notice until X." },
  { id: "en-c1-w014", term: "indeed", meaningFa: "واقعاً؛ به‌راستی (تأکید رسمی)", pronunciation: "/ɪnˈdiːd/ ایندید", pos: "adv", level: "C1", topic: "emphasis", example: { text: "The results are impressive indeed.", fa: "نتایج واقعاً چشمگیرند." }, noteFa: "دو کاربرد: تأکید رسمی پس از صفت، و پذیرشِ پیش از «اما» در استدلال: Indeed, but..." },
  { id: "en-c1-w015", term: "at no point", meaningFa: "در هیچ لحظه‌ای؛ هرگز", pronunciation: "/ət nəʊ pɔɪnt/ اَت نو پُینت", pos: "phrase", level: "C1", topic: "emphasis", example: { text: "At no point did the manual mention this risk.", fa: "دفترچه‌ی راهنما در هیچ بخشی به این خطر اشاره نکرده بود." }, noteFa: "جایگزین رسمیِ never است و در آغاز جمله وارونگی می‌سازد: At no point did..." },
  // m1-l2 — formal result connectors
  { id: "en-c1-w016", term: "hence", meaningFa: "از این رو؛ بنابراین (کتابی)", pronunciation: "/hens/ هِنس", pos: "adv", level: "C1", topic: "connectors", example: { text: "The data are incomplete; hence, the results are provisional.", fa: "داده‌ها ناقص‌اند؛ از این رو نتایج موقت‌اند." }, noteFa: "پیوندِ نتیجه با لحن کتابی؛ معمولاً پس از ویرگول‌نقطه یا ویرگول می‌آید؛ در گفتار روزمره جایش so می‌رود." },
  { id: "en-c1-w017", term: "thereby", meaningFa: "بدین‌سان؛ از این طریق", pronunciation: "/ˌðeəˈbaɪ/ ذِربای", pos: "adv", level: "C1", topic: "connectors", example: { text: "The firm cut prices, thereby attracting new customers.", fa: "شرکت قیمت‌ها را کاهش داد و بدین‌سان مشتری تازه جذب کرد." }, noteFa: "قالب خاصِ آن thereby + -ing است: نتیجه‌ی فعلِ پیشین را در همان جمله می‌بندد؛ در نثر رسمی پرمصرف." },
  { id: "en-c1-w018", term: "thus", meaningFa: "پس؛ از این رو؛ در نتیجه", pronunciation: "/ðʌs/ ذَس", pos: "adv", level: "C1", topic: "connectors", example: { text: "The bridge was closed, thus doubling journey times.", fa: "پل بسته شد و در نتیجه زمان سفر دو برابر شد." }, noteFa: "نتیجه‌سازیِ رسمی؛ both «به این صورت» و «در نتیجه» می‌دهد؛ در گفتار محاوره‌ای به‌ندرت می‌شنوید." },
  // m2-l0 — cleft sentences
  { id: "en-c1-w019", term: "precisely", meaningFa: "دقیقاً؛ عیناً", pronunciation: "/prɪˈsaɪsli/ پری‌سایسلی", pos: "adv", level: "C1", topic: "cleft", example: { text: "It was precisely this detail that convinced the jury.", fa: "دقیقاً همین جزئیات بود که هیئت منصفه را قانع کرد." }, noteFa: "در جمله‌ی شکافتی نشانه‌گیریِ دقیق می‌کند: It was precisely X that...؛ به‌تنهایی هم به‌معنی تأیید است: Precisely!" },
  { id: "en-c1-w020", term: "specifically", meaningFa: "به‌طور مشخص؛ خاصه", pronunciation: "/spəˈsɪfɪkli/ اسپِسیفیکلی", pos: "adv", level: "C1", topic: "cleft", example: { text: "The course focuses specifically on academic writing.", fa: "دوره به‌طور مشخص بر نوشتار آکادمیک تمرکز دارد." }, noteFa: "برای محدودکردن و دقیق‌کردن حرف؛ در برابر generally می‌ایستد؛ پرسش‌ش: more specifically = دقیق‌تر بگویم." },
  { id: "en-c1-w021", term: "in particular", meaningFa: "به‌ویژه؛ مخصوصاً", pronunciation: "/ɪn pəˈtɪkjələ/ این پِتیکیولِر", pos: "phrase", level: "C1", topic: "cleft", example: { text: "One scene, in particular, stays with the reader.", fa: "یک صحنه، به‌ویژه، در ذهن خواننده می‌ماند." }, noteFa: "بعد از اسم با دو ویرگول می‌آید و همان را برجسته می‌کند؛ با especially هم‌معناست ولی اندکی رسمی‌تر." },
  // m2-l1 — nominalisation
  { id: "en-c1-w022", term: "implementation", meaningFa: "اجرای؛ پیاده‌سازی (اسم‌شده‌ی implement)", pronunciation: "/ˌɪmplɪmenˈteɪʃn/ ایمپلیمِنتِیشِن", pos: "n", level: "C1", topic: "academic", example: { text: "The implementation of the policy took two years.", fa: "اجرای این سیاست دو سال طول کشید." }, noteFa: "نمونه‌ی الگوی nominalisation: implement → the implementation of؛ در نثر آکادمیک فعل‌ها به اسم تبدیل می‌شوند تا متن رسمی‌تر و متراکم‌تر شود." },
  { id: "en-c1-w023", term: "adoption", meaningFa: "پذیرش؛ به‌کارگیری", pronunciation: "/əˈdɒpʃn/ اَدَپشِن", pos: "n", level: "C1", topic: "academic", example: { text: "The adoption of e-readers has changed publishing.", fa: "پذیرش کتاب‌خوان الکترونیکی نشر را دگرگون کرده است." }, noteFa: "adopt → adoption؛ معنی «فرزندخواندگی» هم دارد — از بافت جمله معنی را بفهمید." },
  { id: "en-c1-w024", term: "shift", meaningFa: "چرخش؛ تغییرِ روند", pronunciation: "/ʃɪft/ شیفت", pos: "n", level: "C1", topic: "academic", example: { text: "There has been a marked shift towards flexible working.", fa: "چرخش آشکاری به‌سوی کارِ منعطف رخ داده است." }, noteFa: "قالب‌ها: a shift towards/from/in...؛ صفت‌های دقیقِ همراهش: marked, gradual, fundamental؛ در گزارش‌های پژوهشی پرمصرف." },
  // m2-l2 — formal reference phrases
  { id: "en-c1-w025", term: "in terms of", meaningFa: "از نظرِ؛ بر حسبِ", pronunciation: "/ɪn tɜːmz əv/ این تِرمز اُو", pos: "phrase", level: "C1", topic: "connectors", example: { text: "The plan succeeds in terms of cost, if not speed.", fa: "این طرح از نظر هزینه موفق است، اگرچه از نظر سرعت نه." }, noteFa: "معیارِ سنجش را معرفی می‌کند؛ مواظب باشید در یک پاراگراف چند بار تکرارش نکنید چون متن را سنگین می‌کند." },
  { id: "en-c1-w026", term: "with regard to", meaningFa: "در موردِ؛ در بابِ", pronunciation: "/wɪð rɪˈɡɑːd tə/ ویش ری‌گارد تو", pos: "phrase", level: "C1", topic: "connectors", example: { text: "With regard to your query, I have consulted our legal team.", fa: "در مورد پرسش‌تان، با گروه حقوقی خود مشورت کرده‌ام." }, noteFa: "آغازگر رسمیِ ایمیل و نامه؛ شکل درست with/in regard to است؛ عبارت in regards to غلط رایج است." },
  { id: "en-c1-w027", term: "unprecedented", meaningFa: "بی‌سابقه", pronunciation: "/ʌnˈpresɪdentɪd/ اَنپِرِسیدِنتید", pos: "adj", level: "C1", topic: "academic", example: { text: "Demand for the vaccine was unprecedented.", fa: "تقاضا برای واکسن بی‌سابقه بود." }, noteFa: "صفتِ قوی برای ادعای بزرگ؛ در انشا با داده پشتیبانی‌اش کنید؛ قیدش: unprecedentedly." },
  // m3-l0 — hedging with modality
  { id: "en-c1-w028", term: "imply", meaningFa: "به‌طور غیرمستقیم رساندن؛ دلالت کردن", pronunciation: "/ɪmˈplaɪ/ اِمپلای", pos: "v", level: "C1", topic: "hedging", example: { text: "The findings imply that early intervention matters.", fa: "یافته‌ها دلالت می‌کنند که مداخله‌ی زودهنگام مهم است." }, noteFa: "جفتِ آکادمیکِ آن infer است: متن implies و خواننده infers؛ imply = بدون گفتنِ مستقیم." },
  { id: "en-c1-w029", term: "may well", meaningFa: "بسیار محتمل است که", pronunciation: "/meɪ wel/ می وِل", pos: "phrase", level: "C1", topic: "modality", example: { text: "The new rule may well reduce delays.", fa: "قانون تازه بسیار محتمل است که تأخیرها را کاهش دهد." }, noteFa: "احتمالِ قوی ولی نه قطعی؛ نردبانِ احتیاط آکادمیک: may well > may > might > could." },
  { id: "en-c1-w030", term: "indicate", meaningFa: "نشان دادن؛ حاکی بودن", pronunciation: "/ˈɪndɪkeɪt/ ایندی‌کیت", pos: "v", level: "C1", topic: "hedging", example: { text: "All the evidence indicates a steady decline.", fa: "همه‌ی شواهد حاکی از کاهشی پیوسته است." }, noteFa: "فعلِ خنثی و آماری گزارش؛ indicate that + جمله؛ در نتایج پژوهش و داده‌ها پرمصرف است." },
  // m3-l1 — passive hedging
  { id: "en-c1-w031", term: "tentative", meaningFa: "آزمایشی؛ غیرقطعی", pronunciation: "/ˈtentətɪv/ تِنتَتیو", pos: "adj", level: "C1", topic: "research", example: { text: "The committee reached a tentative agreement.", fa: "کمیسیون به توافقی موقت و غیرقطعی رسید." }, noteFa: "a tentative conclusion/explanation/agreement؛ قیدش tentatively؛ نشانه‌ی احتیاط علمی در نوشتار پژوهشی." },
  { id: "en-c1-w032", term: "speculative", meaningFa: "حدسی؛ گمانه‌زنانه", pronunciation: "/ˈspekjələtɪv/ اسپِکیولَتیو", pos: "adj", level: "C1", topic: "research", example: { text: "The final chapter is speculative rather than evidence-based.", fa: "فصل پایانی حدسی است نه مبتنی بر شواهد." }, noteFa: "از speculate (حدس زدن)؛ در حوزه‌ی سرمایه‌گذاری معنی «پرریسک» هم می‌دهد: speculative investments." },
  { id: "en-c1-w033", term: "conjecture", meaningFa: "گمانه؛ حدسِ بی‌دلیل", pronunciation: "/kənˈdʒektʃə/ کُنجِکچِر", pos: "n", level: "C1", topic: "research", example: { text: "The link between the two events is pure conjecture.", fa: "پیوند میان این دو رویداد صرفاً گمانه است." }, noteFa: "با pure/mere می‌آید تا ادعا را بی‌اعتبار کند؛ a matter of conjecture = موضوعِ حدس‌وزگمان." },
  // m3-l2 — cautious language in research
  { id: "en-c1-w034", term: "correlation", meaningFa: "همبستگی", pronunciation: "/ˌkɒrəˈleɪʃn/ کُرَه‌لِیشِن", pos: "n", level: "C1", topic: "research", example: { text: "There is a strong correlation between reading and vocabulary growth.", fa: "همبستگی قوی‌ای میان مطالعه و رشد واژگان هست." }, noteFa: "جمله‌ی طلایی آکادمیک: Correlation does not imply causation — همبستگی به‌معنی علّیت نیست؛ صفتش: a strong/weak correlation." },
  { id: "en-c1-w035", term: "put forward", meaningFa: "مطرح کردن؛ پیش نهادن (ایده/فرضیه)", pronunciation: "/ˌpʊt ˈfɔːwəd/ پوت فُروَرد", pos: "phr v", level: "C1", topic: "research", example: { text: "The team put forward a new explanation for the anomaly.", fa: "تیم توضیحی تازه برای این ناهنجاری مطرح کرد." }, noteFa: "با suggestion, hypothesis, argument, proposal به‌کار می‌رود؛ هم در جلسه و هم در مقاله." },
  { id: "en-c1-w036", term: "underlying", meaningFa: "زیرین؛ بنیادی و پنهان", pronunciation: "/ˌʌndəˈlaɪɪŋ/ آندِرلایینگ", pos: "adj", level: "C1", topic: "research", example: { text: "The underlying cause of the crisis was poor planning.", fa: "علت بنیادی این بحران برنامه‌ریزی ضعیف بود." }, noteFa: "underlying cause/reason/assumption؛ با under هم‌خانواده است ولی معنی «عمقی و پشتِ ظاهر» می‌دهد." },
  // m4-l0 — thesis and concession
  { id: "en-c1-w037", term: "admittedly", meaningFa: "البته؛ بی‌گمان (با پذیرشِ نقطه‌ضعف)", pronunciation: "/ədˈmɪtɪdli/ اَدمیتیدلی", pos: "adv", level: "C1", topic: "argument", example: { text: "Admittedly, the scheme is expensive; however, its benefits outweigh the cost.", fa: "البته این طرح پرهزینه است؛ با این حال، منافعش بر هزینه‌اش می‌چربد." }, noteFa: "کلیدِ انشای متوازن: اول نقطه‌ضعف را بپذیرید، بعد با however آن را پاسخ دهید." },
  { id: "en-c1-w038", term: "on balance", meaningFa: "در مجموع؛ با درنظرگرفتنِ همه‌چیز", pronunciation: "/ɒn ˈbæləns/ آن بالِنس", pos: "phrase", level: "C1", topic: "argument", example: { text: "On balance, the advantages outweigh the drawbacks.", fa: "در مجموع، مزایا بر معایب می‌چربند." }, noteFa: "جمله‌ی نتیجه‌گیریِ متوازن؛ با in balance اشتباه نشود — on balance قیدِ جمع‌بندی است." },
  { id: "en-c1-w039", term: "weigh up", meaningFa: "سنجیدن؛ وزن کردنِ گزینه‌ها", pronunciation: "/ˌweɪ ˈʌp/ وِی اَپ", pos: "phr v", level: "C1", topic: "argument", example: { text: "Before deciding, weigh up the risks against the rewards.", fa: "پیش از تصمیم، ریسک‌ها را در برابر منافع بسنجید." }, noteFa: "قالب: weigh up A against B؛ در گفتار روزمره‌ی انگلیسی بریتانیایی بسیار رایج است." },
  // m4-l1 — antithesis: rebutting
  { id: "en-c1-w040", term: "concede", meaningFa: "پذیرفتن (نکته‌ی طرف مقابل)", pronunciation: "/kənˈsiːd/ کُنسید", pos: "v", level: "C1", topic: "argument", example: { text: "I concede that the system is slow, but it is reliable.", fa: "می‌پذیرم که این سیستم کند است، ولی قابل‌اعتماد است." }, noteFa: "concede that + جمله؛ در مناظره اعتبار می‌آورد چون منصف به‌نظر می‌رسید؛ conceding a point = پذیرفتن یک نکته." },
  { id: "en-c1-w041", term: "rebut", meaningFa: "رد کردن (با دلیل و سند)", pronunciation: "/rɪˈbʌt/ ری‌بَت", pos: "v", level: "C1", topic: "argument", example: { text: "The lawyers rebutted each accusation with documents.", fa: "وکلا هر اتهامی را با سند رد کردند." }, noteFa: "rebut a claim/accusation؛ اسمش rebuttal است؛ پاسخِ مستدل می‌خواهد، نه عصبانیت." },
  { id: "en-c1-w042", term: "refute", meaningFa: "باطل کردن؛ نادرستی را اثبات کردن", pronunciation: "/rɪˈfjuːt/ ری‌فیوت", pos: "v", level: "C1", topic: "argument", example: { text: "The study refutes the myth that left-handers die younger.", fa: "این پژوهش این افسانه را باطل می‌کند که چپ‌دست‌ها زودتر می‌میرند." }, noteFa: "قوی‌تر از rebut: یعنی اثباتِ نادرستی؛ تلفظش rɪˈfjuːt است، شبیه re-fight تلفظ نکنید." },
  // m4-l2 — synthesis
  { id: "en-c1-w043", term: "notwithstanding", meaningFa: "علی‌رغم؛ با وجودِ", pronunciation: "/ˌnɒtwɪθˈstændɪŋ/ ناتویث‌ستَندینگ", pos: "prep", level: "C1", topic: "argument", example: { text: "Notwithstanding the delays, the project succeeded.", fa: "علی‌رغم تأخیرها، پروژه موفق شد." }, noteFa: "رسمی‌تر از despite؛ به‌تنهایی هم می‌آید: The costs were high. Notwithstanding, work continued." },
  { id: "en-c1-w044", term: "ultimately", meaningFa: "در نهایت؛ سرانجام", pronunciation: "/ˈʌltɪmətli/ اَلتیمَتلی", pos: "adv", level: "C1", topic: "argument", example: { text: "Ultimately, the quality of teaching is what matters.", fa: "در نهایت، کیفیت تدریس است که اهمیت دارد." }, noteFa: "نتیجه‌ی نهایی پس از سنجش همه‌ی جوانب؛ در جمله‌ی آخر انشا پرمصرف است." },
  { id: "en-c1-w045", term: "strike a balance", meaningFa: "توازن برقرار کردن میان دو چیز", pronunciation: "/ˌstraɪk ə ˈbæləns/ استرایک اَ بالِنس", pos: "phrase", level: "C1", topic: "argument", example: { text: "The law strikes a balance between privacy and security.", fa: "این قانون میان حریم خصوصی و امنیت توازن برقرار می‌کند." }, noteFa: "قالب ثابت: strike a balance between A and B؛ فعل strike ثابت است — make/take a balance غلط است." },
  // m5-l0 — op-ed anatomy
  { id: "en-c1-w046", term: "columnist", meaningFa: "ستون‌نویس", pronunciation: "/ˈkɒləmnɪst/ کُلَمنیست", pos: "n", level: "C1", topic: "media", example: { text: "The paper's media columnist left for a rival outlet.", fa: "ستون‌نویسِ رسانه‌ی روزنامه به رسانه‌ی رقیب پیوست." }, noteFa: "در نوشته با mn است ولی تلفظش «کُلَمنیست» است؛ a political/sports columnist." },
  { id: "en-c1-w047", term: "op-ed", meaningFa: "مقاله‌ی نظرِ نویسنده (صفحه‌ی مقابل سرمقاله)", pronunciation: "/ˈəʊp ed/ اُپ‌اد", pos: "n", level: "C1", topic: "media", example: { text: "Her op-ed on housing went viral within hours.", fa: "مقاله‌ی نظرش درباره‌ی مسکن در چند ساعت وایرال شد." }, noteFa: "کوتاه‌شده‌ی opposite the editorial page؛ نظرِ نویسنده‌ی مهمان یا بیرونی است، نه موضع رسمی روزنامه." },
  { id: "en-c1-w048", term: "editorial", meaningFa: "سرمقاله؛ موضع رسمی روزنامه", pronunciation: "/ˌedɪˈtɔːriəl/ اِدی‌توریال", pos: "n", level: "C1", topic: "media", example: { text: "The editorial called the minister's plan 'reckless'.", fa: "سرمقاله، طرح وزیر را «بی‌محاسبه» خواند." }, noteFa: "صدای رسمیِ هیئت تحریریه است؛ به‌صورت صفت هم هست: editorial stance, editorial policy." },
  // m5-l1 — framing and bias
  { id: "en-c1-w049", term: "framing", meaningFa: "چارچوب‌بندی؛ نحوه‌ی روایتِ یک موضوع", pronunciation: "/ˈfreɪmɪŋ/ فرِیمینگ", pos: "n", level: "C1", topic: "media literacy", example: { text: "Calling it a 'crackdown' rather than a 'reform' is a matter of framing.", fa: "اینکه آن را «ضربه‌زنی» بنامید نه «اصلاح»، مسئله‌ی چارچوب‌بندی است." }, noteFa: "هر خبر یک چارچوب دارد؛ پرسش کلیدی سواد رسانه‌ای: چه کلماتی انتخاب شده‌اند و چه کلماتی کنار رفته‌اند؟" },
  { id: "en-c1-w050", term: "outlet", meaningFa: "بنگاه خبری؛ رسانه", pronunciation: "/ˈaʊtlet/ اوت‌لِت", pos: "n", level: "C1", topic: "media", example: { text: "The story was picked up by forty outlets.", fa: "چهل رسانه این خبر را بازتاب دادند." }, noteFa: "news/media outlet = رسانه؛ با معنی «محل فروش» اشتباه نشود — از بافت جمله معلوم می‌شود." },
  { id: "en-c1-w051", term: "sensationalist", meaningFa: "احساساتی‌گرا؛ داغ‌کننده (برای تیتر و روایت)", pronunciation: "/senˈseɪʃənəlɪst/ سِنسِیشنَلیست", pos: "adj", level: "C1", topic: "media literacy", example: { text: "Sensationalist headlines often outperform accurate ones online.", fa: "تیترهای احساساتی‌گرا اغلب در فضای مجازی بهتر از تیترهای دقیق عمل می‌کنند." }, noteFa: "بارِ منفی دارد و از sensationalise می‌آید؛ فعل رایج با آن: sensationalise a story." },
  // m5-l2 — stance and rhetoric
  { id: "en-c1-w052", term: "stance", meaningFa: "موضع؛ موضع‌گیری", pronunciation: "/stɑːns/ اِستانس", pos: "n", level: "C1", topic: "media", example: { text: "The paper takes a firm stance on press freedom.", fa: "این روزنامه موضعی قاطع در برابر آزادی مطبوعات دارد." }, noteFa: "قالب: take/adopt a stance on...؛ در انگلیسی بریتانیایی استَنس و در آمریکایی استَنس (stæns) تلفظ می‌شود." },
  { id: "en-c1-w053", term: "rhetoric", meaningFa: "بلاغت؛ حرف‌های بی‌مصداقِ سخنورانه", pronunciation: "/ˈretərɪk/ رِتِریک", pos: "n", level: "C1", topic: "media", example: { text: "Voters are tired of rhetoric and want concrete plans.", fa: "رأی‌دهندگان از حرف‌های بی‌مصداق خسته‌اند و برنامه‌ی مشخص می‌خواهند." }, noteFa: "دو معنا دارد: (۱) هنر سخن‌وری — خنثی؛ (۲) شعار و ادعای بدون عمل — منفی؛ معنی را از بافت بگیرید." },
  { id: "en-c1-w054", term: "disinformation", meaningFa: "اطلاعاتِ غلطِ عامدانه", pronunciation: "/ˌdɪsɪnfəˈmeɪʃn/ دیسینفُرمِیشن", pos: "n", level: "C1", topic: "media literacy", example: { text: "Bots spread disinformation during the election.", fa: "ربات‌ها در دوره‌ی انتخابات اطلاعاتِ غلطِ عامدانه پخش می‌کردند." }, noteFa: "با misinformation فرق دارد: disinformation عمدی و هدفمند است، misinformation بی‌قصد؛ نامُعین است." },
  // m6-l0 — negotiation
  { id: "en-c1-w055", term: "negotiate", meaningFa: "مذاکره کردن؛ چانه زدن", pronunciation: "/nɪˈɡəʊʃieɪt/ نی‌گوشی‌اِیت", pos: "v", level: "C1", topic: "negotiation", example: { text: "We negotiated a shorter delivery window.", fa: "برای بازه‌ی تحویل کوتاه‌تر مذاکره کردیم." }, noteFa: "negotiate something with somebody؛ اسمش negotiation است؛ صدای sh در وسط کلمه را از دست ندهید." },
  { id: "en-c1-w056", term: "counteroffer", meaningFa: "پیشنهاد متقابل", pronunciation: "/ˈkaʊntərˌɒfə/ کاونتِرآفِر", pos: "n", level: "C1", topic: "negotiation", example: { text: "Their counteroffer raised the fee by ten percent.", fa: "پیشنهاد متقابل‌شان دستمزد را ده درصد بالا برد." }, noteFa: "قالب‌های رایج: make/return/accept/reject a counteroffer؛ در مذاکره‌ی حقوق و قیمت کلیدی است." },
  { id: "en-c1-w057", term: "leverage", meaningFa: "اهرم؛ موقعیتِ قدرت در مذاکره", pronunciation: "/ˈliːvərɪdʒ/ لیوِرِج", pos: "n", level: "C1", topic: "negotiation", example: { text: "Our exclusive data give us leverage in these talks.", fa: "داده‌های انحصاری‌مان به ما اِهرم در این مذاکرات می‌دهد." }, noteFa: "نامُعین است؛ have/gain/use leverage؛ به‌عنوان فعل هم هست: leverage our network (لحن مشاوره‌ای)." },
  // m6-l1 — contracts
  { id: "en-c1-w058", term: "clause", meaningFa: "بندِ قرارداد", pronunciation: "/klɔːz/ کلوز", pos: "n", level: "C1", topic: "contracts", example: { text: "Clause 12 limits our liability to the contract value.", fa: "بند ۱۲ مسئولیتِ ما را به ارزش قرارداد محدود می‌کند." }, noteFa: "تلفظش «کلوز» است، نه کِلوز؛ انواع رایج: a confidentiality clause, a penalty clause, a termination clause." },
  { id: "en-c1-w059", term: "binding", meaningFa: "الزام‌آور؛ لازم‌الاجرا", pronunciation: "/ˈbaɪndɪŋ/ بایندینگ", pos: "adj", level: "C1", topic: "contracts", example: { text: "The emailed agreement is not legally binding.", fa: "توافقِ ایمیلی از نظر حقوقی الزام‌آور نیست." }, noteFa: "legally binding = عبارتِ کلیدی قراردادها؛ از bind (بستن)؛ ضدِ آن: non-binding." },
  { id: "en-c1-w060", term: "liability", meaningFa: "مسئولیت حقوقی؛ بدهیِ احتمالی", pronunciation: "/ˌlaɪəˈbɪləti/ لایابلیدی", pos: "n", level: "C1", topic: "contracts", example: { text: "The clause limits the seller's liability for delays.", fa: "این بند مسئولیتِ فروشنده در برابر تأخیرها را محدود می‌کند." }, noteFa: "قالب: liability for something؛ limited liability مفهوم بنیادی شرکت‌هاست؛ صفت مرتبط: liable for." },
  // m6-l2 — refining contracts and meetings
  { id: "en-c1-w061", term: "contingency", meaningFa: "برنامه‌ی بدل برای اتفاقِ پیش‌بینی‌نشده", pronunciation: "/kənˈtɪndʒənsi/ کُنتینجِنسی", pos: "n", level: "C1", topic: "contracts", example: { text: "The contract includes a contingency for supply failures.", fa: "قرارداد بندی برای حالتِ احتمالیِ ناکامیِ تأمین دارد." }, noteFa: "a contingency plan/fund/clause = برای «اگر فلان شد»؛ صفتش: contingency arrangements." },
  { id: "en-c1-w062", term: "stipulate", meaningFa: "تصریح کردن؛ شرط گذاشتن (در قرارداد)", pronunciation: "/ˈstɪpjuleɪt/ استیپیولِیت", pos: "v", level: "C1", topic: "contracts", example: { text: "The contract stipulates that invoices be paid within 30 days.", fa: "قرارداد تصریح کرده که فاکتورها ظرف ۳۰ روز پرداخت شوند." }, noteFa: "stipulate that + جمله؛ بعد از آن وجهیِ مفروض می‌آید: that invoices be paid — نشانه‌ی انگلیسی رسمی حقوقی." },
  { id: "en-c1-w063", term: "amend", meaningFa: "اصلاح کردن؛ تغییر دادن (متن رسمی)", pronunciation: "/əˈmend/ اَمِند", pos: "v", level: "C1", topic: "contracts", example: { text: "Both parties agreed to amend clause 4.", fa: "هر دو طرف توافق کردند بند ۴ اصلاح شود." }, noteFa: "amend a clause/contract/law؛ اسمش amendment است؛ با repair («تعمیر جسمی») اشتباه نشود." },
  // m7-l0 — high-value collocations
  { id: "en-c1-w064", term: "take precedence", meaningFa: "اولویت داشتن؛ مقدم بودن بر", pronunciation: "/ˌteɪk ˈpresɪdəns/ تِیک پِرِسیدِنس", pos: "phrase", level: "C1", topic: "collocations", example: { text: "Safety takes precedence over speed on this site.", fa: "در این سایت، ایمنی بر سرعت اولویت دارد." }, noteFa: "قالب ثابت: take precedence over something؛ فعلش take است؛ در قوانین و رهنمودهای رسمی پرمصرف." },
  { id: "en-c1-w065", term: "bear in mind", meaningFa: "به خاطر داشتن؛ در نظر گرفتن", pronunciation: "/ˌbeər ɪn ˈmaɪnd/ بِئر این مایند", pos: "phrase", level: "C1", topic: "collocations", example: { text: "Bear in mind that the offer expires on Friday.", fa: "به خاطر داشته باشید این پیشنهاد جمعه منقضی می‌شود." }, noteFa: "bear in mind that... یا bear it in mind؛ در هشدارها مؤدبانه‌تر از remember است." },
  { id: "en-c1-w066", term: "come to terms with", meaningFa: "کنار آمدن با؛ پذیرفتنِ دشوار", pronunciation: "/ˌkʌm tə ˈtɜːmz wɪð/ کام تو تِرمز ویش", pos: "phrase", level: "C1", topic: "collocations", example: { text: "It took her a year to come to terms with the loss.", fa: "یک سال طول کشید تا با آن از دست‌دادن کنار بیاید." }, noteFa: "برای موضوعات عاطفی و شگرف؛ اینجا terms معنی «شرط‌های درونیِ دل» دارد، نه شرط قرارداد." },
  // m7-l1 — academic collocations
  { id: "en-c1-w067", term: "give rise to", meaningFa: "به‌وجود آوردن؛ زاییدن", pronunciation: "/ˌɡɪv ˈraɪz tə/ گیو رایز تو", pos: "phrase", level: "C1", topic: "collocations", example: { text: "The delay gave rise to serious doubts about the supplier.", fa: "این تأخیر تردیدهای جدی درباره‌ی تأمین‌کننده پدید آورد." }, noteFa: "جایگزینِ رسمیِ cause؛ بعد از آن اسم می‌آید نه فعل: give rise to doubts, not to doubt." },
  { id: "en-c1-w068", term: "call into question", meaningFa: "مورد تردید قرار دادن", pronunciation: "/ˌkɔːl ˌɪntə ˈkwestʃən/ کُل اینتو کوِسچِن", pos: "phrase", level: "C1", topic: "collocations", example: { text: "New evidence has called the verdict into question.", fa: "شواهد تازه حکم را مورد تردید قرار داده است." }, noteFa: "call/bring something into question؛ از doubt جدی‌تر است و در نقد آکادمیک پرمصرف." },
  { id: "en-c1-w069", term: "run counter to", meaningFa: "در تقابل بودن با؛ خلافِ", pronunciation: "/ˌrʌn ˈkaʊntə tə/ رَن کاونتِر تو", pos: "phrase", level: "C1", topic: "collocations", example: { text: "The decision runs counter to the company's stated values.", fa: "این تصمیم با ارزش‌های اعلام‌شده‌ی شرکت در تقابل است." }, noteFa: "رسمی و استدلالی؛ برای ناسازگاریِ اصول و سیاست‌ها؛ قوی‌تر از contradict در لحن." },
  // m7-l2 — idioms in context
  { id: "en-c1-w070", term: "read between the lines", meaningFa: "بین سطرها خواندن؛ منظورِ ناگفته را فهمیدن", pronunciation: "/ˌriːd bɪˈtwiːn ðə ˈlaɪnz/ رید بی‌توین ذه لاینز", pos: "idiom", level: "C1", topic: "idioms", example: { text: "She didn't refuse outright, but read between the lines and you'll see she is unhappy.", fa: "رونوشت رد نکرد، ولی بین سطرها بخوانید؛ ناراضی است." }, noteFa: "برای پیام ضمنیِ نامه‌ها و مکالمات دیپلماتیک؛ اغلب با imperatives: Read between the lines!" },
  { id: "en-c1-w071", term: "the tip of the iceberg", meaningFa: "نوک کوه یخ؛ بخش کوچکی از مسئله‌ای بزرگ", pronunciation: "/ðə ˌtɪp əv ði ˈaɪsbɜːɡ/ ذه تیپ اُو ذه آیس‌بِرگ", pos: "idiom", level: "C1", topic: "idioms", example: { text: "The reported cases are just the tip of the iceberg.", fa: "مواردِ گزارش‌شده فقط نوک کوه یخ است." }, noteFa: "همیشه با the می‌آید؛ برای بحران‌هایی که بزرگ‌تر از آمارِ ظاهری‌شان‌اند." },
  { id: "en-c1-w072", term: "in a nutshell", meaningFa: "خلاصه اینکه؛ در یک کلام", pronunciation: "/ˌɪn ə ˈnʌtʃel/ این اَ ناچِل", pos: "idiom", level: "C1", topic: "idioms", example: { text: "In a nutshell, we need more time and less pressure.", fa: "در یک کلام: وقت بیشتری و فشار کمتری می‌خواهیم." }, noteFa: "برای جمع‌بندیِ گفتاری؛ قالب طولانی‌تر: to put it in a nutshell." },
  // m8-l0 — close reading basics
  { id: "en-c1-w073", term: "narrative voice", meaningFa: "صدای روایی؛ راوی و لحنِ آن", pronunciation: "/ˈnærətɪv ˈvɔɪs/ نَرَتیو وویس", pos: "n", level: "C1", topic: "literature", example: { text: "The novel's ironic narrative voice keeps the reader at a distance.", fa: "صدای رواییِ طنزآمیزِ رمان، خواننده را در فاصله نگه می‌دارد." }, noteFa: "پرسش اولِ نقد روایت: چه‌کسی می‌گوید، با چه لحنی، و چه‌چیزی نمی‌گوید؟ اول‌شخص، سوم‌شخصِ آگاه یا محدود." },
  { id: "en-c1-w074", term: "imagery", meaningFa: "تصویرسازی؛ زبانِ تصویری", pronunciation: "/ˈɪmɪdʒri/ ایمیجری", pos: "n", level: "C1", topic: "literature", example: { text: "The poem's imagery of winter suggests isolation.", fa: "تصویرسازیِ زمستانیِ شعر، تنهایی را بازمی‌تاباند." }, noteFa: "نامُعین است؛ قالب: imagery of + موضوع؛ الگوی تصویرها را پیدا کردن، پایه‌ی تحلیل ادبی است." },
  { id: "en-c1-w075", term: "motif", meaningFa: "موتیف؛ عنصرِ تکرارشونده و معنادار", pronunciation: "/məʊˈtiːf/ موتیف", pos: "n", level: "C1", topic: "literature", example: { text: "Birds recur as a motif of freedom throughout the novel.", fa: "پرندگان در سراسر رمان به‌عنوان موتیفِ آزادی بازمی‌آیند." }, noteFa: "با symbol فرق دارد: motif تکرار می‌شود و الگو می‌سازد؛ symbol یک نماینده‌ی واحد است." },
  // m8-l1 — literary techniques
  { id: "en-c1-w076", term: "foreshadowing", meaningFa: "پیش‌آگاهی؛ اشاره‌ی زودهنگام به رویدادِ بعدی", pronunciation: "/fɔːˈʃædəʊɪŋ/ فورشادُوینگ", pos: "n", level: "C1", topic: "literature", example: { text: "The broken clock in chapter one foreshadows the ending.", fa: "ساعتِ شکسته در فصل اول، پایان داستان را پیش‌آگاه می‌کند." }, noteFa: "فعلش foreshadow است؛ خواننده‌ی C1 نشانه‌ها را پیش از وقوع می‌بیند: signals of foreshadowing." },
  { id: "en-c1-w077", term: "symbolism", meaningFa: "نمادگرایی؛ نظامِ نمادها", pronunciation: "/ˈsɪmbəlɪzəm/ سیمبُلیزُم", pos: "n", level: "C1", topic: "literature", example: { text: "The novel's symbolism of water mirrors the heroine's emotions.", fa: "نمادگراییِ آب در این رمان آینه‌ی احساساتِ قهرمان است." }, noteFa: "symbol (نمادِ واحد) → symbolism (نظام نمادها)؛ در تحلیل با فعل‌های functions as / stands for کار می‌شود." },
  { id: "en-c1-w078", term: "allusion", meaningFa: "اشاره‌ی ادبی به متن یا رویدادِ دیگر", pronunciation: "/əˈluːʒn/ اَلوشِن", pos: "n", level: "C1", topic: "literature", example: { text: "Her title is an allusion to a poem by Keats.", fa: "عنوانِ او اشاره‌ای ادبی به شعری از کیتس است." }, noteFa: "فعل: allude to؛ اسم: allusion to؛ با illusion («توهم») اشتباه نشود — تلفظ‌ها نزدیک‌اند!" },
  // m8-l2 — interpretation
  { id: "en-c1-w079", term: "ambiguity", meaningFa: "ابهام؛ چندپهلو بودن", pronunciation: "/ˌambɪˈɡjuːəti/ اَمبی‌گیوئیدی", pos: "n", level: "C1", topic: "literature", example: { text: "The poem's ambiguity invites several readings.", fa: "ابهامِ شعر چندین خوانش را ممکن می‌کند." }, noteFa: "در ادبیات، ابهام نقص نیست بلکه فرصت خوانش است؛ deliberately ambiguous؛ صفتش: ambiguous." },
  { id: "en-c1-w080", term: "irony", meaningFa: "طنزِ موقعیت؛ گویی‌ورزی", pronunciation: "/ˈaɪrəni/ آیرُنی", pos: "n", level: "C1", topic: "literature", example: { text: "The irony is that the safety inspector crashed his own car.", fa: "طنزِ ماجرا این است که بازرسِ ایمنی خودش تصادف کرد." }, noteFa: "irony با coincidence فرق دارد؛ انواعش: situational irony و verbal irony؛ صفتش: ironic." },
  { id: "en-c1-w081", term: "subtext", meaningFa: "زیرمتن؛ پیامِ ناگفته", pronunciation: "/ˈsʌbtekst/ سابتِکست", pos: "n", level: "C1", topic: "literature", example: { text: "The argument about money has a subtext of resentment.", fa: "بحث درباره‌ی پول، زیرمتنِ کینه‌ای پنهان دارد." }, noteFa: "پرسش تحلیل دیالوگ: زیرِ حرف چه می‌گذرد؟ در نمایشنامه‌ها و نامه‌های رسمی حیاتی است." },
  // m9-l0 — research essay: setup
  { id: "en-c1-w082", term: "hypothesis", meaningFa: "فرضیه", pronunciation: "/haɪˈpɒθəsɪs/ های‌پوثِسِس", pos: "n", level: "C1", topic: "academic", example: { text: "Our hypothesis is that bilingual children switch tasks faster.", fa: "فرضیه‌ی ما این است که کودکان دوزبانه سریع‌تر جابه‌جایی کار می‌کنند." }, noteFa: "جمعِ بی‌قاعده دارد: hypotheses /haɪˈpɒθəsiːz/؛ فعل رایج: test/propose a hypothesis." },
  { id: "en-c1-w083", term: "methodology", meaningFa: "روش‌شناسی؛ نظامِ روشِ پژوهش", pronunciation: "/ˌmeθəˈdɒlədʒi/ مِثودُلُژی", pos: "n", level: "C1", topic: "academic", example: { text: "The paper's methodology section explains how samples were chosen.", fa: "بخش روش‌شناسیِ مقاله توضیح می‌دهد نمونه‌ها چگونه انتخاب شدند." }, noteFa: "method = یک روش؛ methodology = نظامِ کلیِ روش‌ها؛ جمع: methodologies." },
  { id: "en-c1-w084", term: "findings", meaningFa: "یافته‌ها؛ نتایجِ پژوهش", pronunciation: "/ˈfaɪndɪŋz/ فایندینگز", pos: "n", level: "C1", topic: "academic", example: { text: "The findings support the original hypothesis.", fa: "یافته‌ها فرضیه‌ی نخستین را تأیید می‌کنند." }, noteFa: "در این معنی همیشه جمع است؛ فعل‌های رایج: present/report/replicate the findings." },
  // m9-l1 — sources and critique
  { id: "en-c1-w085", term: "cite", meaningFa: "ارجاع دادن؛ منبع را ذکر کردن", pronunciation: "/saɪt/ سایت", pos: "v", level: "C1", topic: "academic", example: { text: "You must cite every source you quote.", fa: "باید به هر منبعی که نقل می‌کنید ارجاع دهید." }, noteFa: "تلفظش با site و sight یکی است؛ cite a source/study؛ با quote فرق دارد: quote متنِ عیناً، cite نشانیِ منبع." },
  { id: "en-c1-w086", term: "critique", meaningFa: "نقدِ سنجش‌گرانه (اسم و فعل)", pronunciation: "/krɪˈtiːk/ کریتیک", pos: "n/v", level: "C1", topic: "academic", example: { text: "Her essay offers a sharp critique of the policy.", fa: "مقاله‌ی او نقدی تیز بر این سیاست ارائه می‌کند." }, noteFa: "قالب: critique of something؛ به‌عنوان فعل هم هست: critique an argument؛ ساختارمندتر از criticism." },
  { id: "en-c1-w087", term: "plagiarism", meaningFa: "سرقت علمی", pronunciation: "/ˈpleɪdʒərɪzəm/ پلِیجَریزُم", pos: "n", level: "C1", topic: "academic", example: { text: "Copying a paragraph without citation is plagiarism.", fa: "رونویسی از یک پاراگراف بدون ارجاع، سرقت علمی است." }, noteFa: "نامُعین است؛ فعل رایج: commit plagiarism؛ صفت: plagiarised (متونِ سرقت‌شده)." },
  // m9-l2 — wrapping up the essay
  { id: "en-c1-w088", term: "implication", meaningFa: "پیامد؛ دلالت", pronunciation: "/ˌɪmplɪˈkeɪʃn/ ایمپلیکِیشِن", pos: "n", level: "C1", topic: "academic", example: { text: "The policy's implications for rural schools are unclear.", fa: "پیامدهای این سیاست برای مدارسِ روستایی روشن نیست." }, noteFa: "دو معنا: پیامدِ عملیِ آینده و دلالتِ معنایی؛ به‌صورت جمع رایج است: the implications of X." },
  { id: "en-c1-w089", term: "scope", meaningFa: "دامنه؛ محدوده‌ی پژوهش", pronunciation: "/skəʊp/ اسکوپ", pos: "n", level: "C1", topic: "academic", example: { text: "The study's scope is limited to primary schools.", fa: "دامنه‌ی این مطالعه به مدارسِ ابتدایی محدود است." }, noteFa: "قالب: within/outside the scope of...؛ محدودکردنِ scope در پیشنهاد پژوهشی نشانه‌ی دقت است، نه ضعف." },
  { id: "en-c1-w090", term: "coherent", meaningFa: "منسجم؛ بانسجامِ منطقی", pronunciation: "/kəʊˈhɪərənt/ کووهیرِنت", pos: "adj", level: "C1", topic: "academic", example: { text: "A coherent essay moves smoothly from thesis to evidence.", fa: "انشای منسجم، نرم از تز به شواهد می‌گذرد." }, noteFa: "coherent = پیوندِ درونیِ منطقی؛ cohesive = پیوندِ زبانی (ضمایر و پیوندها)؛ هر دو لازم‌اند، معنی یکی نیست." },
];

export const c1Modules: Module[] = [
  { id: "en-c1-m0", level: "C1", title: { fa: "گذار به C1: nuance و register", en: "Transition to C1: nuance and register" }, descriptionFa: "وارد C1 شوید با تفکیک لحن رسمی و غیررسمی، زبانِ احتیاط (hedging) و فعل‌های دقیقِ گزارش؛ همراه با گوش‌سپاری به شکل‌های ضعیف در گفتار پیوسته.", lessonIds: ["en-c1-m0-l0", "en-c1-m0-l1", "en-c1-m0-l2"] },
  { id: "en-c1-m1", level: "C1", title: { fa: "inversion و ساختارهای تأکیدی", en: "Inversion and emphatic structures" }, descriptionFa: "با وارونگیِ ساخت‌های منفی (Never have I..., Not only did we...) و fronting و تأکیدِ do، جمله‌هایتان را به لحن سخنورانِ حرفه‌ای نزدیک کنید.", lessonIds: ["en-c1-m1-l0", "en-c1-m1-l1", "en-c1-m1-l2"] },
  { id: "en-c1-m2", level: "C1", title: { fa: "cleft sentences و nominalisation", en: "Cleft sentences and nominalisation" }, descriptionFa: "نوشتار آکادمیک دو ابزار می‌خواهد: جمله‌ی شکافتی برای برجسته‌سازی دقیق و اسم‌سازی برای تراکم رسمی؛ هر دو را به‌کار می‌گیرید.", lessonIds: ["en-c1-m2-l0", "en-c1-m2-l1", "en-c1-m2-l2"] },
  { id: "en-c1-m3", level: "C1", title: { fa: "hedging و modality در نوشتار آکادمیک", en: "Hedging and modality in academic writing" }, descriptionFa: "ادعای علمی را محتاط بیان می‌کنید: از may/might/could تا مجهولِ گزارشی (it has been suggested that) و تمایزِ correlation و causation.", lessonIds: ["en-c1-m3-l0", "en-c1-m3-l1", "en-c1-m3-l2"] },
  { id: "en-c1-m4", level: "C1", title: { fa: "استدلال سه‌لایه: thesis/antithesis/synthesis", en: "Three-layer argument: thesis, antithesis, synthesis" }, descriptionFa: "انشای متوازن می‌نویسید: تز، پذیرش و ردِ استدلال مقابل با concede/rebut/refute، و نتیجه‌گیری با on balance و strike a balance.", lessonIds: ["en-c1-m4-l0", "en-c1-m4-l1", "en-c1-m4-l2"] },
  { id: "en-c1-m5", level: "C1", title: { fa: "رسانه و سواد رسانه‌ای", en: "Media and media literacy" }, descriptionFa: "آناتومی صفحه‌ی نظر (editorial/op-ed/column)، framing و bias را می‌شناسید و موضع و بلاغتِ متن‌ها را تحلیل می‌کنید.", lessonIds: ["en-c1-m5-l0", "en-c1-m5-l1", "en-c1-m5-l2"] },
  { id: "en-c1-m6", level: "C1", title: { fa: "انگلیسی حرفه‌ای: مذاکره و قرارداد", en: "Professional English: negotiation and contracts" }, descriptionFa: "از counteroffer و leverage تا clause و binding؛ زبانِ مذاکره، ایمیلِ پیشنهاد متقابل و لحنِ دیپلماتیکِ جلسه‌ها را تمرین می‌کنید.", lessonIds: ["en-c1-m6-l0", "en-c1-m6-l1", "en-c1-m6-l2"] },
  { id: "en-c1-m7", level: "C1", title: { fa: "اصطلاحات و collocations پیشرفته", en: "Advanced collocations and idioms" }, descriptionFa: "ترکیب‌های ثابتِ سطح بالا (take precedence, bear in mind, come to terms with) و اصطلاح‌ها را در بافت واقعی به‌کار می‌گیرید.", lessonIds: ["en-c1-m7-l0", "en-c1-m7-l1", "en-c1-m7-l2"] },
  { id: "en-c1-m8", level: "C1", title: { fa: "ادبیات: close reading", en: "Literature: close reading" }, descriptionFa: "ابزارهای تحلیل متن ادبی را می‌آموزید — narrative voice, imagery, motif, foreshadowing — و از قطعه‌های واقعی خوانشِ عمیق تمرین می‌کنید.", lessonIds: ["en-c1-m8-l0", "en-c1-m8-l1", "en-c1-m8-l2"] },
  { id: "en-c1-m9", level: "C1", title: { fa: "کاپستون C1: research essay", en: "C1 capstone: the research essay" }, descriptionFa: "پایان مسیر: ساختار انشای پژوهشی از مقدمه تا نتیجه، ارجاع‌دهی و پاسخ به نقد، و انشای نهاییِ ۱۵۰ تا ۱۸۰ کلمه‌ای.", lessonIds: ["en-c1-m9-l0", "en-c1-m9-l1", "en-c1-m9-l2"] },
];

export const c1Lessons: Lesson[] = [
  // ---- m0: Transition to C1 ----
  {
    id: "en-c1-m0-l0", level: "C1", module: "en-c1-m0",
    title: { fa: "به C1 خوش آمدید: لحن رسمی و غیررسمی", en: "Welcome to C1: formal vs informal register" },
    objectivesFa: ["تفاوت register رسمی و غیررسمی را تشخیص دهید و به‌کار ببرید", "جایگزین‌های رسمیِ فعل‌های روزمره را بشناسید (commence/obtain/terminate)", "در یک ایمیل رسمی، لحن را یکدست نگه دارید"],
    estMinutes: 16,
    vocabIds: ["en-c1-w001", "en-c1-w002", "en-c1-w003"],
    elements: [
      { kind: "explain", titleFa: "register یعنی چه؟", bodyFa: "register یعنی انتخابِ واژه و ساختار بسته به مخاطب و موقعیت. یک پیام دوستی می‌گوید We'll get started soon و یک نامه‌ی رسمی می‌گوید The ceremony will commence at noon. معنی یکی است؛ آنچه فرق می‌سازد سطحِ رسمیت است. در C1 دیگر فقط «درست» نوشتن کافی نیست — باید لحن را آگاهانه انتخاب کنید.", examples: [{ text: "Informal: Let's start the meeting. — Formal: The meeting will commence shortly.", fa: "غیررسمی: بیا جلسه را شروع کنیم. — رسمی: جلسه به‌زودی آغاز می‌شود." }, { text: "Informal: Did you get the permit? — Formal: Have you obtained the permit?", fa: "غیررسمی: جواز را گرفتی؟ — رسمی: آیا جواز را کسب کرده‌اید؟" }], notesFa: ["قاعده‌ی سرانگشتی: هرچه متن کتبی‌تر و مخاطب ناشناس‌تر، register بالاتر.", "در این سطح، اختلافِ لحن بیشتر از گرامر در واژه‌هاست."] },
      { kind: "explain", titleFa: "جفت‌های رسمی/غیررسمیِ پرمصرف", bodyFa: "سه جفتِ امروز را الگو بگیرید: start → commence، get → obtain، end → terminate. توجه کنید که معادلِ رسمی معمولاً لاتین‌ریشه است و در اسناد، مراسم و ایمیل‌های اداری می‌آید؛ در گفت‌وگوی دوستانه به‌کار بردنش پف‌کرده و عجیب است.", examples: [{ text: "We commenced negotiations in April.", fa: "در آوریل مذاکرات را آغاز کردیم." }, { text: "Visitors may obtain a map at reception.", fa: "بازدیدکنندگان می‌توانند نقشه را از پذیرش بگیرند." }, { text: "The airline terminated its agreement with the caterer.", fa: "خط هوایی قراردادش با شرکتِ پذیرایی را خاتمه داد." }], notesFa: ["در ایمیلِ رسمی یکدست باشید: مخلوط‌کردن terminate با gonna لحن را می‌شکند.", "فعل‌های لاتین‌ریشه معمولاً +preposition نمی‌گیرند: obtain permission، نه obtain to."] },
      { kind: "dialogue", titleFa: "ایمیل رسمی یا پیام دوستانه؟", situationFa: "پریسا برای رویداد شرکت دو متن نوشته و از همکارش می‌پرسد کدام برای مدیرعامل مناسب است.", lines: [{ speaker: "Parisa", text: "Which version should I send to the CEO?", fa: "کدام نسخه را برای مدیرعامل بفرستم؟" }, { speaker: "Alex", text: "Read me the first one.", fa: "نسخه‌ی اول را برایم بخوان." }, { speaker: "Parisa", text: "'Hi — we'll get things going at ten and you can grab a map at reception.'", fa: "«سلام — کارها ساعت ده راه می‌افتد و نقشه را از پذیرش می‌گیری.»" }, { speaker: "Alex", text: "Too casual. Try: 'The ceremony will commence at ten; guests may obtain a programme at reception.'", fa: "خیلی خودمانی است. بگو: «مراسم ساعت ده آغاز می‌شود؛ مهمانان می‌توانند برنامه را از پذیرش دریافت کنند.»" }, { speaker: "Parisa", text: "Understood — formal register, one consistent voice.", fa: "متوجه شدم — لحن رسمی، یک صدای یکدست." }] },
      { kind: "tip", textFa: "قبل از ارسال هر متن، یک بار خودتان را جای گیرنده بگذارید و بپرسید: این متن صدایش مثل دوست است یا مثل اداره؟ هر دو بد است اگر با موقعیت نمی‌خواند." },
      {
        kind: "exercise", exercise: {
          kind: "multiple_choice", id: "en-c1-e001", skill: "vocabulary",
          promptFa: "معادلِ رسمیِ مناسب را انتخاب کنید (اعلان مراسم).",
          question: "The ceremony will ___ at noon sharp.",
          options: ["commence", "kick off", "get going", "wrap up"],
          answerIndex: 0,
          explanationFa: "در اعلانِ رسمی، commence جایگزین رسمیِ start است؛ kick off و get going خودمانی‌اند و wrap up یعنی «جمع‌کردن/به پایان رساندن»، نه شروع.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "matching", id: "en-c1-e002", skill: "vocabulary",
          promptFa: "هر فعلِ رسمی را به معنی فارسی‌اش وصل کنید.",
          pairs: [{ a: "commence", b: "آغاز کردن (رسمی)" }, { a: "obtain", b: "به‌دست آوردن؛ کسب کردن" }, { a: "terminate", b: "خاتمه دادن؛ پایان دادن" }],
          explanationFa: "این سه فعل، جایگزین‌های رسمیِ start / get / end هستند و در اسناد و اعلامیه‌ها می‌آیند.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "fill_blank", id: "en-c1-e003", skill: "vocabulary",
          promptFa: "جای خالی را با فعلِ رسمیِ این درس پر کنید.",
          sentence: "Employees may ___ a copy of the safety policy from the HR portal.",
          accepted: ["obtain", "request"],
          hintFa: "معادلِ رسمیِ «get»",
          explanationFa: "در متنِ رسمی به‌جای get از obtain استفاده می‌شود: obtain a copy/permission/approval.",
        },
      },
    ],
  },
  {
    id: "en-c1-m0-l1", level: "C1", module: "en-c1-m0",
    title: { fa: "زبانِ احتیاط: hedging", en: "Hedging language" },
    objectivesFa: ["ادعاها را با arguably، presumably و to some extent نرم کنید", "تفاوت حدسِ استدلالی (presumably) و قطعیت (obviously) را به‌کار ببرید", "در بحث، موضعِ محتاط اما مطمئن بسازید"],
    estMinutes: 15,
    vocabIds: ["en-c1-w004", "en-c1-w005", "en-c1-w006"],
    elements: [
      { kind: "explain", titleFa: "چرا احتیاط نشانه‌ی تسلط است؟", bodyFa: "مبتدی‌ها ادعا را قطعی می‌گویند؛ کاربرِ C1 ادعا را دفاع‌پذیر می‌کند. hedging یعنی شانه‌خالی‌کردن نیست — یعنی دقت: به‌جای This is the best solution می‌گویید This is arguably the best solution, to some extent depending on the team's size. چنین جمله‌ای پیش از آنکه کسی مخالفت کند، جا برای درجتان باز گذاشته است.", examples: [{ text: "Arguably, flexible hours improve morale.", fa: "می‌توان گفت ساعت‌های منعطف روحیه را بهتر می‌کند." }, { text: "Presumably the outage was caused by the upgrade.", fa: "احتمالاً این قطعیِ خدمات معلول ارتقا بوده است." }, { text: "The policy is, to some extent, working.", fa: "این سیاست تا حدی جواب می‌دهد." }], notesFa: ["arguably ادعا را حفظ می‌کند ولی آن را قابل‌دفاع می‌کند.", "presumably یعنی از شواهد نتیجه می‌گیرم؛ با obviously که از بداهت می‌آید فرق دارد."] },
      { kind: "explain", titleFa: "جای‌گذاری در جمله", bodyFa: "arguably و presumably معمولاً در آغاز یا پیش از فعل می‌آیند: Arguably, the plan... / The plan arguably... عبارت to some extent انعطاف دارد؛ در وسط جمله با دو ویرگول قاب می‌شود و در پایان هم می‌نشیند.", examples: [{ text: "Presumably, they have already reviewed the contract.", fa: "احتمالاً قرارداد را قبلاً بررسی کرده‌اند." }, { text: "It is arguably the most quoted line in the play.", fa: "می‌توان گفت معروف‌ترین خطِ نمایشنامه است." }, { text: "Costs fell to some extent, but not enough.", fa: "هزینه‌ها تا حدی کاهش یافت، اما نه به‌اندازه‌ی کافی." }], notesFa: ["سه ابزار را ترکیب کنید: Arguably, the reform will, to some extent, reduce costs."] },
      { kind: "dialogue", titleFa: "پیش‌بینی‌های محتاطانه", situationFa: "دو تحلیلگر درباره‌ی فروش سال بعد بحث می‌کنند؛ یکی قطعی می‌گوید و دیگری محتاط.", lines: [{ speaker: "Dana", text: "Sales will double next year — the new market is huge.", fa: "فروش سال بعد دو برابر می‌شود — بازار جدید عظیم است." }, { speaker: "Omid", text: "Presumably you've factored in the licensing delay?", fa: "احتمالاً تأخیرِ مجوز را هم در نظر گرفته‌ای؟" }, { speaker: "Dana", text: "Fair point. It will help, though.", fa: "نکته‌ی درستی است. البته کمک خواهد کرد." }, { speaker: "Omid", text: "Arguably, to some extent — but doubling is a bold claim.", fa: "می‌توان گفت تا حدی — اما «دو برابر» ادعای جسورانه‌ای است." }, { speaker: "Dana", text: "Let me rephrase: the new market may drive significant growth.", fa: "بگذار جور دیگر بگویم: بازار جدید ممکن است رشدی چشمگیر بسازد." }] },
      { kind: "tip", textFa: "در انشا، هر ادعای قوی را با یک hedging جفت کنید؛ آزمون‌دهنده‌ی C1 به‌دنبال همین تعادل می‌گردد." },
      {
        kind: "exercise", exercise: {
          kind: "multiple_choice", id: "en-c1-e004", skill: "vocabulary",
          promptFa: "گزینه‌ای را انتخاب کنید که ادعا را «قابل‌دفاع اما مطمئن» می‌کند.",
          question: "___, this is the most effective approach, though not everyone agrees.",
          options: ["Arguably", "Definitely", "Obviously", "Certainly"],
          answerIndex: 0,
          explanationFa: "arguably ادعا را نرم اما مطمئن می‌کند و با though not everyone agrees هم‌خوان است؛ بقیه‌ی گزینه‌ها قاطعیت می‌دهند.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "fill_blank", id: "en-c1-e005", skill: "vocabulary",
          promptFa: "جای خالی را با عبارتِ احتیاطِ این درس پر کنید.",
          sentence: "The reform will improve outcomes ___, though the gains vary by region.",
          accepted: ["to some extent", "to a certain extent"],
          hintFa: "تا حدی",
          explanationFa: "عبارت to some extent در پایان جمله، میزانِ ادعا را محدود می‌کند: «تا حدی».",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "translation", id: "en-c1-e006", skill: "writing",
          promptFa: "این جمله را به انگلیسی ترجمه کنید (از هر دو ابزارِ احتیاط استفاده کنید).",
          direction: "from_fa",
          source: "احتمالاً این تصمیم تا حدی هزینه‌ها را کاهش می‌دهد.",
          accepted: ["Presumably this decision will reduce costs to some extent.", "Presumably, this decision will reduce costs to some extent.", "Presumably the decision will reduce costs to some extent.", "Presumably this decision will cut costs to some extent."],
          explanationFa: "presumably برای نتیجه‌گیریِ منطقی و to some extent برای محدودکردن میزان؛ هر دو در یک جمله طبیعی‌اند.",
        },
      },
    ],
  },
  {
    id: "en-c1-m0-l2", level: "C1", module: "en-c1-m0",
    title: { fa: "فعل‌های دقیقِ گزارش: claim, assert, contend", en: "Precision reporting verbs" },
    objectivesFa: ["تفاوت بار معناییِ claim، assert و contend را تشخیص دهید", "فعلِ گزارشی را با موضعِ گوینده تطبیق دهید", "شکل‌های ضعیف در گفتار پیوسته را بشناسید و بشنوید"],
    estMinutes: 17,
    vocabIds: ["en-c1-w007", "en-c1-w008", "en-c1-w009"],
    elements: [
      { kind: "explain", titleFa: "سه فعل، سه موضع", bodyFa: "فعلِ گزارشی، نگاهِ گوینده را هم گزارش می‌کند. claim یعنی ادعا — اثبات نیامده و شاید مشکوک: The firm claims its app is secure (من باورش را نمی‌کنم). assert یعنی با قاطعیت گفتن، بدون شبهه: The minister asserted that reforms would stand. contend یعنی استدلال‌محور؛ معمولاً در برابر مخالف: The author contends that cities benefit from remote work. انتخابِ درستِ فعل، قضاوتِ شما را در متن می‌آورد.", examples: [{ text: "Critics claim the data were cherry-picked.", fa: "منتقدان ادعا می‌کنند داده‌ها دست‌چین شده‌اند." }, { text: "She asserted her innocence throughout.", fa: "او در تمام مدت بر بی‌گناهی‌اش اصرار داشت." }, { text: "The paper contends that the ban is counterproductive.", fa: "مقاله استدلال می‌کند که این ممنوعیت نتیجه‌ی معکوس دارد." }], notesFa: ["در متنِ خبری، claim یعنی خبر هنوز تأیید نشده؛ معادل «ادعا می‌شود».", "برای نویسنده‌ی مقاله‌ای که استدلال می‌کند، از contend یا argue استفاده کنید نه claim."] },
      { kind: "pronunciation", titleFa: "شکل‌های ضعیف در گفتار پیوسته", items: [{ term: "and", ipa: "/ənd/, /ən/", guidanceFa: "در جریان گفتار «اِند/اِن» می‌شود: bread and butter → bread'n'butter." }, { term: "of", ipa: "/əv/", guidanceFa: "به «اُوِ» ضعیف تبدیل می‌شود: cup of tea → کپ‌اِوِ تی؛ در claim most of the data، of تقریباً محو است." }, { term: "to", ipa: "/tə/", guidanceFa: "پیش از صامت «تُ»: claim to know → کلیم‌تُ نوو." }, { term: "that", ipa: "/ðət/", guidanceFa: "در نقشِ پیوند، حرف صدادارش ضعیف می‌شود: assert that → اَسِرت‌ذِت." }, { term: "for", ipa: "/fə/", guidanceFa: "«فُر/فُ» می‌شود: contend for attention → کنتِند‌فُر اَتِنشِن." }] },
      { kind: "tip", textFa: "در خواندن مقاله، فعلِ گزارشیِ هر جمله را دایره بکشید: نویسنده با همین یک کلمه می‌گوید خودش به ادعا اعتقاد دارد یا نه." },
      {
        kind: "exercise", exercise: {
          kind: "multiple_choice", id: "en-c1-e007", skill: "vocabulary",
          promptFa: "فعلِ مناسب برای ادعای بدونِ اثبات را انتخاب کنید.",
          question: "The paper ___ that the results apply worldwide, without offering much proof.",
          options: ["claims", "proves", "confirms", "demonstrates"],
          answerIndex: 0,
          explanationFa: "بدونِ proof، فعل باید claim باشد که بارِ شبهه دارد؛ prove/confirm/demonstrate اثبات‌شدگی را می‌گویند و ناسازگارند.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "word_order", id: "en-c1-e008", skill: "grammar",
          promptFa: "کلمه‌ها را به ترتیب درست چینید.",
          taskFa: "یعنی: «منتقدان ادعا می‌کنند که این سیاست بیش از حد هزینه‌بر است.»",
          words: ["Critics", "the", "policy", "claim", "is", "that", "too", "costly", "."],
          answer: "Critics claim that the policy is too costly.",
          explanationFa: "claim that + جمله؛ فعلِ گزارشی در آغازِ بندِ گزارش می‌نشیند.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "fill_blank", id: "en-c1-e009", skill: "vocabulary",
          promptFa: "فعلِ گزارشیِ استدلال‌محور را بنویسید (در برابر مخالفان).",
          sentence: "Researchers ___ that early results are promising, despite the criticism.",
          accepted: ["contend", "assert", "argue"],
          hintFa: "استدلال در برابر انتقاد",
          explanationFa: "با حضورِ despite the criticism، فعلِ contend (استدلال در برابر مخالف) بهترین است؛ assert و argue هم پذیرفته‌اند.",
        },
      },
    ],
  },
  // ---- m1: Inversion and emphasis ----
  {
    id: "en-c1-m1-l0", level: "C1", module: "en-c1-m1",
    title: { fa: "وارونگیِ ساخت‌های منفی", en: "Negative inversion" },
    objectivesFa: ["وارونگی پس از قیدهای منفی (Never, Rarely, Not only, Scarcely) را بسازید", "قالب‌های ثابت scarcely...when و no sooner...than را به‌کار ببرید", "تفاوت لحنِ جمله‌ی وارونگی و جمله‌ی عادی را تشخیص دهید"],
    estMinutes: 17,
    vocabIds: ["en-c1-w010", "en-c1-w011", "en-c1-w012"],
    elements: [
      { kind: "explain", titleFa: "قاعده: قیدِ منفی اول، فعلِ کمکی دوم، فاعل سوم", bodyFa: "وقتی قید یا عبارتِ منفی به آغازِ جمله می‌رود، ترتیبِ سؤال می‌گیریم: Never have I seen..., Rarely do we..., Under no circumstances should you.... این وارونگی (inversion) تأکید و لحنِ ادبی می‌سازد و در سخنرانی، نامه‌ی رسمی و انشا پرقدرت است.", examples: [{ text: "Never have I seen such a well-organised event.", fa: "هرگز رویدادی با چنین نظم ندیده‌ام." }, { text: "Not only did we miss the deadline, but we also lost the client.", fa: "نه‌تنها ضرب‌الاجل را از دست دادیم، بلکه مشتری را هم از دست دادیم." }, { text: "Rarely does a first draft survive unedited.", fa: "به‌ندرت پیش‌نویسِ اول بی‌ویرایش باقی می‌ماند." }], notesFa: ["کمکیِ درست را از زمانِ جمله بگیرید: گذشته → did/had، حال → do/does، حال کامل → have/has.", "بعد از وارونگی، ادامه‌ی جمله ترتیبِ عادی دارد."] },
      { kind: "explain", titleFa: "دو قالبِ ثابتِ زمانی", bodyFa: "دو جفت را حفظ کنید: Scarcely had... when... و No sooner had... than... هر دو یعنی «به‌محض اینکه». دامِ آزمون در than/when است: با no sooner فقط than.", examples: [{ text: "Scarcely had the doors opened when the queue stretched round the block.", fa: "به‌سختی درها باز شده بود که صف دورِ ساختمان کشیده شد." }, { text: "No sooner had she signed the contract than regrets set in.", fa: "به‌محض اینکه قرارداد را امضا کرد، حسرت گرفت." }], notesFa: ["در هر دو قالب، گذشته‌ی کامل + وارونگی است: had + فاعل + قسمت سوم.", "شکلِ عادیِ بدونِ تأکید: She had no sooner signed than... (بدون وارونگی هم ممکن است)."] },
      { kind: "pronunciation", titleFa: "تکیه‌ی تأکیدی در وارونگی", items: [{ term: "Never have I", ipa: "/ˈnevər əv aɪ/", guidanceFa: "تکیه روی Never می‌افتد و have ضعیف می‌شود؛ همان کلمه‌ی منفی، بارِ احساسی را می‌برد." }, { term: "No sooner had", ipa: "/nəʊ ˈsuːnə həd/", guidanceFa: "No sooner تکیه دارد؛ had به /həd/ ضعیف می‌شود و تقریباً شنیده نمی‌شود." }, { term: "Under no circumstances", ipa: "/ˌʌndə nəʊ ˈsɜːkəmstənsɪz/", guidanceFa: "تکیه روی no می‌افتد؛ این تأکید، سخت‌گیریِ قانون را صوتی می‌کند." }] },
      { kind: "dialogue", titleFa: "قوانین آزمایشگاه", situationFa: "سرپرست آزمایشگاه قوانین تازه را با جدیت اعلام می‌کند؛ همه‌ی جمله‌هایش وارونگیِ تأکیدی دارند.", lines: [{ speaker: "Supervisor", text: "Under no circumstances should samples leave this room.", fa: "در هیچ شرایطی نمونه‌ها نباید از این اتاق خارج شوند." }, { speaker: "Nasim", text: "Not even for calibration?", fa: "حتی برای کالیبره‌کردن؟" }, { speaker: "Supervisor", text: "Not under any circumstances. Last month, rarely did we get such a clear breach.", fa: "در هیچ شرایطی. ماه پیش به‌ندرت چنین تخلفِ روشنی داشتیم." }, { speaker: "Nasim", text: "No sooner had I read the memo than you posted the new rule.", fa: "به‌محض اینکه یادداشت را خواندم، شما قانونِ تازه را نصب کردید." }, { speaker: "Supervisor", text: "Exactly — and never have I enforced a rule this strictly.", fa: "دقیقاً — و هرگز قانونی را با این شدت اجرا نکرده‌ام." }] },
      { kind: "tip", textFa: "در ایمیل‌های رسمی، یک وارونگی در کلِ نامه کافی است؛ دو سه بار پشت‌سرهم، تئاتری می‌شود." },
      {
        kind: "exercise", exercise: {
          kind: "word_order", id: "en-c1-e010", skill: "grammar",
          promptFa: "کلمه‌ها را به ترتیب درست چینید (وارونگیِ تأکیدی).",
          taskFa: "یعنی: «هرگز چنین به‌هم‌ریختگی‌ای ندیده‌ام.»",
          words: ["I", "Never", "have", "seen", "such", "a", "mess", "."],
          answer: "Never have I seen such a mess.",
          explanationFa: "قیدِ منفی Never در آغاز، فعلِ کمکی have را پیش از فاعل I می‌برد: Never have I seen....",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "fill_blank", id: "en-c1-e011", skill: "grammar",
          promptFa: "فعلِ کمکیِ درست را بنویسید (وارونگی پس از Not only).",
          sentence: "Not only ___ the delay cost us money, but it also damaged our reputation.",
          accepted: ["did"],
          hintFa: "گذشته‌ی ساده + وارونگی",
          explanationFa: "با Not only در آغاز، کمکیِ گذشته‌ی ساده did پیش از فاعل می‌آید: Not only did the delay cost us money.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "error_detection", id: "en-c1-e012", skill: "grammar",
          promptFa: "بخش نادرست جمله را پیدا کنید.",
          sentence: "Rarely we see such dedication in new employees.",
          options: ["Rarely", "we see", "such dedication", "in new employees"],
          answerIndex: 1,
          correction: "do we see",
          correctedSentence: "Rarely do we see such dedication in new employees.",
          explanationFa: "بعد از قیدِ منفی در آغاز جمله، وارونگی الزامی است: Rarely do we see... نه Rarely we see.",
        },
      },
    ],
  },
  {
    id: "en-c1-m1-l1", level: "C1", module: "en-c1-m1",
    title: { fa: "fronting و تأکیدِ emphatic do", en: "Fronting and emphatic do" },
    objectivesFa: ["با fronting (Not until..., Only then...) بخشِ مهم جمله را جلو بیاورید", "با do تأکیدی، انکارِ سوءتفاهم را بیان کنید", "جمله‌های عادی و جابه‌جاشده را به‌کار ببرید و مقایسه کنید"],
    estMinutes: 16,
    vocabIds: ["en-c1-w013", "en-c1-w014", "en-c1-w015"],
    elements: [
      { kind: "explain", titleFa: "fronting: جابه‌جایی برای تأکید", bodyFa: "هر جزءِ جمله را می‌توان به اول برد تا شنیده شود: Not until the second draft did the essay take shape، Only then did we understand the problem. بعد از این‌ها وارونگی می‌آید. این ساختار در روایت و سخنرانی، ریتم را می‌شکند و گوش را بیدار می‌کند.", examples: [{ text: "Not until the deadline passed did we notice the error.", fa: "تا وقتی ضرب‌الاجل گذشت، خطا را ندیده بودیم." }, { text: "Only then did the scale of the loss become clear.", fa: "فقط آن هنگام بود که بزرگیِ زیان روشن شد." }, { text: "At no point did the manual mention this risk.", fa: "در هیچ بخشی از دفترچه به این خطر اشاره نشده بود." }], notesFa: ["فرمول مشترک: قیدِ تأکیدی + did/does/did or had + فاعل + فعلِ ساده/قسمت سوم.", "با Only after/when/then وارونگی می‌آید؛ با Only you نمی‌آید."] },
      { kind: "explain", titleFa: "do تأکیدی: «من واقعاً همین را گفتم»", bodyFa: "do را پیش از فعلِ اصلی بیاورید تا سوءتفاهم را رد یا تعجب را نشان دهید: I did email them twice (واقعاً ایمیل زدم!). در گذشته do did می‌شود؛ در سوم‌شخص does؛ در آینده از صفتِ خودِ فعل استفاده می‌شود (I really will send it).", examples: [{ text: "I did call you — you must have missed it.", fa: "واقعاً زنگ زدم — حتماً ندیده گرفته‌ای." }, { text: "She does know the policy; she simply ignored it.", fa: "او واقعاً قانون را می‌داند؛ فقط نادیده گرفته است." }, { text: "You do have a point, but the data are thin.", fa: "حق با تو است، ولی داده‌ها کم است." }], notesFa: ["do تأکیدی فقط در حال و گذشته ساده ممکن است؛ در زمان‌های دیگر، قید (really, definitely) جای آن را می‌گیرد.", "در نوشتار آکادمیک کم است؛ در مکالمه و ایمیلِ مؤدبانه‌ی تعارض‌آمیز بسیار مفید است."] },
      { kind: "tip", textFa: "در جلسه اگر کسی بگوید You never sent the report، پاسخِ قدرتمند: I did send it on Tuesday — please check your spam folder." },
      {
        kind: "exercise", exercise: {
          kind: "fill_blank", id: "en-c1-e013", skill: "grammar",
          promptFa: "فعلِ کمکیِ تأکیدی را بنویسید (ردِ سوءتفاهم).",
          sentence: "I ___ did email them twice, but they never replied.",
          accepted: ["did"],
          hintFa: "تأکید بر واقعی‌بودنِ کار",
          explanationFa: "do تأکیدی در گذشته = did: I did email them یعنی «واقعاً ایمیل زدم».",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "word_order", id: "en-c1-e014", skill: "grammar",
          promptFa: "کلمه‌ها را به ترتیب درست چینید (fronting + وارونگی).",
          taskFa: "یعنی: «تا وقتی ضرب‌الاجل گذشت، خطا را ندیده بودیم.»",
          words: ["we", "the", "did", "Not", "until", "deadline", "passed", "notice", "error", "the", "."],
          answer: "Not until the deadline passed did we notice the error.",
          explanationFa: "Not until + بندِ گذشته، بعد فعلِ کمکی did پیش از فاعل: Not until... did we notice...",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "multiple_choice", id: "en-c1-e015", skill: "grammar",
          promptFa: "گزینه‌ی درست را انتخاب کنید.",
          question: "___ had she finished her speech when the audience stood up.",
          options: ["Hardly", "Hardly ever", "Hardly if", "Even hardly"],
          answerIndex: 0,
          explanationFa: "قالبِ ثابت Hardly had + فاعل + قسمت سوم ... when...؛ Hardly ever در آغازِ جمله با این ساختار نمی‌آید.",
        },
      },
    ],
  },
  {
    id: "en-c1-m1-l2", level: "C1", module: "en-c1-m1",
    title: { fa: "پیوندهای نتیجه‌ی رسمی: hence, thereby, thus", en: "Formal result connectors: hence, thereby, thus" },
    objectivesFa: ["hence و thus را در نتیجه‌سازیِ کتابی به‌کار ببرید", "قالبِ خاصِ thereby + -ing را بنویسید", "پاراگرافی با نتیجه‌گیریِ رسمی و وارونگی‌ها بنویسید"],
    estMinutes: 15,
    vocabIds: ["en-c1-w016", "en-c1-w017", "en-c1-w018"],
    elements: [
      { kind: "explain", titleFa: "سه پیوند، سه جایگاه", bodyFa: "hence و thus در نتیجه‌سازیِ متنِ رسمی می‌آیند؛ hence پس از ویرگول‌نقطه یا ویرگول، thus هم در آغازِ بند یا پس از ویرگول. thereby متفاوت است: با شکلِ -ing فعل، نتیجه‌ی همان جمله را می‌بندد: The firm cut prices, thereby attracting new customers.", examples: [{ text: "The data are incomplete; hence, the results are provisional.", fa: "داده‌ها ناقص‌اند؛ از این رو نتایج موقت‌اند." }, { text: "The bridge was closed, thus doubling journey times.", fa: "پل بسته شد و در نتیجه زمانِ سفر دو برابر شد." }, { text: "They merged the two units, thereby cutting duplicated work.", fa: "دو واحد را ادغام کردند و بدین‌سان کارِ تکراری را حذف کردند." }], notesFa: ["این پیوندها را در گفتار روزمره به‌کار نبرید؛ آنجا so و that's why جواب می‌دهد.", "thereby + -ing را با thereby that اشتباه نکنید — قالبِ that ندارد."] },
      { kind: "explain", titleFa: "ترکیب با وارونگی: انشای تأکیدی", bodyFa: "قدرتِ واقعی وقتی است که پیوندِ نتیجه با وارونگی ترکیب شود: The rules were unclear. Hence, under no circumstances could staff proceed alone. در انشای C1 این ترکیب، نثر را بلند و مؤثر می‌کند.", examples: [{ text: "Funding was cut; hence, only urgent projects proceeded.", fa: "بودجه کسر شد؛ از این رو فقط پروژه‌های فوری ادامه یافتند." }, { text: "The contract was vague, thus allowing each side to reinterpret it.", fa: "قرارداد مبهم بود و در نتیجه هر طرف می‌توانست آن را به نفعِ خود تفسیر کند." }], notesFa: ["در جمله‌ی پایانیِ پاراگراف‌ها بیشترین اثر را دارند.", "moreover/therefore را جایگزین نکنید — هر کدام نقشِ متفاوتی دارند."] },
      { kind: "tip", textFa: "تمرینِ نوشتاری: سه جمله با so بنویسید و هر کدام را یک بار با hence یا thus بازنویسی کنید؛ تفاوتِ لحن را خودتان بشنوید." },
      {
        kind: "exercise", exercise: {
          kind: "matching", id: "en-c1-e016", skill: "vocabulary",
          promptFa: "هر پیوندِ نتیجه را به معنی فارسی‌اش وصل کنید.",
          pairs: [{ a: "hence", b: "از این رو؛ بنابراین (کتابی)" }, { a: "thereby", b: "بدین‌سان؛ از این طریق" }, { a: "thus", b: "پس؛ در نتیجه" }],
          explanationFa: "هر سه نتیجه را در نثر رسمی می‌بندند؛ thereby ویژگیِ قالبِ thereby + -ing را دارد.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "fill_blank", id: "en-c1-e017", skill: "grammar",
          promptFa: "پیوندِ نتیجه‌ی مناسب را بنویسید (قالبِ + -ing).",
          sentence: "The trial was abandoned early, ___ saving millions in costs.",
          accepted: ["thereby", "thus"],
          hintFa: "نتیجه‌ی فعلِ پیشین در همان جمله",
          explanationFa: "قالبِ thereby + -ing نتیجه‌ی فعلِ قبل را می‌بندد: thereby saving...؛ thus هم پذیرفته است.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "multiple_choice", id: "en-c1-e018", skill: "vocabulary",
          promptFa: "پیوندِ نتیجه‌ی مناسب را انتخاب کنید.",
          question: "The data were incomplete; ___, the conclusions remain tentative.",
          options: ["hence", "thereby", "moreover", "although"],
          answerIndex: 0,
          explanationFa: "بعد از ویرگول‌نقطه، پیوندِ نتیجه hence می‌آید؛ moreover اضافه می‌کند و although تقابل می‌سازد.",
        },
      },
    ],
  },
  // ---- m2: Cleft sentences and nominalisation ----
  {
    id: "en-c1-m2-l0", level: "C1", module: "en-c1-m2",
    title: { fa: "جمله‌های شکافتی: It was… that / What… is…", en: "Cleft sentences: It was… that / What… is…" },
    objectivesFa: ["با It was X that... یک جزءِ جمله را برجسته کنید", "با What X is/was... تمرکز را روی همان جزء ببرید", "دقیق‌ترین پیوندِ برجسته‌سازی (precisely, in particular) را به‌کار ببرید"],
    estMinutes: 16,
    vocabIds: ["en-c1-w019", "en-c1-w020", "en-c1-w021"],
    elements: [
      { kind: "explain", titleFa: "شکافتنِ جمله برای تأکید", bodyFa: "جمله‌ی شکافتی (cleft) یک جمله را دو تکه می‌کند تا یک جزء در نور بغلتد: I called her → It was her that I called (نه کس دیگر). قالب‌های اصلی: It was/is X that/who... و What happened was that... / What we need is X. این ساختار در پاسخ‌های اصلاحی و نوشتار تحلیلی طلایی است.", examples: [{ text: "It was the second draft that finally worked.", fa: "پیش‌نویسِ دوم بود که بالاخره جواب داد." }, { text: "What surprised me most was her calm under pressure.", fa: "چیزی که بیش از همه شگفت‌زده‌ام کرد، آرامشِ او زیرِ فشار بود." }, { text: "What matters is not the score but the reasoning.", fa: "مهم نمره نیست، استدلال است." }], notesFa: ["It was... that برای زمان/مکان/فاعل هم کار می‌کند: It was in 2019 that they expanded.", "What... is... وقتی می‌آید که می‌خواهید تعریف یا خلاصه کنید."] },
      { kind: "explain", titleFa: "نشانه‌گیریِ دقیق‌تر", bodyFa: "برای برجسته‌سازیِ ظریف‌تر، قیدِ دقیق‌ساز اضافه کنید: It was precisely this detail that convinced the jury؛ در داخل جمله هم می‌توانید بگویید The final scene, in particular, rewards a second viewing. specific در مقایسه با general: The course focuses specifically on academic writing.", examples: [{ text: "It was precisely her timing that saved the deal.", fa: "دقیقاً زمان‌بندیِ او بود که معامله را نجات داد." }, { text: "One chapter, in particular, caused the controversy.", fa: "یک فصل، به‌ویژه، جنجال را برانگیخت." }, { text: "The dataset focuses specifically on coastal towns.", fa: "این مجموعه‌داده به‌طور مشخص بر شهرهای ساحلی تمرکز دارد." }], notesFa: ["precisely در cleft، ادعای «همین و نه چیز دیگر» را قوی می‌کند.", "in particular بعد از اسم با دو ویرگول می‌آید."] },
      { kind: "dialogue", titleFa: "بازسازی داستان", situationFa: "دو کارگردان تئاتر درباره‌ی صحنه‌ی کلیدی نمایش بحث می‌کنند و با جمله‌های شکافتی روی جزئیات تأکید می‌کنند.", lines: [{ speaker: "Mina", text: "Why did the rehearsal fail yesterday?", fa: "چرا تمرین دیروز به مشکل خورد؟" }, { speaker: "Ben", text: "It was the lighting change that threw everyone off.", fa: "تغییرِ نور بود که همه را به‌هم ریخت." }, { speaker: "Mina", text: "Not the new lines?", fa: "خطوطِ جدید نه؟" }, { speaker: "Ben", text: "No — what really unsettled them was the timing shift.", fa: "نه — چیزی که واقعاً اسباب‌آشوب شد، جابه‌جاییِ زمان‌بندی بود." }, { speaker: "Mina", text: "Right. It was precisely the cue they'd practised least.", fa: "درست است. دقیقاً همان نشان‌گر بود که کمترین تمرین را رویش داشتند." }] },
      { kind: "tip", textFa: "تمرینِ گفتاری: یک جمله‌ی ساده بگویید و سه بار آن را بگویید، هر بار جزءِ متفاوتی را با cleft برجسته کنید: It was YOU that..., It was on TUESDAY that..., It was for HER that..." },
      {
        kind: "exercise", exercise: {
          kind: "word_order", id: "en-c1-e019", skill: "grammar",
          promptFa: "کلمه‌ها را به ترتیب درست چینید (جمله‌ی شکافتی).",
          taskFa: "یعنی: «پیش‌نویسِ دوم بود که بالاخره جواب داد.»",
          words: ["the", "It", "draft", "was", "that", "second", "finally", "worked", "."],
          answer: "It was the second draft that finally worked.",
          explanationFa: "قالبِ cleft: It was + جزءِ برجسته‌شده + that + بقیه‌ی جمله؛ در اینجا جزءِ برجسته‌شده فاعل است.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "fill_blank", id: "en-c1-e020", skill: "grammar",
          promptFa: "کلمه‌ی آغازگرِ جمله‌ی شکافتی را بنویسید.",
          sentence: "___ surprised me most was her calm under pressure.",
          accepted: ["What"],
          hintFa: "آغازگرِ قالبِ تعریف‌ساز",
          explanationFa: "قالبِ What... was... یک بندِ اسمی می‌سازد: What surprised me most + was + جزءِ برجسته‌شده.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "translation", id: "en-c1-e021", skill: "writing",
          promptFa: "این جمله را با قالبِ What... is... ترجمه کنید.",
          direction: "from_fa",
          source: "چیزی که واقعاً مهم است پایداری است، نه سرعت.",
          accepted: ["What really matters is sustainability, not speed.", "What really matters is sustainability rather than speed.", "What matters most is sustainability, not speed.", "What really matters is sustainability and not speed."],
          explanationFa: "قالبِ What + فعل + is + نکته‌ی اصلی، تأکید را روی پایداری می‌بندد و سرعت را با not کنار می‌گذارد.",
        },
      },
    ],
  },
  {
    id: "en-c1-m2-l1", level: "C1", module: "en-c1-m2",
    title: { fa: "اسم‌سازی در نثرِ آکادمیک", en: "Nominalisation in academic prose" },
    objectivesFa: ["فعل‌ها را به عبارت‌های اسمی تبدیل کنید (implement → the implementation of)", "متن را رسمی و متراکم کنید بدون آنکه نامفهوم شود", "بخشِ اسمی را با فعلِ مجهول ترکیب کنید"],
    estMinutes: 16,
    vocabIds: ["en-c1-w022", "en-c1-w023", "en-c1-w024"],
    elements: [
      { kind: "explain", titleFa: "از فعل به اسم: قاعده‌ی تراکم", bodyFa: "نثرِ آکادمیک فعل‌ها را اسم می‌کند: They implemented the policy → The implementation of the policy. نتیجه: مفعولِ کار موضوعِ جمله می‌شود و لحن رسمی و علمی می‌گیرد. الگوهای پرمصرف: adopt → the adoption of، shift → a shift towards/in، decline → a decline in.", examples: [{ text: "They adopted remote work quickly. → The adoption of remote work was swift.", fa: "دورکاری را سریع پذیرفتند → پذیرشِ دورکاری سریع بود." }, { text: "Prices shifted towards services. → A marked shift towards services occurred.", fa: "قیمت‌ها به‌سوی خدمات چرخید → چرخشی محسوس به‌سوی خدمات رخ داد." }, { text: "Sales declined in August. → A decline in sales was recorded in August.", fa: "فروش در مرداد کاهش یافت → کاهشی در فروش در مرداد ثبت شد." }], notesFa: ["overuse را بشناسید: هر جمله اسم‌سازی‌شده، متن را سنگین می‌کند؛ هر سه جمله یک‌بار اسم‌سازی کافی است.", "بعد از اسم‌سازی، فعلِ سبکِ مجهول بیاورید: was recorded, was observed, took place."] },
      { kind: "explain", titleFa: "کی اسم‌سازی کنیم؟", bodyFa: "سه موقعیت: گزارشِ نتیجه (A rise in sales was observed)، مقایسه‌ی روند‌ها (The adoption of e-readers changed publishing)، و حذفِ گوینده (The implementation of the policy took two years). اگر فاعلِ کار برای خواننده مهم است، جمله‌ی فعلی نگه دارید.", examples: [{ text: "The implementation of the new grading system took eight months.", fa: "اجرای نظامِ نمره‌دهیِ تازه هشت ماه طول کشید." }, { text: "The adoption of e-readers has changed publishing.", fa: "پذیرشِ کتاب‌خوان الکترونیکی نشر را دگرگون کرده است." }, { text: "There has been a marked shift towards flexible working.", fa: "چرخشِ محسوسی به‌سوی کارِ منعطف رخ داده است." }], notesFa: ["صفت‌های دقیق با این اسم‌ها می‌آیند: a marked shift، a gradual decline.", "در ایمیلِ روزمره اسم‌سازی نکنید: We implemented the policy بهتر است."] },
      { kind: "tip", textFa: "در خواندن مقاله، اسم‌سازی‌ها را پیدا کنید و سعی کنید جمله‌ی فعلیِ زیرشان را بازسازی کنید؛ همین تمرین، نویسندگیِ آکادمیک شما را سبک می‌کند." },
      {
        kind: "exercise", exercise: {
          kind: "fill_blank", id: "en-c1-e022", skill: "grammar",
          promptFa: "شکلِ اسمیِ فعلِ implement را بنویسید.",
          sentence: "The ___ of the new grading system took eight months.",
          accepted: ["implementation"],
          hintFa: "implement → اسم",
          explanationFa: "implement (فعل) → implementation (اسم): the implementation of the new grading system.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "word_order", id: "en-c1-e023", skill: "grammar",
          promptFa: "کلمه‌ها را به ترتیب درست چینید (عبارتِ اسمی + فعل).",
          taskFa: "یعنی: «پذیرشِ دورکاری زندگیِ شهری را دگرگون کرده است.»",
          words: ["has", "of", "The", "adoption", "work", "changed", "remote", "city", "life", "."],
          answer: "The adoption of remote work has changed city life.",
          explanationFa: "الگوی اسم‌سازی: the adoption of X + فعلِ کامل؛ فعل با فاعلِ اسمی هماهنگ است (has changed).",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "error_detection", id: "en-c1-e024", skill: "grammar",
          promptFa: "بخش نادرست جمله را پیدا کنید.",
          sentence: "The implementing of the new law caused weeks of confusion.",
          options: ["The implementing", "of the new law", "caused", "weeks of confusion"],
          answerIndex: 0,
          correction: "The implementation",
          correctedSentence: "The implementation of the new law caused weeks of confusion.",
          explanationFa: "شکلِ -ing در نقشِ اسم‌سازیِ آکادمیک به‌کار نمی‌رود؛ اسمِ از ریشه‌ی implement می‌شود implementation.",
        },
      },
    ],
  },
  {
    id: "en-c1-m2-l2", level: "C1", module: "en-c1-m2",
    title: { fa: "پیوندهای مرجع‌دهی رسمی و صفت‌های قوی", en: "Formal reference phrases and strong adjectives" },
    objectivesFa: ["با in terms of و with regard to معیار و موضوع را معرفی کنید", "ادعای قوی را با unprecedented مبتنی بر شاهد بنویسید", "پاراگرافِ تحلیلی با پیوندهای رسمی بنویسید"],
    estMinutes: 15,
    vocabIds: ["en-c1-w025", "en-c1-w026", "en-c1-w027"],
    elements: [
      { kind: "explain", titleFa: "معیارِ سنجش را معرفی کنید", bodyFa: "in terms of می‌گوید از کدام دریچه می‌سنجید: The plan succeeds in terms of cost. with regard to موضوعِ بحث را باز می‌کند، مخصوصاً در ایمیل: With regard to your query, I have consulted our legal team. هر دو ابزارِ انسجام در نوشتار تحلیلی‌اند.", examples: [{ text: "In terms of speed, the new system lags behind.", fa: "از نظرِ سرعت، سیستمِ تازه عقب است." }, { text: "With regard to the deadline, we need two more weeks.", fa: "در موردِ ضرب‌الاجل، دو هفته‌ی دیگر لازم داریم." }, { text: "The scheme was successful in terms of participation, though costly.", fa: "این طرح از نظرِ مشارکت موفق بود، هرچند پرهزینه." }], notesFa: ["with regard to درست است؛ in regards to غلطِ رایج است.", "در یک پاراگراف، تکرارِ in terms of را حداکثر یک بار نگه دارید."] },
      { kind: "explain", titleFa: "صفت‌های قوی با پشتوانه", bodyFa: "صفتِ قوی مثل unprecedented ادعای بزرگ می‌کند: «از این رو تا کنون سابقه نداشته». در نوشتار C1 هر صفتِ قوی را با داده جفت کنید: Demand was unprecedented, with waiting lists doubling in a year. بدونِ داده، صفتِ معتدل‌تر بگویید.", examples: [{ text: "Demand for the vaccine was unprecedented.", fa: "تقاضا برای واکسن بی‌سابقه بود." }, { text: "The speed of the recovery was unprecedented; no analyst had predicted it.", fa: "سرعتِ بهبود بی‌سابقه بود؛ هیچ تحلیلگری پیش‌بینی‌اش نکرده بود." }, { text: "The reform led to unprecedented growth in enrolment.", fa: "این اصلاح رشدی بی‌سابقه در ثبت‌نام پدید آورد." }], notesFa: ["unprecedented همیشه + noun می‌آید: unprecedented demand/growth/levels.", "معادلِ معتدل‌تر: remarkable, striking."] },
      { kind: "tip", textFa: "قلمروِ هر پاراگراف را با یک پیوندِ مرجع‌دهی باز کنید: With regard to costs, ... / In terms of impact, ... — خواننده می‌داند واردِ کدام بعدِ بحث شده‌اید." },
      {
        kind: "exercise", exercise: {
          kind: "matching", id: "en-c1-e025", skill: "vocabulary",
          promptFa: "هر عبارت را به معنی فارسی‌اش وصل کنید.",
          pairs: [{ a: "in terms of", b: "از نظرِ؛ بر حسبِ" }, { a: "with regard to", b: "در موردِ" }, { a: "unprecedented", b: "بی‌سابقه" }],
          explanationFa: "دو عبارتِ نخست، پیوندِ مرجع‌دهیِ متنِ رسمی‌اند و سومی صفتِ قویِ ادعا.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "fill_blank", id: "en-c1-e026", skill: "grammar",
          promptFa: "پیوندِ آغازگرِ ایمیلِ رسمی را بنویسید.",
          sentence: "___ regard to your recent email, I have consulted our legal team.",
          accepted: ["With", "with"],
          hintFa: "قالبِ ثابتِ + regard to",
          explanationFa: "قالبِ ثابت With regard to است (یا In regard to)؛ شکلِ in regards to غلط است.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "multiple_choice", id: "en-c1-e027", skill: "vocabulary",
          promptFa: "صفتِ مناسب را انتخاب کنید.",
          question: "The speed of the recovery was ___; no analyst had predicted it.",
          options: ["unprecedented", "unprepared", "unavoidable", "unsuitable"],
          answerIndex: 0,
          explanationFa: "چون هیچ تحلیلگری پیش‌بینی نکرده بود، صفتِ قویِ unprecedented درست است؛ بقیه معنایی با جمله ندارند.",
        },
      },
    ],
  },
  // ---- m3: Hedging and modality in academic writing ----
  {
    id: "en-c1-m3-l0", level: "C1", module: "en-c1-m3",
    title: { fa: "احتیاط با فعل‌های وجهی: may/might/could", en: "Hedging with may, might and could" },
    objectivesFa: ["نردبانِ احتمالِ may well > may > might > could را در ادعاهای پژوهشی به‌کار ببرید", "تفاوت imply و indicate را تشخیص دهید و بنویسید", "ادعای داده‌محورِ محتاط برای نتیجه‌ی پژوهش بنویسید"],
    estMinutes: 16,
    vocabIds: ["en-c1-w028", "en-c1-w029", "en-c1-w030"],
    elements: [
      { kind: "explain", titleFa: "نردبانِ احتمال", bodyFa: "در نوشتار پژوهشی، فعل وجهی یعنی میزانِ اطمینان. may well احتمالِ قوی می‌دهد: The rule may well reduce delays. may احتمالِ معمولی، might احتمالِ ضعیف‌تر، و could فقط امکانِ نظری. انتخابِ پله‌ی درست، اعتبارِ متن را می‌سازد.", examples: [{ text: "The new rule may well reduce delays.", fa: "قانون تازه بسیار محتمل است که تأخیرها را کاهش دهد." }, { text: "Extra sleep may improve concentration.", fa: "خوابِ بیشتر ممکن است تمرکز را بهتر کند." }, { text: "The difference might be explained by sample size.", fa: "تفاوت شاید با اندازه‌ی نمونه توضیح داده شود." }, { text: "The effect could exist in rare subgroups.", fa: "اثر ممکن است در زیرگروه‌های کمیاب وجود داشته باشد." }], notesFa: ["may well نه «خوب بودنِ ممکن» بلکه قیدِ intensifier است: احتمالِ زیاد.", "در نتیجه‌گیریِ مقاله، از might و could برای محتاط‌ترین حالت استفاده کنید."] },
      { kind: "explain", titleFa: "imply یا indicate؟", bodyFa: "indicate فعلِ خنثیِ گزارشِ شواهد است: The evidence indicates a steady decline. imply اما دلالتِ غیرمستقیم است — متن را نمی‌گوید، ولی نتیجه می‌دهد: The findings imply that early intervention matters. جفتِ مشهور: the text implies، the reader infers.", examples: [{ text: "All the evidence indicates a steady decline.", fa: "همه‌ی شواهد حاکی از کاهشی پیوسته است." }, { text: "The findings imply that early intervention matters.", fa: "یافته‌ها دلالت می‌کنند که مداخله‌ی زودهنگام اهمیت دارد." }, { text: "Her silence implied consent, we inferred.", fa: "سکوتِ او رضایت می‌رساند، همان‌طور که نتیجه گرفتیم." }], notesFa: ["بعد از indicate/imply با that + جمله می‌آیند.", "در مقاله، برای داده‌های عددی indicate و برای تفسیر imply."] },
      { kind: "dialogue", titleFa: "بازبینیِ پیش‌نویسِ مقاله", situationFa: "دو پژوهشگر جمله‌ی نتیجه‌گیریِ مقاله را مرور می‌کنند؛ یکی می‌خواهد ادعا را قوی کند و دیگری محتاط.", lines: [{ speaker: "Reviewer", text: "Your conclusion says the method is superior. Can we back that?", fa: "نتیجه‌گیری‌ات می‌گوید روش برتر است. می‌توانیم پشتوانه‌اش کنیم؟" }, { speaker: "Author", text: "The trial data indicate higher accuracy, at least.", fa: "داده‌های آزمایش دست‌کم دقتِ بیشتر را نشان می‌دهند." }, { speaker: "Reviewer", text: "So write: the findings imply that the method may well outperform the baseline.", fa: "پس بنویس: یافته‌ها دلالت می‌کنند که این روش به‌احتمالِ زیاد از خطِ پایه بهتر است." }, { speaker: "Author", text: "That's a fair hedge — we haven't tested other sites yet.", fa: "این احتیاط منصفانه است — هنوز سایت‌های دیگر را آزمون نکرده‌ایم." }, { speaker: "Reviewer", text: "Exactly. Indicate the evidence; imply the meaning; hedge the claim.", fa: "دقیقاً. شواهد را نشان بده؛ معنا را دلالت کن؛ ادعا را احتیاط کن." }] },
      { kind: "tip", textFa: "قبل از ارسالِ مقاله، همه‌ی is/will را با ذره‌بین ببینید: هر جا داده‌ی کامل ندارید، به may/might پایین‌بیندازید." },
      {
        kind: "exercise", exercise: {
          kind: "multiple_choice", id: "en-c1-e028", skill: "vocabulary",
          promptFa: "فعلِ گزارشِ خنثیِ شواهد را انتخاب کنید.",
          question: "The findings ___ that the trend is accelerating.",
          options: ["indicate", "deny", "exclude", "refuse"],
          answerIndex: 0,
          explanationFa: "indicate فعلِ خنثیِ گزارشِ شواهد است؛ deny و refuse نقض می‌کنند و exclude معنی «کنار گذاشتن» دارد.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "fill_blank", id: "en-c1-e029", skill: "grammar",
          promptFa: "فعلِ وجهیِ احتمالِ قوی را بنویسید (hedging آکادمیک).",
          sentence: "A rise in autumn sales ___ well reflect seasonal demand rather than real growth.",
          accepted: ["may", "might"],
          hintFa: "احتمالِ قوی: + well",
          explanationFa: "قالبِ احتمالِ قوی may well است (might well هم می‌شود)؛ با reflect محتاط‌ترین تفسیر را می‌سازد.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "translation", id: "en-c1-e030", skill: "writing",
          promptFa: "این جمله را با imply به انگلیسی ترجمه کنید.",
          direction: "from_fa",
          source: "داده‌ها به‌طور غیرمستقیم نشان می‌دهند که روشِ قبلی ایراد داشته است.",
          accepted: ["The data imply that the previous method was flawed.", "The data imply that the earlier method was flawed.", "The data imply that the previous method was defective.", "The data imply that the old method was flawed."],
          explanationFa: "دلالتِ غیرمستقیم با imply می‌آید: The data imply that...؛ «ایراد داشتن» با flawed یا defective.",
        },
      },
    ],
  },
  {
    id: "en-c1-m3-l1", level: "C1", module: "en-c1-m3",
    title: { fa: "مجهولِ گزارشی: it has been suggested that…", en: "Reporting passive: it has been suggested that…" },
    objectivesFa: ["ادعا را با مجهولِ گزارشی به گوینده‌ی نامعلوم نسبت دهید", "واژگانِ عدم‌قطعیتِ پژوهش را به‌کار ببرید (tentative, speculative, conjecture)", "تفاوت ادعای مبتنی بر شاهد و گمانه را بنویسید"],
    estMinutes: 16,
    vocabIds: ["en-c1-w031", "en-c1-w032", "en-c1-w033"],
    elements: [
      { kind: "explain", titleFa: "حذفِ گوینده با مجهولِ گزارشی", bodyFa: "برای ادعایی که منبعِ مشخص ندارد، گوینده را مجهول کنید: It has been suggested that... / It is widely believed that... / The method has been described as risky. این قالب، مسئولیتِ ادعا را می‌پراکند و لحنِ علمیِ احتیاط‌آمیز می‌سازد — ادامه‌ی طبیعیِ it is said that از B2 با میزانِ احتیاطِ بیشتر.", examples: [{ text: "It has been suggested that screen time affects sleep.", fa: "پیشنهاد شده که زمانِ صفحه‌نمایش بر خواب اثر می‌گذارد." }, { text: "It is widely believed that bilingualism delays dementia; the evidence, however, is mixed.", fa: "بسیار باور شده که دوزبانگی زوالِ عقل را به تأخیر می‌اندازد؛ اما شواهد ناهم‌سو است." }, { text: "The approach has been described as promising but untested.", fa: "این رویکرد «امیدوارکننده ولی آزمون‌نشده» توصیف شده است." }], notesFa: ["بعد از آن، ادعا را با صفتِ عدم‌قطعیت (tentative, speculative) هم‌وزن کنید.", "این قالب در مقدمه و مرورِ پیشینه‌ی مقاله پرتکرار است."] },
      { kind: "explain", titleFa: "واژگانِ عدم‌قطعیت", bodyFa: "سه واژه‌ی کلیدی: tentative یعنی موقت و آماده‌ی تغییر — a tentative conclusion؛ speculative یعنی حدس‌محور و فاقد شاهد — speculative claims؛ conjecture اسم است و گمانه‌ی بی‌دلیل — pure conjecture. این سه را کنار شواهدِ قطعی بگذارید تا طیفِ اعتبارِ متن روشن شود.", examples: [{ text: "The committee reached a tentative agreement.", fa: "کمیسیون به توافقی موقت رسید." }, { text: "Any link between the two events remains speculative.", fa: "هر پیوندی میان این دو رویداد همچنان حدسی است." }, { text: "The idea that the flood caused the eclipse is pure conjecture.", fa: "این ایده که طوفان علتِ گرفتگی بود، صرفاً گمانه است." }], notesFa: ["a matter of conjecture = موضوعِ حدس‌وزگمان، نه قطعیت.", "conjecture نامُعین است و با pure/mere intensify می‌شود."] },
      { kind: "tip", textFa: "ترتیبِ اعتبار: finding (شاهد) > indication (نشانه) > suggestion (پیشنهاد) > speculation (حدس) > conjecture (گمانه‌ی بی‌دلیل). متنِ خودتان را روی این خط نگه دارید." },
      {
        kind: "exercise", exercise: {
          kind: "matching", id: "en-c1-e031", skill: "vocabulary",
          promptFa: "هر واژه‌ی عدم‌قطعیت را به معنی فارسی‌اش وصل کنید.",
          pairs: [{ a: "tentative", b: "آزمایشی؛ غیرقطعی" }, { a: "speculative", b: "حدسی؛ گمانه‌زنانه" }, { a: "conjecture", b: "گمانه؛ حدسِ بی‌دلیل" }],
          explanationFa: "این سه، طیفِ اعتبارِ ادعا در متنِ پژوهشی را می‌سازند؛ conjecture منفی‌ترین است.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "fill_blank", id: "en-c1-e032", skill: "vocabulary",
          promptFa: "صفتِ عدم‌قطعیتِ مناسب را بنویسید (فاقد شواهد).",
          sentence: "Any link between the two events remains ___; we need more evidence.",
          accepted: ["speculative"],
          hintFa: "حدسی، نه مبتنی بر شاهد",
          explanationFa: "remains speculative یعنی پیوند هنوز حدسی است؛ با جمله‌ی we need more evidence هم‌خوان است.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "multiple_choice", id: "en-c1-e033", skill: "vocabulary",
          promptFa: "گزینه‌ی درست را انتخاب کنید.",
          question: "His idea that the flood was caused by the eclipse is pure ___.",
          options: ["conjecture", "evidence", "proof", "certainty"],
          answerIndex: 0,
          explanationFa: "با pure یعنی ادعای بی‌شاهد: conjecture؛ evidence و proof برعکسِ معنیِ جمله‌اند.",
        },
      },
    ],
  },
  {
    id: "en-c1-m3-l2", level: "C1", module: "en-c1-m3",
    title: { fa: "زبانِ محتاطِ داده: correlation و causation", en: "Cautious data language: correlation and causation" },
    objectivesFa: ["تفاوت correlation و causation را در جمله‌سازی رعایت کنید", "فرضیه را با put forward مطرح کنید و علتِ زیرین را با underlying بنویسید", "پاراگرافِ یافته‌ها با زبانِ احتیاط بازنویسی کنید"],
    estMinutes: 16,
    vocabIds: ["en-c1-w034", "en-c1-w035", "en-c1-w036"],
    elements: [
      { kind: "explain", titleFa: "همبستگی ≠ علّیت", bodyFa: "جمله‌ی طلاییِ پژوهش: Correlation does not imply causation — همبستگی به‌معنی علّیت نیست. وقتی دو متغیر با هم حرکت می‌کنند، صادقانه بگویید There is a strong correlation between A and B، نه A causes B. برای علتِ واقعی از underlying cause (علتِ زیرین) با احتیاط استفاده کنید.", examples: [{ text: "There is a strong correlation between screen time and poor sleep.", fa: "همبستگی قوی‌ای میان زمانِ صفحه‌نمایش و خوابِ بد هست." }, { text: "The underlying cause of the decline remains unclear.", fa: "علتِ زیرینِ این کاهش همچنان نامشخص است." }, { text: "Correlation does not imply causation — a third factor may drive both.", fa: "همبستگی دلالت بر علّیت نمی‌کند — عاملِ سومی ممکن است هر دو را بسازد." }], notesFa: ["قیدهای دقیقِ همبستگی: strong, weak, positive, negative.", "به‌جای causes بنویسید: is associated with / correlates with."] },
      { kind: "explain", titleFa: "مطرح‌کردنِ فرضیه", bodyFa: "برای پیش‌نهادِ تبیین از put forward استفاده کنید: The team put forward a new explanation for the anomaly. قالبِ پژوهشی: put forward a hypothesis/explanation/proposal. سپس همان را با hedging نگه دارید: The hypothesis, if supported, may well reshape the field.", examples: [{ text: "The team put forward a new explanation for the anomaly.", fa: "تیم توضیحی تازه برای این ناهنجاری مطرح کرد." }, { text: "Several researchers have put forward alternative hypotheses.", fa: "چند پژوهشگر فرضیه‌های بدلی مطرح کرده‌اند." }, { text: "The paper puts forward the hypothesis that sleep drives memory consolidation.", fa: "مقاله این فرضیه را مطرح می‌کند که خواب حافظه را تثبیت می‌کند." }], notesFa: ["put forward + اسم؛ با put off/postpone اشتباه نشود.", "در جلسه هم کار می‌کند: Let me put forward an alternative."] },
      { kind: "dialogue", titleFa: "همبستگی یا علت؟", situationFa: "دو دانشجوی کارشناسی‌ارشد درباره‌ی داده‌های پروژه بحث می‌کنند و یکی می‌خواهد ادعای علّیت بدهد.", lines: [{ speaker: "Sara", text: "Our data show coffee consumption rises with productivity — so coffee causes productivity!", fa: "داده‌های ما نشان می‌دهد مصرفِ قهوه با بهره‌وری بالا می‌رود — پس قهوه بهره‌وری می‌سازد!" }, { speaker: "Arman", text: "Careful — that's a correlation, not a cause. Busy people may just drink more coffee.", fa: "مراقب باش — این همبستگی است نه علت. شاید آدم‌های شلوغ فقط قهوه‌ی بیشتری می‌خورند." }, { speaker: "Sara", text: "So how do we phrase it?", fa: "پس چطور بنویسیمش؟" }, { speaker: "Arman", text: "We put forward the hypothesis that alertness mediates the link, but the underlying mechanism needs testing.", fa: "فرضیه‌ای مطرح می‌کنیم که هوشیاری این پیوند را واسطه می‌کند، ولی سازوکارِ زیرین باید آزمون شود." }, { speaker: "Sara", text: "Good — cautious but still interesting.", fa: "خوب است — محتاط ولی هنوز جالب." }] },
      { kind: "tip", textFa: "چک‌لیستِ احتیاط: ۱) correlation را با is associated with جایگزینِ causes کن؛ ۲) هر فرضیه را با put forward معرفی کن؛ ۳) علتِ عمقی را با underlying بنویس و آزمون‌پذیری‌اش را بگو." },
      {
        kind: "exercise", exercise: {
          kind: "fill_blank", id: "en-c1-e034", skill: "vocabulary",
          promptFa: "اسمِ آماریِ مناسب را بنویسید (بدون ادعای علّیت).",
          sentence: "There is a strong ___ between screen time and poor sleep quality.",
          accepted: ["correlation", "association"],
          hintFa: "همبستگی",
          explanationFa: "برای رابطه‌ی بدونِ ادعای علّیت: a strong correlation/association between A and B.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "multiple_choice", id: "en-c1-e035", skill: "vocabulary",
          promptFa: "فعلِ مناسب برای مطرح‌کردنِ فرضیه را انتخاب کنید.",
          question: "The team ___ a new explanation for the anomaly.",
          options: ["put forward", "put off", "put down", "put up with"],
          answerIndex: 0,
          explanationFa: "put forward an explanation/hypothesis = مطرح کردن؛ put off به تعویق انداختن، put down سرکوب یا ثبت کردن، put up with تحمل کردن.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "word_order", id: "en-c1-e036", skill: "grammar",
          promptFa: "کلمه‌ها را به ترتیب درست چینید.",
          taskFa: "یعنی: «علتِ زیرین همچنان نامشخص است.»",
          words: ["remains", "The", "underlying", "unclear", "cause", "."],
          answer: "The underlying cause remains unclear.",
          explanationFa: "صفتِ underlying پیش از اسم می‌آید: the underlying cause؛ فعلِ پیوندی remains با صفتِ unclear.",
        },
      },
    ],
  },
  // ---- m4: Three-layer argument ----
  {
    id: "en-c1-m4-l0", level: "C1", module: "en-c1-m4",
    title: { fa: "لایه‌ی نخست: تز و پذیرشِ نقطه‌ضعف", en: "Layer one: thesis and concession" },
    objectivesFa: ["تزِ انشا را با on balance و admittedly متوازن کنید", "گزینه‌ها را با weigh up بسنجید و مقایسه کنید", "پاراگرافِ تز با پیوندهای firstly/furthermore را بازنویسی کنید"],
    estMinutes: 16,
    vocabIds: ["en-c1-w037", "en-c1-w038", "en-c1-w039"],
    elements: [
      { kind: "explain", titleFa: "تزِ متوازن، نه تزِ نردبانی", bodyFa: "انشای C1 با تزِ یک‌طرفه شروع نمی‌شود. الگو: ادعا + پذیرشِ محدودیت + جهت‌گیری: Admittedly, the scheme is expensive; on balance, however, its benefits outweigh the cost. پیوندهای شناخته‌شده‌ی firstly/furthermore/however را می‌شناسید؛ حالا تُنِ آن‌ها را با این دو ابزار بالغ‌تر می‌کنید.", examples: [{ text: "Admittedly, remote study reduces supervision; on balance, its flexibility wins.", fa: "البته یادگیریِ دور، نظارت را کم می‌کند؛ در مجموع، انعطافش می‌برد." }, { text: "On balance, the advantages of a four-day week outweigh the drawbacks.", fa: "در مجموع، مزایای هفته‌ی چهارروزه بر معایبش می‌چربد." }, { text: "Before deciding, the council weighed up the costs against the benefits.", fa: "شورا پیش از تصمیم، هزینه‌ها را در برابر منافع سنجید." }], notesFa: ["admittedly در آغازِ پاراگرافِ «اقرار» می‌آید و بعداً با however پاسخ می‌گیرد.", "on balance برای جمله‌ی جمع‌بندیِ همان پاراگراف است؛ ultimately برای انتهای انشا."] },
      { kind: "explain", titleFa: "weigh up: سنجشِ دو کفه", bodyFa: "phrasal verbِ weigh up یعنی سنجیدنِ گزینه‌ها؛ قالبِ استانداردش weigh up A against B است: We must weigh up the risks against the rewards. در مقدمه‌ی انشا، همین فعل، قابِ بحث را می‌سازد: This essay weighs up both sides before concluding that...", examples: [{ text: "We must weigh up the risks against the rewards.", fa: "باید ریسک‌ها را در برابر منافع بسنجیم." }, { text: "It is worth weighing up speed against accuracy here.", fa: "اینجا ارزش دارد سرعت را در برابر دقت بسنجیم." }, { text: "Voters weighed up the promises against the record.", fa: "رأی‌دهندگان وعده‌ها را در برابر عملکرد سنجیدند." }], notesFa: ["weigh up + اسم؛ در بریتانیایی بسیار رایج است.", "هم‌معناها: assess, evaluate — ولی weigh up تصویری‌تر و گفتاری‌تر است."] },
      { kind: "tip", textFa: "در مقدمه‌ی انشا، دو جمله بسازید: یکی با admittedly (پذیرشِ نقطه‌ضعف دیدگاهِ مقابل) و یکی با on balance (موضعِ نهایی). همین دو جمله، انشا را C1 می‌کند." },
      {
        kind: "exercise", exercise: {
          kind: "multiple_choice", id: "en-c1-e037", skill: "vocabulary",
          promptFa: "قیدِ پذیرشِ نقطه‌ضعف را انتخاب کنید.",
          question: "___, the plan has weaknesses; on balance, however, its benefits are greater.",
          options: ["Admittedly", "Fortunately", "Undoubtedly", "Evidently"],
          answerIndex: 0,
          explanationFa: "admittedly نقطه‌ضعف را می‌پذیرد و بعداً however آن را جبران می‌کند؛ بقیه‌ی گزینه‌ها پذیرش نمی‌سازند.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "fill_blank", id: "en-c1-e038", skill: "grammar",
          promptFa: "پیوندِ جمع‌بندیِ متوازن را بنویسید.",
          sentence: "___ balance, the advantages of remote study outweigh the drawbacks.",
          accepted: ["On", "on"],
          hintFa: "قالبِ ثابتِ جمع‌بندی",
          explanationFa: "قالبِ ثابت on balance = «در مجموع»؛ در آغازِ جمله‌ی نتیجه‌گیریِ پاراگراف می‌آید.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "word_order", id: "en-c1-e039", skill: "grammar",
          promptFa: "کلمه‌ها را به ترتیب درست چینید.",
          taskFa: "یعنی: «باید هزینه‌ها و منافع را بسنجیم.»",
          words: ["the", "We", "weigh", "must", "up", "costs", "and", "benefits", "."],
          answer: "We must weigh up the costs and benefits.",
          explanationFa: "weigh up + دو مفعولِ هم‌پایه: the costs and benefits؛ فعلِ وجهی must پیش از weigh up می‌آید.",
        },
      },
    ],
  },
  {
    id: "en-c1-m4-l1", level: "C1", module: "en-c1-m4",
    title: { fa: "لایه‌ی دوم: antithesis — concede, rebut, refute", en: "Layer two: antithesis — concede, rebut, refute" },
    objectivesFa: ["نکته‌ی درستِ مخالف را با concede بپذیرید", "استدلالِ مقابل را با rebut و refuted با شواهد پاسخ دهید", "پاراگرافِ پاسخ‌به‌استدلال را با ترتیبِ concede → rebut بنویسید"],
    estMinutes: 17,
    vocabIds: ["en-c1-w040", "en-c1-w041", "en-c1-w042"],
    elements: [
      { kind: "explain", titleFa: "پذیرش، سپس پاسخ", bodyFa: "الگوی حرفه‌ایِ پاسخ: اول concede (اعتراف به نکته‌ی درست)، بعد rebut (رد با دلیل). I concede that the system is slow, but this objection overlooks the cost savings. پذیرشِ نکته، اعتبارِ شما را بالا می‌برد و پاسخِ بعدی را شنیدنی می‌کند.", examples: [{ text: "I concede that the system is slow, but it is reliable.", fa: "می‌پذیرم که سیستم کند است، ولی قابل‌اعتماد است." }, { text: "The author concedes the point, then rebuts it with new data.", fa: "نویسنده نکته را می‌پذیرد، بعد با داده‌ی تازه رد می‌کند." }, { text: "The committee firmly refuted the claim that the data had been altered.", fa: "کمیسیون ادعای تغییرِ داده‌ها را محکم باطل کرد." }], notesFa: ["rebut یعنی پاسخِ مستدل؛ refute یعنی اثباتِ نادرستی — refute قوی‌تر است.", "از deny برای پذیرفتن استفاده نکنید؛ deny یعنی انکارِ مطلق."] },
      { kind: "explain", titleFa: "ابزارِ رد: از نرم به سخت", bodyFa: "طیفِ پاسخ: concede (پذیرش) → question (تردید) → rebut (رد با دلیل) → refute (باطل‌کردن). جمله‌ی نمونه: The objection is reasonable in part; however, the new evidence rebuts it: sample sizes doubled, and results held. در انشا یک rebut کافی است؛ refute برای شواهدِ قاطع.", examples: [{ text: "The lawyers rebutted each accusation with documents.", fa: "وکلا هر اتهامی را با سند رد کردند." }, { text: "The study refutes the myth that left-handers die younger.", fa: "این پژوهش افسانه‌ی زودمردنِ چپ‌دست‌ها را باطل می‌کند." }, { text: "Opponents' concerns were largely rebutted by the pilot results.", fa: "نگرانی‌های مخالفان عمدتاً با نتایجِ آزمونِ مقدماتی رد شد." }], notesFa: ["بعد از refute، نتیجه را صریح بنویسید: ...which undermines the objection.", "اسم‌ها: a concession, a rebuttal, a refutation."] },
      { kind: "dialogue", titleFa: "مناظره‌ی کلاسی", situationFa: "دو دانشجو درباره‌ی ممنوعیتِ خودرو در مرکزِ شهر بحث می‌کنند؛ یکی concede می‌کند و بعد rebut.", lines: [{ speaker: "Leila", text: "Banning cars will just push traffic into our street.", fa: "ممنوع‌کردن خودرو فقط ترافیک را به خیابانِ ما می‌کشاند." }, { speaker: "Tom", text: "I concede that displacement is a real risk in the short term.", fa: "می‌پذیرم که جابه‌جاییِ ترافیک در کوتاه‌مدت ریسکِ واقعی است." }, { speaker: "Leila", text: "So you agree with us?", fa: "پس با ما موافقید؟" }, { speaker: "Tom", text: "Only partly. The pilot data rebut that fear: surrounding roads saw a nine percent drop.", fa: "فقط تا حدی. داده‌های آزمونِ مقدماتی این ترس را رد می‌کند: جاده‌های پیرامون نه‌درصد کاهش دیدند." }, { speaker: "Leila", text: "Then let's discuss the evidence, not the slogans.", fa: "پس بگذار درباره‌ی شواهد بحث کنیم، نه شعارها." }] },
      { kind: "tip", textFa: "در مذاکره هم همین الگو کار می‌کند: I concede the timeline is tight, but... — پذیرشِ کوچک، بهایِ اعتبارِ بزرگ است." },
      {
        kind: "exercise", exercise: {
          kind: "multiple_choice", id: "en-c1-e040", skill: "vocabulary",
          promptFa: "فعلِ پذیرشِ نکته‌ی مخالف را انتخاب کنید.",
          question: "Although I ___ that the system is slow, I do not accept that it is useless.",
          options: ["concede", "deny", "refuse", "contradict"],
          answerIndex: 0,
          explanationFa: "پذیرشِ نکته‌ی طرف مقابل concede است؛ deny و refuse برعکس‌اند و contradict معنی «ناسازگاری» دارد.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "fill_blank", id: "en-c1-e041", skill: "vocabulary",
          promptFa: "فعلِ ردِ باطل‌کننده را بنویسید (قوی‌تر از پاسخِ ساده).",
          sentence: "The committee firmly ___ the claim that the data had been altered.",
          accepted: ["refuted", "rejected"],
          hintFa: "اثباتِ نادرستی",
          explanationFa: "refute یعنی باطل کردن و اثباتِ نادرستی؛ rejected هم در این بافت پذیرفته است.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "word_order", id: "en-c1-e042", skill: "grammar",
          promptFa: "کلمه‌ها را به ترتیب درست چینید.",
          taskFa: "یعنی: «نویسنده اعتراض را با شواهدِ تازه رد می‌کند.»",
          words: ["with", "The", "author", "rebuts", "objection", "the", "new", "evidence", "."],
          answer: "The author rebuts the objection with new evidence.",
          explanationFa: "rebut + مفعول + with + ابزارِ رد: rebuts the objection with new evidence.",
        },
      },
    ],
  },
  {
    id: "en-c1-m4-l2", level: "C1", module: "en-c1-m4",
    title: { fa: "لایه‌ی سوم: synthesis و نتیجه‌گیری", en: "Layer three: synthesis and the conclusion" },
    objectivesFa: ["با notwithstanding نتیجه‌گیریِ پس از تقابل بنویسید", "با strike a balance راه‌حلِ میانه را صحنه‌پردازی کنید", "پاراگرافِ نتیجه‌گیریِ سه‌لایه را کامل بنویسید"],
    estMinutes: 16,
    vocabIds: ["en-c1-w043", "en-c1-w044", "en-c1-w045"],
    elements: [
      { kind: "explain", titleFa: "synthesis: از دو قطب به یک راه", bodyFa: "نتیجه‌گیریِ بالغ، تز و antithesis را جمع می‌کند: Notwithstanding the delays, the project succeeded — و بعد راهِ میانه را پیش‌نهاد می‌دهد: The new scheme strikes a balance between speed and quality. جمله‌های نهایی: Ultimately, ...، On balance, ...", examples: [{ text: "Notwithstanding the delays, the project succeeded.", fa: "علی‌رغم تأخیرها، پروژه موفق شد." }, { text: "The law strikes a balance between privacy and security.", fa: "قانون میان حریم خصوصی و امنیت توازن برقرار می‌کند." }, { text: "Ultimately, the quality of teaching is what matters.", fa: "در نهایت، کیفیتِ تدریس است که اهمیت دارد." }], notesFa: ["notwithstanding می‌تواند پس از اسم هم بیاید: the delays notwithstanding — لحنِ حقوقی‌تر.", "strike a balance between A and B؛ فعل strike ثابت است."] },
      { kind: "explain", titleFa: "ترتیبِ سه‌لایه در عمل", bodyFa: "نتیجه‌گیریِ استانداردِ C1 چنین می‌چیند: ۱) جمعِ دو طرف (Both sides concede real trade-offs)، ۲) وزن‌کشی (weighing flexibility against supervision)، ۳) حکمِ نهایی (On balance / Ultimately). یک جمله از هر لایه کافی است؛ سه جمله، یک نتیجه‌گیریِ کامل می‌سازد.", examples: [{ text: "Both sides concede real trade-offs. Ultimately, however, the evidence favours continuous assessment.", fa: "هر دو طرف معاوضه‌های واقعی را می‌پذیرند. اما در نهایت، شواهد به نفعِ ارزشیابیِ پیوسته است." }, { text: "Notwithstanding the initial costs, the policy must strike a balance between equity and efficiency.", fa: "علی‌رغم هزینه‌های اولیه، این سیاست باید میان عدالت و کارایی توازن برقرار کند." }], notesFa: ["در نتیجه‌گیری ادعای تازه نیاورید؛ فقط لایه‌ها را جمع کنید.", "قیدهای پایانی: ultimately, on balance, all things considered."] },
      { kind: "tip", textFa: "بازبینیِ نهاییِ انشا: هر پاراگراف باید یک نقش داشته باشد — تز، antithesis، synthesis. اگر جمله‌ای به هیچ لایه‌ای نمی‌خورد، پاکش کنید." },
      {
        kind: "exercise", exercise: {
          kind: "fill_blank", id: "en-c1-e043", skill: "grammar",
          promptFa: "پیوندِ «علی‌رغم» در نتیجه‌گیری را بنویسید (رسمی‌تر از despite).",
          sentence: "___ the high costs, the project went ahead as planned.",
          accepted: ["Notwithstanding", "Despite", "notwithstanding", "despite"],
          hintFa: "پیوندِ رسمیِ تقابل",
          explanationFa: "notwithstanding + اسم = علی‌رغم؛ جایگزینِ رسمیِ despite در نتیجه‌گیری.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "multiple_choice", id: "en-c1-e044", skill: "vocabulary",
          promptFa: "فعلِ درستِ collocation را انتخاب کنید.",
          question: "The compromise ___ a balance between speed and quality.",
          options: ["strikes", "makes", "does", "takes"],
          answerIndex: 0,
          explanationFa: "قالبِ ثابت strike a balance بین دو چیز است؛ make/do/take a balance غلطِ رایج است.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "translation", id: "en-c1-e045", skill: "writing",
          promptFa: "این نتیجه‌گیری را به انگلیسی ترجمه کنید.",
          direction: "from_fa",
          source: "در نهایت، این سیاست باید میان هزینه و عدالت توازن برقرار کند.",
          accepted: ["Ultimately, the policy must strike a balance between cost and fairness.", "Ultimately the policy must strike a balance between cost and fairness.", "In the end, the policy must strike a balance between cost and fairness.", "Ultimately, the policy has to strike a balance between cost and fairness."],
          explanationFa: "«در نهایت» با ultimately و «توازن برقرار کردن» با strike a balance between...؛ در جمله‌ی نتیجه‌گیریِ انشا.",
        },
      },
    ],
  },
  // ---- m5: Media and media literacy ----
  {
    id: "en-c1-m5-l0", level: "C1", module: "en-c1-m5",
    title: { fa: "آناتومی صفحه‌ی نظر: editorial, op-ed, columnist", en: "Anatomy of the opinion page" },
    objectivesFa: ["تفاوت editorial، op-ed و column را تشخیص دهید", "جایگاه و اعتبارِ هر متن را در روزنامه‌شناسی بسنجید", "متنِ نظر را از متنِ خبری تفکیک کنید"],
    estMinutes: 16,
    vocabIds: ["en-c1-w046", "en-c1-w047", "en-c1-w048"],
    elements: [
      { kind: "explain", titleFa: "سه نوع متنِ نظر", bodyFa: "editorial = سرمقاله؛ صدای رسمیِ هیئت تحریریه و موضعِ کلِ روزنامه. op-ed = مقاله‌ی نظرِ نویسنده‌ی بیرونی یا ستونی؛ کوتاه‌شده‌ی opposite the editorial page و لزوماً نظرِ روزنامه نیست. column = ستونِ ثابتِ یک columnist که با امضا و شخصیتِ خودش می‌نویسد.", examples: [{ text: "The editorial called the minister's plan 'reckless'.", fa: "سرمقاله، طرحِ وزیر را «بی‌محاسبه» خواند." }, { text: "Her op-ed on housing went viral within hours.", fa: "مقاله‌ی نظرش درباره‌ی مسکن چند ساعت وایرال شد." }, { text: "The paper's media columnist left for a rival outlet.", fa: "ستون‌نویسِ رسانه‌ی روزنامه به رسانه‌ی رقیب رفت." }], notesFa: ["برای پژوهش، editorial = موضعِ نهاد؛ op-ed = موضعِ فرد.", "نقل‌قول از editorial را به «روزنامه» نسبت دهید، از op-ed به «نویسنده»."] },
      { kind: "explain", titleFa: "چرا تفکیک مهم است؟", bodyFa: "خواننده‌ی سوادِ رسانه‌ای اول می‌پرسد: این متن چه‌جاست؟ متنِ خبری باید بی‌طرف گزارش کند؛ صفحه‌ی نظر، جایگاهِ موضع‌گیری است. خلطِ این دو — مثلاً نقلِ editorial به‌عنوان «خبر» — پایه‌ی بسیاری از سوءتفاهم‌های رسانه‌ای است.", examples: [{ text: "The news piece quotes both sides; the editorial takes a side.", fa: "متنِ خبری هر دو طرف را نقل می‌کند؛ سرمقاله یک طرف را برمی‌گزیند." }, { text: "Op-eds are signed; editorials speak for the paper.", fa: "مقاله‌های نظر امضا دارند؛ سرمقاله‌ها به‌جای روزنامه حرف می‌زنند." }], notesFa: ["در آزمون‌های خواندنِ C1، سؤالِ «بایاس کجاست؟» معمولاً از این تفکیک می‌آید."] },
      { kind: "culture", titleFa: "صفحه‌ی نظر در روزنامه‌های انگلیسی‌زبان", bodyFa: "در روزنامه‌های بریتانیایی و آمریکایی، صفحه‌ی نظر نهادِ جدی‌ای است: روزنامه‌ها برای op-ed خود نویسنده‌ی مهمان دعوت می‌کنند — سیاست‌مداران، پژوهشگران، فعالان — و هر متن با یک disclaimer کوتاه می‌آید که نظرِ نویسنده است نه روزنامه. سنتِ The New York Times و The Guardian چنین است که برای هر موضوعِ مهم، دو نظرِ متقابل (pro و con) منتشر شود. در سخنرانیِ تحلیلی، اشاره به «a recent op-ed in...» نشانه‌ی سواد رسانه‌ای است؛ اما نقلِ editorial به‌عنوان «نظرِ مردم» خطای شناختی شمرده می‌شود." },
      { kind: "tip", textFa: "تمرین: سرِ هر خبری که می‌خوانید بنویسید news یا opinion. بعد از دو هفته، تفکیک برایتان خودکار می‌شود." },
      {
        kind: "exercise", exercise: {
          kind: "multiple_choice", id: "en-c1-e046", skill: "reading",
          promptFa: "بر اساسِ تعریف‌ها، گزینه‌ی درست را انتخاب کنید.",
          question: "An ___ reflects the official view of the paper's editors.",
          options: ["editorial", "op-ed", "column", "interview"],
          answerIndex: 0,
          explanationFa: "editorial صدای رسمیِ هیئت تحریریه است؛ op-ed و column نظرِ نویسنده‌ی فرد.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "fill_blank", id: "en-c1-e047", skill: "vocabulary",
          promptFa: "اسمِ نویسنده‌ی ستونِ ثابت را بنویسید.",
          sentence: "The paper invited a guest ___ to write this week's op-ed.",
          accepted: ["columnist", "op-ed writer"],
          hintFa: "نویسنده‌ی ستون",
          explanationFa: "columnist = ستون‌نویس؛ در بافتِ op-ed، نویسنده‌ی مهمان هم column name می‌گیرد.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "matching", id: "en-c1-e048", skill: "vocabulary",
          promptFa: "هر واژه‌ی رسانه‌ای را به معنی فارسی‌اش وصل کنید.",
          pairs: [{ a: "editorial", b: "سرمقاله؛ موضعِ رسمی روزنامه" }, { a: "op-ed", b: "مقاله‌ی نظرِ نویسنده" }, { a: "columnist", b: "ستون‌نویس" }],
          explanationFa: "سه واژه‌ی پایه‌ی صفحه‌ی نظر؛ editorial نهادی است، op-ed و columnist فردی.",
        },
      },
    ],
  },
  {
    id: "en-c1-m5-l1", level: "C1", module: "en-c1-m5",
    title: { fa: "framing و سوگیری: چه کلماتی انتخاب شده‌اند؟", en: "Framing and bias: which words were chosen?" },
    objectivesFa: ["framing را در تیتر و روایت تشخیص دهید", "تفاوت outletهای مختلف در پوششِ یک رویداد را تحلیل کنید", "تیترهای sensationalist را از گزارشِ منصفانه جدا کنید"],
    estMinutes: 16,
    vocabIds: ["en-c1-w049", "en-c1-w050", "en-c1-w051"],
    elements: [
      { kind: "explain", titleFa: "framing: قابِ روایت", bodyFa: "هر خبر در قابی روایت می‌شود: crackdown یا reform؟ protest یا riot؟ This choice is framing. خواننده‌ی C1 می‌پرسد: چه کلماتی انتخاب شده‌اند، چه کلماتی حذف شده‌اند، و چه کسی به‌عنوان منبع نقل شده؟ همین سه پرسش، bias را آشکار می‌کند.", examples: [{ text: "Calling it a 'crackdown' rather than a 'reform' is a matter of framing.", fa: "اینکه آن را «ضربه‌زنی» بنامید نه «اصلاح»، چارچوب‌بندی است." }, { text: "The story was picked up by forty outlets, each with its own framing.", fa: "چهل رسانه این خبر را برداشتند، هر یک با قابِ خود." }, { text: "Compare the headline to the body text: the framing often lives in the headline.", fa: "تیتر را با متنِ اصلی مقایسه کنید؛ چارچوب اغلب در تیتر است." }], notesFa: ["قاب، واقعیت را نمی‌سازد ولی آن را جهت می‌دهد.", "در انشای تحلیلی بنویسید: The article frames the protests as a security issue."] },
      { kind: "explain", titleFa: "outletها و تیترهای داغ", bodyFa: "هر outlet (رسانه) سلیقه‌ی تیتر خود را دارد؛ تیترِ sensationalist با صفت‌های داغ‌کننده (shocking, explosive, slammed) و اعدادِ گردِ بزرگ کار می‌کند. مقایسه‌ی پوششِ یک رویداد در دو سه outlet، بهترین تمرینِ سواد رسانه‌ای است.", examples: [{ text: "Sensationalist headlines often outperform accurate ones online.", fa: "تیترهای احساساتی‌گرا در فضای مجازی اغلب بهتر از تیترهای دقیق عمل می‌کنند." }, { text: "Mainstream outlets have reported the same event very differently.", fa: "رسانه‌های اصلی همین رویداد را بسیار متفاوت گزارش کرده‌اند." }, { text: "A neutral outlet quotes data; a sensationalist one quotes emotions.", fa: "رسانه‌ی خنثی داده نقل می‌کند؛ رسانه‌ی داغ‌کننده احساس را." }], notesFa: ["فعل‌های تیتریِ داغ: slammed, blasted, rocked — نشانه‌های sensationalism.", "برای مقایسه، فقط تیتر نخوانید؛ جمله‌ی اولِ متنِ خبر را هم ببینید."] },
      { kind: "tip", textFa: "برای هر رویدادِ مهم، دو outlet با گرایش‌های متفاوت را کنار هم بگذارید و سه تفاوتِ واژگانی یادداشت کنید؛ این تمرینِ واقعیِ framing است." },
      {
        kind: "exercise", exercise: {
          kind: "multiple_choice", id: "en-c1-e049", skill: "reading",
          promptFa: "در جمله‌ی زیر، کدام اصطلاح رسانه‌ای در کار است؟",
          question: "By calling it a 'crackdown' rather than a 'reform', the writer chose a particular ___.",
          options: ["framing", "proofread", "outlet", "citation"],
          answerIndex: 0,
          explanationFa: "انتخابِ واژه برای جهت‌دادن به روایت = framing؛ proofread و citation به ویرایش و ارجاع مربوط‌اند.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "fill_blank", id: "en-c1-e050", skill: "vocabulary",
          promptFa: "اسمِ رسانه را بنویسید (جمع).",
          sentence: "Mainstream ___ have reported the same story in very different ways.",
          accepted: ["outlets", "media outlets"],
          hintFa: "بنگاه‌های خبری",
          explanationFa: "outlet در معنی «رسانه» جمع دارد: outlets؛ شکلِ رایج‌تر: media outlets.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "multiple_choice", id: "en-c1-e051", skill: "reading",
          promptFa: "صفتِ مناسب برای تیترِ داغ‌کننده را انتخاب کنید.",
          question: "The ___ headline exaggerated a minor dispute into a national scandal.",
          options: ["sensationalist", "neutral", "measured", "understated"],
          answerIndex: 0,
          explanationFa: "sensationalist یعنی داغ‌کننده و اغراق‌گر؛ neutral و measured برعکسِ معنیِ exaggerated هستند.",
        },
      },
    ],
  },
  {
    id: "en-c1-m5-l2", level: "C1", module: "en-c1-m5",
    title: { fa: "stance و rhetoric: تحلیلِ موضع متن", en: "Stance and rhetoric: analysing a text's position" },
    objectivesFa: ["موضعِ نویسنده را با stance بنویسید و مستند کنید", "بلاغتِ احساسی را از شواهد جدا کنید", "disinformation را از اشتباهِ خبری تشخیص دهید"],
    estMinutes: 17,
    vocabIds: ["en-c1-w052", "en-c1-w053", "en-c1-w054"],
    elements: [
      { kind: "explain", titleFa: "stance را نام‌گذاری کنید", bodyFa: "هر متنِ نظر، stance دارد: takes a firm stance against... / adopts a cautious stance on.... در تحلیلِ C1، موضع را با قیدِ فعلِ گزارشی هم نشان دهید: The column strongly argues that... یا hedges: The editorial stops short of endorsing....", examples: [{ text: "The paper takes a firm stance on press freedom.", fa: "روزنامه در برابر آزادیِ مطبوعات موضعی قاطع دارد." }, { text: "The column takes a clear stance against the new internet law.", fa: "ستون، موضعی روشن در برابر قانونِ جدیدِ اینترنت دارد." }, { text: "The editorial hedges, praising the aims but doubting the means.", fa: "سرمقاله احتیاط می‌کند: اهداف را می‌ستاید و ابزارها را زیرِ سؤال می‌برد." }], notesFa: ["take/adopt a stance on/against/in favour of...", "در انشای تحلیلی، stance را با نقل‌قول مستند کنید."] },
      { kind: "explain", titleFa: "rhetoric و مرزِ disinformation", bodyFa: "rhetoric دو چهره دارد: هنرِ اقناعِ مشروع، و حرف‌های بی‌مصداق — His speech was full of rhetoric rather than facts. disinformation اما غلطِ عامدانه است؛ با misinformation (بی‌قصد) فرق دارد. تحلیل‌گرِ حرفه‌ای، بلاغت را توصیف می‌کند ولی disinformation را مستند و گزارش می‌کند.", examples: [{ text: "Voters are tired of rhetoric and want concrete plans.", fa: "رأی‌دهندگان از شعار خسته‌اند و برنامه‌ی مشخص می‌خواهند." }, { text: "His speech was full of rhetoric — emotional appeals rather than facts.", fa: "سخنرانی‌اش پر از بلاغت بود — اپل‌های احساسی به‌جای واقعیت." }, { text: "Bots spread disinformation during the election.", fa: "ربات‌ها در دوره‌ی انتخابات اطلاعاتِ غلطِ عامدانه پخش می‌کردند." }], notesFa: ["disinformation عامدانه؛ misinformation ناخواسته؛ distinct intent.", "در نوشتار تحلیلی، فعل‌های توصیفِ بلاغت: appeals to, invokes, weaponises."] },
      { kind: "dialogue", titleFa: "پوششِ متفاوتِ یک رویداد", situationFa: "دو روزنامه‌نگار تازه‌کار پوششِ رسانه‌های مختلف از یک تجمع را بررسی می‌کنند.", lines: [{ speaker: "Neda", text: "Same protest, three outlets, three realities.", fa: "یک تجمع، سه رسانه، سه واقعیت." }, { speaker: "Ramin", text: "The tabloid led with 'RIOT' — pure sensationalist framing.", fa: "تبلید با «شورش» زد — چارچوب‌بندیِ کاملاً احساساتی." }, { speaker: "Neda", text: "The broadsheet hedged: 'clashes near the square'.", fa: "روزنامه‌ی باکیفیت احتیاط کرد: «درگیری‌های نزدیک میدان»." }, { speaker: "Ramin", text: "And the op-ed beside it took a clear stance: 'order first'.", fa: "و op-edِ کنارش موضعِ روشن گرفت: «اول نظم»." }, { speaker: "Neda", text: "My uncle shared a post claiming gatherings were banned — turned out to be disinformation.", fa: "دایی‌ام پستی را بازنشر کرد که تجمع‌ها ممنوع شده بودند — معلوم شد اطلاعاتِ غلطِ عامدانه است." }, { speaker: "Ramin", text: "Which is why we check the source before we share.", fa: "برای همین است که قبل از بازنشر، منبع را بررسی می‌کنیم." }] },
      { kind: "tip", textFa: "در نوشتارِ تحلیلِ رسانه، سه جمله‌ی الگو: The outlet frames X as Y. Its stance is clearly Z, evidenced by... Yet the piece stops short of claiming... — همین سه جمله، ستونِ تحلیلِ شماست." },
      {
        kind: "exercise", exercise: {
          kind: "fill_blank", id: "en-c1-e052", skill: "vocabulary",
          promptFa: "اسمِ موضع‌گیری را بنویسید.",
          sentence: "The column takes a clear ___ against the new internet law.",
          accepted: ["stance", "position"],
          hintFa: "موضع",
          explanationFa: "take a stance on/against... = موضع گرفتن؛ position هم در این بافت درست است.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "multiple_choice", id: "en-c1-e053", skill: "reading",
          promptFa: "گزینه‌ی مناسب برای حرف‌های احساسیِ بی‌مصداق را انتخاب کنید.",
          question: "His speech was full of ___ — emotional appeals rather than facts.",
          options: ["rhetoric", "evidence", "data", "citations"],
          answerIndex: 0,
          explanationFa: "rhetoric در معنیِ منفی یعنی حرف‌های پرشورِ بی‌مصداق؛ evidence/data/citations برعکسِ «به‌جای واقعیت».",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "word_order", id: "en-c1-e054", skill: "grammar",
          promptFa: "کلمه‌ها را به ترتیب درست چینید.",
          taskFa: "یعنی: «شبکه‌های اجتماعی اطلاعاتِ غلطِ عامدانه را سریع‌تر از اصلاحیه‌ها پخش می‌کنند.»",
          words: ["Social", "faster", "disinformation", "spreads", "media", "than", "corrections", "."],
          answer: "Social media spreads disinformation faster than corrections.",
          explanationFa: "مقایسه با faster than؛ فاعلِ جمعِ Social media فعلِ spreads می‌گیرد (به‌عنوان یک واحد).",
        },
      },
    ],
  },
  // ---- m6: Professional English: negotiation and contracts ----
  {
    id: "en-c1-m6-l0", level: "C1", module: "en-c1-m6",
    title: { fa: "زبانِ مذاکره: counteroffer و leverage", en: "The language of negotiation: counteroffer and leverage" },
    objectivesFa: ["با counteroffer پیشنهادِ متقابل بسازید و منصفانه رد کنید", "power position خود را با leverage توصیف کنید", "پیشنهادِ شرطیِ مؤدبانه (if you confirm..., we would...) در مذاکره بنویسید"],
    estMinutes: 17,
    vocabIds: ["en-c1-w055", "en-c1-w056", "en-c1-w057"],
    elements: [
      { kind: "explain", titleFa: "مذاکره: بازیِ پیشنهادها", bodyFa: "در مذاکره، سه فعل/اسمِ کلیدی: negotiate (مذاکره کردن) — negotiate the terms with the client؛ counteroffer (پیشنهادِ متقابل) — Their counteroffer raised the fee by ten percent؛ leverage (اهرم) — Our exclusive data give us leverage in these talks. زبانِ مذاکره مؤدبانه‌ی غیرمستقیم است ولی هدف‌دار.", examples: [{ text: "We negotiated a shorter delivery window.", fa: "برای بازه‌ی تحویلِ کوتاه‌تر مذاکره کردیم." }, { text: "They offered forty thousand; our counteroffer was forty-five.", fa: "چهل هزار پیشنهاد دادند؛ پیشنهادِ متقابلِ ما چهل‌وپنج بود." }, { text: "Their long-term contract gives them strong leverage.", fa: "قراردادِ بلندمدت‌شان اهرمِ قدرتمندی به آن‌ها می‌دهد." }], notesFa: ["ردِ نرم: That's below our floor; here's what we could do — پیشنهادِ متقابل با آن بیاید.", "هرگز بگویید impossible؛ بگویید We'd need to see X for that."] },
      { kind: "explain", titleFa: "پیشنهادِ شرطیِ حرفه‌ای", bodyFa: "جذاب‌ترین ابزارِ مذاکره، شرطیِ دوم است: If you confirmed the second phase today, we would include the training at no extra cost. فعلِ شرط را گذشته می‌کنید و نتیجه را would — چون تعهد را نرم‌تر و مؤدبانه‌تر می‌کند. قالب‌های دیگر: We would be willing to... provided that... / in return for...", examples: [{ text: "If you confirmed the second phase today, we would include the training at no extra cost.", fa: "اگر امروز فازِ دوم را تأیید کنید، آموزش را بدون هزینه‌ی اضافه می‌گنجانیم." }, { text: "We would be willing to extend the deadline, provided that the scope stays unchanged.", fa: "حاضریم ضرب‌الاجل را تمدید کنیم، به‌شرط آنکه دامنه‌ی کار ثابت بماند." }, { text: "In return for exclusivity, we could sharpen the price.", fa: "در ازای انحصار، می‌توانیم قیمت را بهتر کنیم." }], notesFa: ["would در نتیجه، تعهدِ نرم است؛ will تعهدِ سخت — در ایمیلِ مذاکره would مؤدبانه‌تر است.", "پس از counteroffer، همیشه یک توضیحِ منطقی بیاورید."] },
      { kind: "tip", textFa: "در ایمیلِ مذاکره، هر رد را با یک counteroffer جفت کنید؛ ردِ خالی، جلسه‌ی بعدی را نمی‌سازد." },
      {
        kind: "exercise", exercise: {
          kind: "fill_blank", id: "en-c1-e055", skill: "vocabulary",
          promptFa: "اسمِ پاسخِ پیشنهاد را بنویسید.",
          sentence: "They offered forty thousand dollars; our ___ was forty-five.",
          accepted: ["counteroffer", "counter-offer", "counter offer"],
          hintFa: "پیشنهادِ متقابل",
          explanationFa: "پاسخِ رسمی به یک پیشنهاد در مذاکره، counteroffer است؛ هر سه شکلِ نوشتاری پذیرفته‌اند.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "multiple_choice", id: "en-c1-e056", skill: "vocabulary",
          promptFa: "اسمِ موقعیتِ قدرت در مذاکره را انتخاب کنید.",
          question: "Their exclusive supply contract gives them strong ___ in the negotiations.",
          options: ["leverage", "liability", "revenue", "overhead"],
          answerIndex: 0,
          explanationFa: "leverage یعنی اهرم و موقعیتِ قدرت؛ liability مسئولیتِ حقوقی است و revenue/overhead اصطلاح حسابداری.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "dialogue_complete", id: "en-c1-e057", skill: "grammar",
          promptFa: "گفت‌وگوی مذاکره را کامل کنید (شرطیِ مؤدبانه).",
          dialogue: [{ speaker: "Client", text: "Thanks for the proposal — our budget caps this phase at twelve thousand dollars." }, { speaker: "You", text: "Understood. If you confirmed the second phase today, we ___ include the training sessions at no extra cost." }, { speaker: "Client", text: "That could work. Send the revised terms today and we'll review the clauses." }],
          blankIndex: 1,
          options: ["would", "will", "do", "did"],
          answerIndex: 0,
          explanationFa: "شرطیِ دوم: if + گذشته‌ی ساده (confirmed)، نتیجه would + فعلِ ساده — تعهدِ نرم و مؤدبانه در مذاکره.",
        },
      },
    ],
  },
  {
    id: "en-c1-m6-l1", level: "C1", module: "en-c1-m6",
    title: { fa: "زبانِ قرارداد: clause, binding, liability", en: "Contract language: clause, binding, liability" },
    objectivesFa: ["بندِ قرارداد را با clause و شماره‌اش ارجاع دهید", "الزام‌آوریِ توافق را با legally binding توصیف کنید", "محدودیتِ مسئولیت را با liability برای بخوانید و بفهمید"],
    estMinutes: 16,
    vocabIds: ["en-c1-w058", "en-c1-w059", "en-c1-w060"],
    elements: [
      { kind: "explain", titleFa: "قرارداد را بند به بند بخوانید", bodyFa: "قرارداد مجموعه‌ای از clause هاست: Clause 12 limits our liability to the contract value. ارجاع‌دهی با شماره‌ی بند استاندارد است: under Clause 7 / as stipulated in Clause 12. متنِ قرارداد رسمی و تراکمی است — همان nominalisation که در ماژولِ ۲ آموختید، اینجا حاکم است.", examples: [{ text: "Clause 12 limits our liability to the contract value.", fa: "بندِ ۱۲ مسئولیتِ ما را به ارزشِ قرارداد محدود می‌کند." }, { text: "Under this clause, the seller must deliver within thirty days.", fa: "طبق این بند، فروشنده باید ظرفِ سی روز تحویل دهد." }, { text: "The confidentiality clause survives termination of the agreement.", fa: "بندِ محرمانگی پس از خاتمه‌ی توافق هم معتبر می‌ماند." }], notesFa: ["clause تلفظش «کلوز» است؛ با pause اشتباه نشود.", "بندهای رایج: termination, penalty, confidentiality, force majeure."] },
      { kind: "explain", titleFa: "الزام‌آوری و مسئولیت", bodyFa: "دو پرسشِ قرارداد: آیا الزام‌آور است؟ legally binding — امضای روی کاغذ توافق را binding می‌کند، توافقِ ایمیلی معمولاً نه. و مسئولیتِ هر طرف چیست؟ liability — The clause limits the seller's liability for delays. صفتِ مرتبط: liable for.", examples: [{ text: "Once signed, the agreement is legally binding for two years.", fa: "به‌محضِ امضا، این توافق دو سال از نظر حقوقی الزام‌آور است." }, { text: "The emailed agreement is not legally binding.", fa: "توافقِ ایمیلی از نظرِ حقوقی الزام‌آور نیست." }, { text: "The clause limits the seller's liability for delays.", fa: "این بند، مسئولیتِ فروشنده در برابر تأخیرها را محدود می‌کند." }], notesFa: ["non-binding = بی‌الزام، برای توافق‌های اولیه (heads of terms).", "liability برای... می‌آید: liability for damages."] },
      { kind: "tip", textFa: "قبل از امضای هر توافقِ انگلیسی، سه بند را با ذره‌بین بخوانید: termination، liability و penalty. بقیه را می‌توانید بعداً amend کنید؛ این سه سخت‌اند." },
      {
        kind: "exercise", exercise: {
          kind: "fill_blank", id: "en-c1-e058", skill: "vocabulary",
          promptFa: "صفتِ الزام‌آوری را بنویسید.",
          sentence: "Once signed, the agreement is legally ___ for two years.",
          accepted: ["binding"],
          hintFa: "الزام‌آور",
          explanationFa: "legally binding یعنی از نظر حقوقی لازم‌الاجرا؛ امضا توافق را binding می‌کند.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "multiple_choice", id: "en-c1-e059", skill: "vocabulary",
          promptFa: "اسمِ بخشِ قرارداد را انتخاب کنید.",
          question: "Under this ___, the seller must deliver within thirty days.",
          options: ["clause", "layout", "draft", "bid"],
          answerIndex: 0,
          explanationFa: "بخشِ شماره‌دارِ قرارداد clause است؛ draft پیش‌نویس، bid پیشنهادِ قیمت و layout چیدمان.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "matching", id: "en-c1-e060", skill: "vocabulary",
          promptFa: "هر واژه‌ی قراردادی را به معنی فارسی‌اش وصل کنید.",
          pairs: [{ a: "clause", b: "بندِ قرارداد" }, { a: "binding", b: "الزام‌آور؛ لازم‌الاجرا" }, { a: "liability", b: "مسئولیت حقوقی" }],
          explanationFa: "سه ستونِ خواندنِ قرارداد: بندبندی، الزام‌آوری و مسئولیت.",
        },
      },
    ],
  },
  {
    id: "en-c1-m6-l2", level: "C1", module: "en-c1-m6",
    title: { fa: "اصلاحِ قرارداد و لحنِ دیپلماتیکِ جلسه", en: "Amending contracts and diplomatic meeting tone" },
    objectivesFa: ["بند را با amend اصلاح کنید و contingency بگنجانید", "تعهدِ قراردادی را با stipulate + وجهی بخوانید", "در جلسه، مخالفت را بدونِ تعارض بیان کنید"],
    estMinutes: 16,
    vocabIds: ["en-c1-w061", "en-c1-w062", "en-c1-w063"],
    elements: [
      { kind: "explain", titleFa: "سه فعلِ تنظیمِ قرارداد", bodyFa: "contingency یعنی بندِ «اگر فلان شد»: The contract includes a contingency for supply failures. stipulate یعنی تصریح‌کردن: The contract stipulates that invoices be paid within 30 days — بعدش وجهیِ مفروض (be paid) می‌آید، نشانه‌ی انگلیسیِ حقوقی. amend یعنی اصلاح: Both parties agreed to amend clause 4.", examples: [{ text: "The contract includes a contingency for supply failures.", fa: "قرارداد برای ناکامیِ تأمین، بندِ احتمالی دارد." }, { text: "The contract stipulates that all disputes go to arbitration.", fa: "قرارداد تصریح کرده که همه‌ی اختلاف‌ها به داوری می‌رود." }, { text: "Both parties agreed to amend clause 4 to extend the deadline.", fa: "هر دو طرف توافق کردند بندِ ۴ برای تمدیدِ ضرب‌الاجل اصلاح شود." }], notesFa: ["amend برای متنِ رسمی؛ revise عمومی‌تر است.", "بعد از stipulate that، فعل در شکلِ وجهی می‌آید: that invoices be paid."] },
      { kind: "explain", titleFa: "مخالفتِ دیپلماتیک در جلسه", bodyFa: "در جلسات انگلیسی‌زبان، مخالفت با نرم‌کننده می‌آید: I see the point, but... / One concern we'd raise is... / We might need to revisit clause 4. سپس راه‌حل: Could we amend it to...? این لحن، همان تسلطِ register در ماژولِ اول است، حالا در موقعیتِ تعارض.", examples: [{ text: "I see the point, but we'd need to revisit the liability clause.", fa: "نکته را می‌فهمم، ولی باید بندِ مسئولیت را دوباره ببینیم." }, { text: "Could we amend clause 4 to reflect the new timeline?", fa: "می‌توان بندِ ۴ را با جدولِ زمانیِ جدید اصلاح کرد؟" }, { text: "One concern we'd raise is the missing contingency for customs.", fa: "یک نگرانی‌مان نبودِ بندِ احتمالی برای گمرک است." }], notesFa: ["we'd instead of we will — نرم‌تر.", "در ایمیلِ پس از جلسه، تصمیم‌ها را با agreed و stipulated خلاصه کنید."] },
      { kind: "tip", textFa: "قاعده‌ی جلسه: هر نقد را با یک پرسشِ اصلاحی تمام کنید؛ Could we...? / Would it be possible to...? — مخالفتِ سازنده، نیمی از مذاکره است." },
      {
        kind: "exercise", exercise: {
          kind: "fill_blank", id: "en-c1-e061", skill: "vocabulary",
          promptFa: "اسمِ بندِ بدلی را بنویسید.",
          sentence: "The contract includes a ___ clause in case the supplier fails to deliver.",
          accepted: ["contingency"],
          hintFa: "برای اتفاقِ پیش‌بینی‌نشده",
          explanationFa: "a contingency clause برای «اگر فلان شد»؛ از contingency به‌معنی احتمالِ بدل.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "multiple_choice", id: "en-c1-e062", skill: "vocabulary",
          promptFa: "فعلِ تصریح‌کردن در قرارداد را انتخاب کنید.",
          question: "The contract ___ that all disputes go to arbitration.",
          options: ["stipulates", "amends", "concedes", "refutes"],
          answerIndex: 0,
          explanationFa: "stipulate یعنی در قرارداد تصریح کردن؛ amend اصلاح، concede پذیرش و refute باطل‌سازی.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "fill_blank", id: "en-c1-e063", skill: "vocabulary",
          promptFa: "فعلِ اصلاحِ بند را بنویسید.",
          sentence: "Both parties agreed to ___ clause 4 to extend the deadline.",
          accepted: ["amend", "revise"],
          hintFa: "تغییرِ رسمیِ متن",
          explanationFa: "amend فعلِ رسمیِ تغییرِ بند/متن است؛ revise هم در این بافت پذیرفته است.",
        },
      },
    ],
  },
  // ---- m7: Advanced collocations and idioms ----
  {
    id: "en-c1-m7-l0", level: "C1", module: "en-c1-m7",
    title: { fa: "collocation‌های باارزش: precedence, bear in mind, come to terms with", en: "High-value collocations" },
    objectivesFa: ["قالبِ ثابتِ take precedence over را به‌کار ببرید", "با bear in mind هشدارِ مؤدبانه بدهید", "تفاوت collocation با معنای واژه‌ایِ جدا را درک کنید"],
    estMinutes: 16,
    vocabIds: ["en-c1-w064", "en-c1-w065", "en-c1-w066"],
    elements: [
      { kind: "explain", titleFa: "collocation یعنی تلفظِ معنی با هم", bodyFa: "collocation، هم‌نشینیِ طبیعیِ واژه‌هاست: take precedence (نه make precedence)، bear in mind (نه carry in mind)، come to terms with (نه reach to terms with). کاربرِ C1 با collocation می‌درخشد چون بومی‌ها با همین بسته‌ها فکر می‌کنند، نه با واژه‌های تکی.", examples: [{ text: "Safety takes precedence over speed on this site.", fa: "در این سایت، ایمنی بر سرعت اولویت دارد." }, { text: "Bear in mind that the offer expires on Friday.", fa: "به خاطر داشته باشید پیشنهاد جمعه منقضی می‌شود." }, { text: "It took her a year to come to terms with the loss.", fa: "یک سال طول کشید تا با آن از دست‌دادن کنار بیاید." }], notesFa: ["فعلِ هر collocation را حفظ کنید؛ تعویضِ فعل، اصطلاح را می‌شکند.", "come to terms with برای پذیرشِ عاطفیِ دشوار است."] },
      { kind: "explain", titleFa: "کجا به‌کار بروند؟", bodyFa: "take precedence over در قوانین و رهنمودها: Safety takes precedence over speed. bear in mind در هشدار و یادآوریِ مؤدبانه — در ایمیل‌ها با Please بیاید: Please bear in mind that.... come to terms with برای بحران‌ها و تغییرها: The industry has come to terms with streaming.", examples: [{ text: "Please bear in mind that results may vary.", fa: "لطفاً در نظر داشته باشید که نتایج متفاوت می‌شود." }, { text: "The treaty takes precedence over national law in this matter.", fa: "در این موضوع، پیمان بر قانونِ ملی مقدم است." }, { text: "The industry has come to terms with streaming.", fa: "صنعت با جریانِ استریم کنار آمده است." }], notesFa: [" precedence تلفظش /ˈpresɪdəns/ است؛ با president اشتباه نشود.", "bear در اینجا یعنی «حمل کردن» نه حیوانِ خرس — فعلِ بی‌قاعده: bear/bore/borne."] },
      { kind: "tip", textFa: "collocation را در جمله‌ی شخصی حفظ کنید، نه در لیست: برای هر کدام یک جمله از زندگیِ خودتان بنویسید؛ ذهن، جمله را بهتر از کلمه نگه می‌دارد." },
      {
        kind: "exercise", exercise: {
          kind: "fill_blank", id: "en-c1-e064", skill: "vocabulary",
          promptFa: "فعلِ collocation را بنویسید.",
          sentence: "Safety must ___ precedence over speed on this site.",
          accepted: ["take"],
          hintFa: "اولویت داشتن",
          explanationFa: "قالبِ ثابت take precedence over است؛ فعلِ دیگر (make/do/give) این collocation را می‌شکند.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "matching", id: "en-c1-e065", skill: "vocabulary",
          promptFa: "هر collocation را به معنی فارسی‌اش وصل کنید.",
          pairs: [{ a: "bear in mind", b: "به خاطر داشتن" }, { a: "take precedence", b: "اولویت داشتن" }, { a: "come to terms with", b: "کنار آمدن با" }],
          explanationFa: "هر سه ترکیبِ ثابت‌اند؛ فعلشان با معنی‌شان قفل شده: bear in mind، take precedence، come to terms with.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "word_order", id: "en-c1-e066", skill: "grammar",
          promptFa: "کلمه‌ها را به ترتیب درست چینید.",
          taskFa: "یعنی: «به خاطر داشته باشید این پیشنهاد جمعه منقضی می‌شود.»",
          words: ["that", "Bear", "the", "in", "mind", "offer", "expires", "on", "Friday", "."],
          answer: "Bear in mind that the offer expires on Friday.",
          explanationFa: "قالبِ هشدارِ مؤدبانه: Bear in mind that + جمله؛ imperative است، پس فعل در آغاز می‌آید.",
        },
      },
    ],
  },
  {
    id: "en-c1-m7-l1", level: "C1", module: "en-c1-m7",
    title: { fa: "collocation‌های استدلالی: give rise to و هم‌گروهان‌ها", en: "Argument collocations: give rise to and friends" },
    objectivesFa: ["با give rise to پیامد را رسمی بیان کنید", "با call into question اعتبارِ ادعا را به چالش بکشید", "با run counter to ناسازگاریِ اصول را بنویسید"],
    estMinutes: 15,
    vocabIds: ["en-c1-w067", "en-c1-w068", "en-c1-w069"],
    elements: [
      { kind: "explain", titleFa: "سه collocationِ استدلال", bodyFa: "این سه، ستونِ فقراتِ نوشتارِ تحلیلی‌اند: The delay gave rise to serious doubts (پیامد ساخت)؛ New evidence has called the verdict into question (اعتبار را به چالش کشید)؛ The decision runs counter to the company's stated values (با اصول در تقابل بود). هر سه در مقاله، گزارش و خطابه‌ی رسمی پرمصرف‌اند.", examples: [{ text: "The delay gave rise to serious doubts about the supplier.", fa: "تأخیر، تردیدهای جدی درباره‌ی تأمین‌کننده پدید آورد." }, { text: "New evidence has called the verdict into question.", fa: "شواهد تازه، حکم را مورد تردید قرار داده است." }, { text: "The decision runs counter to the company's stated values.", fa: "این تصمیم با ارزش‌های اعلام‌شده‌ی شرکت در تقابل است." }], notesFa: ["give rise to + اسم؛ هرگز give rise to + فعل نه.", "run counter to چیزی است که اصولی است، نه رویدادِ روزمره."] },
      { kind: "explain", titleFa: "جایگزین‌های رسمیِ واژه‌های ساده", bodyFa: "در نثرِ رسمی، cause → give rise to، doubt → call into question، contradict → run counter to. این تعویض‌ها لحن را یک‌پله بالا می‌برند؛ اما در یک پاراگراف، یک بارِ هر کدام کافی است.", examples: [{ text: "The outage gave rise to complaints from dozens of users.", fa: "قطعیِ خدمات، شکایتِ ده‌ها کاربر را پدید آورد." }, { text: "The audit has called the fund's accounting into question.", fa: "رسیدگیِ مالی، حساب‌داریِ صندوق را مورد تردید قرار داده است." }, { text: "These findings run counter to everything the textbook claims.", fa: "این یافته‌ها با همه‌ی ادعاهای کتابِ درسی در تقابل‌اند." }], notesFa: ["call into question را جداشدنی می‌بینید: called the verdict into question.", "run counter to همیشه با فعلِ run است: ran counter to, runs counter to."] },
      { kind: "tip", textFa: "در نقدِ مقاله، این سه را کنار هم به‌کار ببرید: the study's small sample gave rise to doubts and runs counter to established findings." },
      {
        kind: "exercise", exercise: {
          kind: "fill_blank", id: "en-c1-e067", skill: "grammar",
          promptFa: "فعلِ collocation را در گذشته بنویسید.",
          sentence: "The delay ___ rise to serious concerns about reliability.",
          accepted: ["gave", "has given"],
          hintFa: "past ساده یا حالِ کامل",
          explanationFa: "give rise to در گذشته: gave rise to؛ با حالِ کامل: has given rise to.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "multiple_choice", id: "en-c1-e068", skill: "vocabulary",
          promptFa: "فعلِ درستِ collocation را انتخاب کنید.",
          question: "New evidence has ___ the original verdict into question.",
          options: ["called", "thrown", "asked", "said"],
          answerIndex: 0,
          explanationFa: "قالبِ ثابت call something into question است؛ با asked و said ساخته نمی‌شود.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "fill_blank", id: "en-c1-e069", skill: "vocabulary",
          promptFa: "کلمه‌ی گم‌شده‌ی collocation را بنویسید.",
          sentence: "These findings run ___ to everything the textbook claims.",
          accepted: ["counter"],
          hintFa: "در تقابل با",
          explanationFa: "قالبِ ثابت run counter to است؛ فقط counter در جای خالی می‌نشیند.",
        },
      },
    ],
  },
  {
    id: "en-c1-m7-l2", level: "C1", module: "en-c1-m7",
    title: { fa: "اصطلاح‌ها در بافت: بین سطرها تا نوکِ کوه یخ", en: "Idioms in context" },
    objectivesFa: ["معنیِ ضمنی را با read between the lines بیان کنید", "بزرگیِ پنهانِ مسئله را با the tip of the iceberg بگویید", "جمع‌بندیِ گفتاری را با in a nutshell ببندید"],
    estMinutes: 15,
    vocabIds: ["en-c1-w070", "en-c1-w071", "en-c1-w072"],
    elements: [
      { kind: "explain", titleFa: "سه اصطلاحِ پرمصرفِ C1", bodyFa: "read between the lines: منظورِ ناگفته را بفهم — She didn't refuse outright, but read between the lines and you'll see she's unhappy. the tip of the iceberg: بخشِ دیده‌شده از مسئله‌ای بزرگ‌تر — The reported cases are just the tip of the iceberg. in a nutshell: خلاصه — In a nutshell, we need more time and less pressure.", examples: [{ text: "Read between the lines of the memo: management is planning layoffs.", fa: "بین سطرهای یادداشت بخوانید: مدیریت برنامه‌ی تعدیل دارد." }, { text: "The reported cases are just the tip of the iceberg.", fa: "مواردِ گزارش‌شده فقط نوکِ کوه یخ است." }, { text: "In a nutshell, we need more time and less pressure.", fa: "در یک کلام: وقتِ بیشتر و فشارِ کمتر می‌خواهیم." }], notesFa: ["idiom را به فارسی ترجمه‌ی کلمه‌به‌کلمه نکنید؛ معنیِ واحد دارد.", "در نوشتارِ خیلی رسمی (قرارداد، مقاله) اصطلاح کم بیاورید؛ در گفتار و ایمیلِ دوستانه آزاد."] },
      { kind: "explain", titleFa: "چرا بافت حاکم است؟", bodyFa: "معنیِ اصطلاح از بافت می‌آید: blessing in disguise یعنی «چیزی که بد به‌نظر می‌رسید ولی به‌ختم شد» — Losing that contract was a blessing in disguise; it pushed us to build a better product. اگر بافت را بشناسید، اصطلاحِ تازه را هم می‌توانید از شباهت‌ها حدس بزنید.", examples: [{ text: "Losing that contract was a blessing in disguise — it pushed us to build a better product.", fa: "از دست‌دادنِ آن قرارداد نعمتی پنهان بود؛ ما را به ساختنِ محصولی بهتر واداشت." }, { text: "She didn't refuse outright, but read between the lines and you'll see she is unhappy.", fa: "رونوشت رد نکرد، ولی بین سطرها بخوانید؛ ناراضی است." }], notesFa: [" idioms را با intonation طبیعی تمرین کنید؛ نیم‌مکث در وسطِ اصطلاح، طبیعی‌بودن را می‌شکند.", "برای آزمون C1، معنیِ اصطلاح را از جمله‌ی بعدی‌اش استنتاج کنید."] },
      { kind: "tip", textFa: "در مکالمه‌ی کاری، اصطلاح را با توضیحِ یک‌کلمه‌ای جفت کنید: In a nutshell — briefly, ... تا اگر مخاطب نشنیده بود، گم نشود." },
      {
        kind: "exercise", exercise: {
          kind: "multiple_choice", id: "en-c1-e070", skill: "vocabulary",
          promptFa: "کلمه‌ی گم‌شده‌ی اصطلاح را انتخاب کنید.",
          question: "The leaked memo confirms what we suspected — you have to read between the ___.",
          options: ["lines", "words", "pages", "notes"],
          answerIndex: 0,
          explanationFa: "قالبِ ثابت read between the lines است؛ معنی: منظورِ ناگفته را فهمیدن.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "fill_blank", id: "en-c1-e071", skill: "vocabulary",
          promptFa: "کلمه‌ی گم‌شده‌ی اصطلاح را بنویسید.",
          sentence: "The report on AI risks barely touches the problem; it is only the ___ of the iceberg.",
          accepted: ["tip", "top"],
          hintFa: "نوکِ کوه یخ",
          explanationFa: "قالبِ ثابت the tip of the iceberg است؛ top هم در گویش‌های عامیانه شنیده می‌شود.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "translation", id: "en-c1-e072", skill: "writing",
          promptFa: "این جمله‌ی اصطلاح‌دار را به فارسی ترجمه کنید.",
          direction: "to_fa",
          source: "Losing that contract was a blessing in disguise — it pushed us to build a better product.",
          accepted: ["از دست دادن آن قرارداد نعمتی پنهان بود و ما را به ساختنِ محصولی بهتر واداشت.", "از دست دادن آن قرارداد در پوشه‌ی نقمت، نعمت بود؛ ما را به ساختنِ محصولی بهتر واداشت.", "از دست دادنِ آن قرارداد، نعمتی در پوششِ مصیبت بود و ما را به ساختِ محصولی بهتر واداشت."],
          explanationFa: "a blessing in disguise = نعمتی که در پوششِ مصیبت می‌آید؛ معنیِ واحد، نه ترجمه‌ی کلمه‌به‌کلمه.",
        },
      },
    ],
  },
  // ---- m8: Literature: close reading ----
  {
    id: "en-c1-m8-l0", level: "C1", module: "en-c1-m8",
    title: { fa: "نخستین نگاه: narrative voice, imagery, motif", en: "First pass: narrative voice, imagery, motif" },
    objectivesFa: ["راوی و لحنِ روایت را با narrative voice توصیف کنید", "الگوی تصویرها را با imagery بنمایانید", "عنصرِ تکرارشونده را به‌عنوان motif تحلیل کنید"],
    estMinutes: 17,
    vocabIds: ["en-c1-w073", "en-c1-w074", "en-c1-w075"],
    elements: [
      { kind: "explain", titleFa: "سه پرسشِ خوانشِ عمیق", bodyFa: "close reading یعنی خواندنِ متن با ذره‌بین. سه پرسشِ نخست: چه‌کسی می‌گوید؟ (narrative voice) چه تصویرهایی تکرار می‌شوند؟ (imagery) چه عنصری بازمی‌گردد و معنا می‌سازد؟ (motif). مثالِ تلفیقی: The novel's ironic narrative voice keeps us at a distance, while its imagery of winter builds isolation.", examples: [{ text: "The novel's ironic narrative voice keeps the reader at a distance.", fa: "صدای رواییِ طنزآمیزِ رمان، خواننده را در فاصله نگه می‌دارد." }, { text: "The poem's imagery of winter suggests isolation.", fa: "تصویرسازیِ زمستانیِ شعر، تنهایی را بازمی‌تاباند." }, { text: "Birds recur as a motif of freedom throughout the novel.", fa: "پرندگان در سراسر رمان به‌عنوان موتیفِ آزادی بازمی‌آیند." }], notesFa: ["voice ≠ style: voice راوی است، style واژگان و نحو.", "imagery نامُعین است: imagery of winter, of water, of decay."] },
      { kind: "pronunciation", titleFa: "تلفظِ واژگانِ نقد ادبی", items: [{ term: "imagery", ipa: "/ˈɪmɪdʒri/", guidanceFa: "تکیه روی «ایم»؛ گویش‌های آمریکایی «ایمیجِری» با واوِ ضعیف آخر." }, { term: "motif", ipa: "/məʊˈtiːf/", guidanceFa: "واژه‌ی فرانسه‌ریشه؛ تکیه روی «تیف» و صدای f در پایان." }, { term: "allusion", ipa: "/əˈluːʒn/", guidanceFa: "با illusion تلفظی نزدیک دارد: اَلوشِن در برابر اِلوشِن؛ در گوش‌دادن باید تمایز بشنوید." }, { term: "irony", ipa: "/ˈaɪrəni/", guidanceFa: "«آیرُنی»؛ صفتش ironic با تکیه‌ی جابه‌جا: /aɪˈrɒnɪk/." }] },
      { kind: "dialogue", titleFa: "باشگاهِ کتاب", situationFa: "دو عضوِ باشگاهِ کتاب، فصلِ اولِ رمانی را تحلیل می‌کنند.", lines: [{ speaker: "Shirin", text: "What struck you most in the opening chapter?", fa: "در فصلِ اول بیشتر چه چیزی نظرت را گرفت؟" }, { speaker: "James", text: "The narrative voice — the narrator knows more than he admits.", fa: "صدای روایی — راوی بیشتر از آنچه اذعان می‌کند می‌داند." }, { speaker: "Shirin", text: "Yes, and the imagery of fog keeps the town half-hidden.", fa: "همین، و تصویرسازیِ مه، شهر را نیمه‌پنهان نگه می‌دارد." }, { speaker: "James", text: "There's a motif of locked doors, too. Every house has one.", fa: "موتیفِ درِ قفل‌شده هم هست. هر خانه‌ای یکی دارد." }, { speaker: "Shirin", text: "So the whole town is guarding something.", fa: "پس کلِ شهر از چیزی محافظت می‌کند." }] },
      { kind: "tip", textFa: "در خواندنِ متن ادبی، سه ستون یادداشت بکشید: voice / imagery / motif و هر شاهدی را با شماره‌ی خط بنویسید؛ تحلیلِ متنی از همین جدول ساخته می‌شود." },
      {
        kind: "exercise", exercise: {
          kind: "fill_blank", id: "en-c1-e073", skill: "reading",
          promptFa: "اصطلاحِ نقدِ روایت را بنویسید.",
          sentence: "The novel's ___ voice shifts between childhood and adulthood.",
          accepted: ["narrative"],
          hintFa: "صدای روایی",
          explanationFa: "narrative voice یعنی راوی و لحنِ روایت؛ در اینجا بینِ کودکی و بزرگسالی جابه‌جا می‌شود.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "multiple_choice", id: "en-c1-e074", skill: "reading",
          promptFa: "اصطلاحِ مناسبِ عنصرِ تکرارشونده را انتخاب کنید.",
          question: "The repeated image of birds across the novel functions as a ___ of freedom.",
          options: ["motif", "setting", "plot", "genre"],
          answerIndex: 0,
          explanationFa: "تصویرِ تکرارشونده = motif؛ setting مکان‌وزمانِ داستان، plot پیرنگ و genre ژانر.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "matching", id: "en-c1-e075", skill: "vocabulary",
          promptFa: "هر اصطلاحِ نقد ادبی را به معنی فارسی‌اش وصل کنید.",
          pairs: [{ a: "narrative voice", b: "صدای روایی" }, { a: "imagery", b: "تصویرسازی؛ زبانِ تصویری" }, { a: "motif", b: "موتیف؛ عنصرِ تکرارشونده" }],
          explanationFa: "سه ابزارِ نخستِ خوانشِ عمیق؛ هر تحلیلِ متنی از همین سه شروع می‌شود.",
        },
      },
    ],
  },
  {
    id: "en-c1-m8-l1", level: "C1", module: "en-c1-m8",
    title: { fa: "تکنیک‌های نویسنده: foreshadowing, symbolism, allusion", en: "Writer's techniques: foreshadowing, symbolism, allusion" },
    objectivesFa: ["نشانه‌های آینده را با foreshadowing تشخیص دهید", "نظامِ نمادها را با symbolism توصیف کنید", "اشاره‌ی ادبی (allusion) را از استنادِ علمی جدا کنید"],
    estMinutes: 16,
    vocabIds: ["en-c1-w076", "en-c1-w077", "en-c1-w078"],
    elements: [
      { kind: "explain", titleFa: "آینده را در گذشته ببینید", bodyFa: "foreshadowing یعنی کاشتنِ نشانه‌ی رویدادِ بعدی در صحنه‌های اولیه: The broken clock in chapter one foreshadows the ending. فعلش foreshadow است؛ در تحلیل بنویسید: the opening scene foreshadows the betrayal — نشانه‌ها را با شماره‌ی خط مستند کنید.", examples: [{ text: "The broken clock in chapter one foreshadows the ending.", fa: "ساعتِ شکسته در فصلِ اول، پایانِ داستان را پیش‌آگاه می‌کند." }, { text: "The storm at the beginning foreshadows the family's coming conflict.", fa: "توفانِ آغاز، درگیریِ پیشِ رویِ خانواده را پیش‌آگاه می‌کند." }, { text: "Her recurring dream foreshadows the final choice.", fa: "رویای تکرارشونده‌ی او، انتخابِ نهایی را پیش‌آگاه می‌کند." }], notesFa: ["foreshadowing با flashback اشتباه نشود: یکی به آینده اشاره می‌کند، دیگری به گذشته برمی‌گردد.", "در تحلیل، ادعای foreshadowing را با جزئیاتِ متن مستند کنید."] },
      { kind: "explain", titleFa: "نماد و اشاره", bodyFa: "symbolism یعنی نظامِ نمادها: The novel's symbolism of water mirrors the heroine's emotions — آبِ باران، رود و سیل، همه یک نمادِ واحدِ احساس می‌سازند. allusion اما اشاره به متنِ دیگر است: Her title is an allusion to a poem by Keats؛ فعلش allude to. در مقاله، allusion را با فعلِ refers to گزارش کنید.", examples: [{ text: "The novel's symbolism of water mirrors the heroine's emotions.", fa: "نمادگراییِ آب در این رمان، آینه‌ی احساساتِ قهرمان است." }, { text: "Her title is an allusion to a poem by Keats.", fa: "عنوانِ او اشاره‌ای ادبی به شعری از کیتس است." }, { text: "The story alludes to classical myths without naming them.", fa: "داستان بدونِ نام‌بردن به اسطوره‌های کلاسیک اشاره می‌کند." }], notesFa: ["symbolism of + موضوع؛ a symbol of + مفهوم.", "allusion به‌عنوان اسم با to می‌آید: an allusion to Shakespeare."] },
      { kind: "tip", textFa: "پرسشِ طلاییِ تحلیل: اگر این جزئیات را از متن حذف کنیم، چه معنایی از دست می‌رود؟ پاسخِ شما معمولاً همان symbolism یا motif است." },
      {
        kind: "exercise", exercise: {
          kind: "multiple_choice", id: "en-c1-e076", skill: "reading",
          promptFa: "تکنیکِ نویسنده را تشخیص دهید.",
          question: "The storm in the opening scene ___ the family's coming conflict.",
          options: ["foreshadows", "summarises", "narrates", "cites"],
          answerIndex: 0,
          explanationFa: "نشانه‌گذاریِ رویدادِ آینده از فصل‌های اول = foreshadow؛ summarise خلاصه می‌کند و narrate روایت.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "fill_blank", id: "en-c1-e077", skill: "reading",
          promptFa: "اصطلاحِ نظامِ نمادها را بنویسید.",
          sentence: "The novel's ___ of water — rain, rivers, floods — mirrors the heroine's emotions.",
          accepted: ["symbolism", "imagery"],
          hintFa: "نمادگرایی",
          explanationFa: "نظامِ نمادِ واحدی که با چند تصویر تکرار می‌شود: symbolism of water؛ imagery هم در این بافت پذیرفته است.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "word_order", id: "en-c1-e078", skill: "grammar",
          promptFa: "کلمه‌ها را به ترتیب درست چینید.",
          taskFa: "یعنی: «عنوانِ او اشاره‌ای ادبی به شعری مشهور از کیتس است.»",
          words: ["Her", "alludes", "famous", "title", "to", "a", "poem", "by", "Keats", "."],
          answer: "Her title alludes to a famous poem by Keats.",
          explanationFa: "فعلِ allude همیشه با to می‌آید: allude to something؛ در اینجا alludes (سوم‌شخصِ مفرد).",
        },
      },
    ],
  },
  {
    id: "en-c1-m8-l2", level: "C1", module: "en-c1-m8",
    title: { fa: "تفسیر: ambiguity, irony, subtext", en: "Interpretation: ambiguity, irony, subtext" },
    objectivesFa: ["ابهامِ عمدی را به‌عنوان فرصتِ خوانش توصیف کنید", "طنزِ موقعیت را از تصادفِ ساده جدا کنید", "پیامِ ناگفته را با subtext بخوانید"],
    estMinutes: 16,
    vocabIds: ["en-c1-w079", "en-c1-w080", "en-c1-w081"],
    elements: [
      { kind: "explain", titleFa: "ابهام، نقص نیست", bodyFa: "در تحلیلِ ادبی، ambiguity یعنی چندپهلو بودنِ عمدی: The poem's ambiguity invites several readings. صفتش ambiguous است. در مقاله هم می‌آید: the findings remain ambiguous. اما معنیِ تحلیل‌گرانه‌اش فرصت است، نه ضعف.", examples: [{ text: "The poem's ambiguity invites several readings.", fa: "ابهامِ شعر چندین خوانش را ممکن می‌کند." }, { text: "The ending is deliberately ambiguous.", fa: "پایان‌بندی عامدانه چندپهلو است." }, { text: "The word 'home' carries an ambiguity: refuge or cage?", fa: "واژه‌ی «خانه» ابهامی دارد: پناهگاه یا قفس؟" }], notesFa: ["deliberately ambiguous = چندپهلو به‌قصدِ نویسنده.", "در مقاله‌نویسی، ambiguity ناخواسته را remove کنید."] },
      { kind: "explain", titleFa: "irony و subtext", bodyFa: "irony یعنی ناهماهنگیِ میانِ ظاهر و واقعیت: Saying 'What lovely weather!' during a storm. با coincidence اشتباه نشود — تصادفِ محض، طنزِ موقعیت نیست. subtext اما پیامِ زیرِ حرف است: The argument about money has a subtext of resentment — بحثِ پول، زیرمتنِ کینه دارد.", examples: [{ text: "The irony is that the safety inspector crashed his own car.", fa: "طنزِ ماجرا این است که بازرسِ ایمنی خودش تصادف کرد." }, { text: "Saying 'What lovely weather!' during a storm is verbal irony.", fa: "گفتنِ «چه هوای خوش!» وسطِ توفان، گویی‌ورزیِ کلامی است." }, { text: "The subtext of the scene is the father's unspoken regret.", fa: "زیرمتنِ این صحنه، حسرتِ ناگفته‌ی پدر است." }], notesFa: ["situational irony = تضادِ انتظار و واقعیت؛ verbal irony = گفتنِ عکسِ منظور.", "برای subtext بپرسید: اگر کاراکتر صادق بود، چه می‌گفت؟"] },
      { kind: "tip", textFa: "قاعده‌ی تفسیر: هر ادعا با «متن چه می‌گوید؟» شروع می‌شود و با «پس چه معنایی می‌سازد؟» می‌بندد؛ میانِ این دو، شاهدِ خط‌شماره‌دار می‌آید." },
      {
        kind: "exercise", exercise: {
          kind: "fill_blank", id: "en-c1-e079", skill: "reading",
          promptFa: "اسمِ چندپهلو بودن را بنویسید.",
          sentence: "The poem's ___ invites several readings.",
          accepted: ["ambiguity"],
          hintFa: "ابهام",
          explanationFa: "ambiguity یعنی ابهام و چندپهلو بودن؛ در ادبیات، فرصتِ خوانش‌های متعدد است.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "multiple_choice", id: "en-c1-e080", skill: "reading",
          promptFa: "تکنیکِ گفتنِ عکسِ منظور را انتخاب کنید.",
          question: "Saying 'What lovely weather!' during a storm is an example of ___.",
          options: ["irony", "imagery", "allusion", "rhyme"],
          answerIndex: 0,
          explanationFa: "گفتنِ عکسِ واقعیت (verbal irony) نمونه‌ی irony است؛ imagery تصویرسازی و rhyme قافیه.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "word_order", id: "en-c1-e081", skill: "grammar",
          promptFa: "کلمه‌ها را به ترتیب درست چینید.",
          taskFa: "یعنی: «زیرمتنِ این صحنه، حسرتِ ناگفته‌ی پدر است.»",
          words: ["The", "subtext", "of", "the", "scene", "is", "the", "father's", "unspoken", "regret", "."],
          answer: "The subtext of the scene is the father's unspoken regret.",
          explanationFa: "subtext of + بخشِ متن؛ پیوندِ تعریفی is + فاعلِ ناگفته (the father's unspoken regret).",
        },
      },
    ],
  },
  // ---- m9: Capstone: the research essay ----
  {
    id: "en-c1-m9-l0", level: "C1", module: "en-c1-m9",
    title: { fa: "کالبدشکافیِ مقاله: hypothesis تا findings", en: "Dissecting the paper: hypothesis to findings" },
    objectivesFa: ["ساختارِ انشای پژوهشی: زمینه، خلأ پژوهشی و تز", "فرضیه را با hypothesis و روش را با methodology بنویسید", "یافته‌ها را با findings + hedging گزارش کنید"],
    estMinutes: 17,
    vocabIds: ["en-c1-w082", "en-c1-w083", "en-c1-w084"],
    elements: [
      { kind: "explain", titleFa: "مقدمه‌ی سه‌گامی", bodyFa: "مقدمه‌ی مقاله سه گام دارد: زمینه (Background)، خلأ (the gap) و تز (your claim). الگو: Most studies assume X. However, little is known about Y. This essay therefore tests the following hypothesis. بعد از وارونگی‌ها و hedgingِ ماژول‌های قبل، حالا همه‌چیز را در یک متن جمع می‌کنید.", examples: [{ text: "Our hypothesis is that bilingual children switch tasks faster.", fa: "فرضیه‌ی ما این است که کودکانِ دوزبانه سریع‌تر جابه‌جاییِ کار می‌کنند." }, { text: "The paper's methodology section explains how samples were chosen.", fa: "بخشِ روش‌شناسیِ مقاله توضیح می‌دهد نمونه‌ها چگونه انتخاب شدند." }, { text: "The findings support the original hypothesis.", fa: "یافته‌ها فرضیه‌ی نخستین را تأیید می‌کنند." }], notesFa: ["فرضیه را به‌صورت جمله‌ی آزمون‌پذیر بنویسید، نه آرزو.", "جمعِ hypothesis بی‌قاعده است: hypotheses."] },
      { kind: "explain", titleFa: "گزارشِ یافته با احتیاط", bodyFa: "یافته‌ها را با findings (همیشه جمع) گزارش کنید و همان‌جا hedging بگذارید: The findings suggest, though do not prove, that.... این ترتیب — یافته، محدودیت، معنا — ستونِ بدنه‌ی مقاله است: findings → limitation → implication.", examples: [{ text: "The findings suggest, though do not prove, a modest effect.", fa: "یافته‌ها اثری معتدل را پیشنهاد می‌کنند، هرچند اثبات نمی‌کنند." }, { text: "The methodology has a clear limitation: a single school.", fa: "روش‌شناسی محدودیتی روشن دارد: یک مدرسه." }, { text: "The findings support the original hypothesis, within this scope.", fa: "یافته‌ها در همین دامنه، فرضیه را تأیید می‌کنند." }], notesFa: ["findings همیشه جمع: the findings support, not supports.", "بعد از هر یافته، یک جمله‌ی limitation بیاورید؛ اعتبارِ متن را چند برابر می‌کند."] },
      { kind: "tip", textFa: "برای هر پاراگرافِ بدنه، سه سطر بنویسید: claim (ادعا)، evidence (شاهد)، link (پیوند به تز). اگر یکی خالی ماند، پاراگراف آماده نیست." },
      {
        kind: "exercise", exercise: {
          kind: "fill_blank", id: "en-c1-e082", skill: "vocabulary",
          promptFa: "اسمِ ادعای آزمون‌پذیر را بنویسید.",
          sentence: "Our ___ is that bilingual children switch tasks faster.",
          accepted: ["hypothesis"],
          hintFa: "فرضیه",
          explanationFa: "hypothesis = فرضیه؛ ادعای آزمون‌پذیری که پژوهش آن را می‌سنجد.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "multiple_choice", id: "en-c1-e083", skill: "vocabulary",
          promptFa: "بخشِ مناسبِ مقاله را انتخاب کنید.",
          question: "The paper's ___ section explains how participants were selected.",
          options: ["methodology", "narrative", "rhetoric", "imagery"],
          answerIndex: 0,
          explanationFa: "بخشی که روشِ پژوهش را توضیح می‌دهد methodology است؛ نحوه‌ی انتخابِ نمونه همان‌جاست.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "word_order", id: "en-c1-e084", skill: "grammar",
          promptFa: "کلمه‌ها را به ترتیب درست چینید.",
          taskFa: "یعنی: «یافته‌ها فرضیه‌ی نخستین را تأیید می‌کنند.»",
          words: ["hypothesis", "The", "findings", "support", "the", "original", "."],
          answer: "The findings support the original hypothesis.",
          explanationFa: "findings فاعلِ جمع است؛ فعلِ support بدونِ s؛ مفعول: the original hypothesis.",
        },
      },
    ],
  },
  {
    id: "en-c1-m9-l1", level: "C1", module: "en-c1-m9",
    title: { fa: "منابع و نقد: cite, critique, plagiarism", en: "Sources and critique: cite, critique, plagiarism" },
    objectivesFa: ["به هر منبعِ نقل‌شده cite کنید و ارجاع را قالبی بنویسید", "بین summary و critique تفاوت بگذارید", "خط قرمزِ plagiarism را بشناسید و دورش بزنید"],
    estMinutes: 17,
    vocabIds: ["en-c1-w085", "en-c1-w086", "en-c1-w087"],
    elements: [
      { kind: "explain", titleFa: "quote یا cite؟", bodyFa: "quote یعنی متنِ عیناً در گیومه؛ cite یعنی نشانیِ منبع. مقاله‌ی درست هر دو را دارد: You must cite every source you quote. قالب‌های ارجاع: as Smith (2020) argues..., / a recent critique of the policy (Nouri, 2021). فراموش‌کردنِ cite، دقیقاً تعریفِ plagiarism است.", examples: [{ text: "You must cite every source you quote.", fa: "باید به هر منبعی که نقل می‌کنید ارجاع دهید." }, { text: "As Nouri (2021) argues, the pilot was too small to generalise.", fa: "همان‌طور که نوری (۲۰۲۱) استدلال می‌کند، آزمونِ مقدماتی برای تعمیم بسیار کوچک بود." }, { text: "The article is not a summary; it is a critique of the ministry's claim.", fa: "این مقاله خلاصه نیست؛ نقدِ ادعای وزارتخانه است." }], notesFa: ["cite تلفظش با site یکی است؛ با quote فرق دارد.", "در متن، فعل‌های گزارشیِ نقد: argues, notes, critiques."] },
      { kind: "explain", titleFa: "از خلاصه تا نقد", bodyFa: "نوشتارِ C1 فقط جمع‌بندی نیست؛ critique می‌سازد: نقلِ ادعا + سنجش + حکم. الگوی پاراگرافِ نقد: The study claims X. However, its methodology raises doubts: .... بعد می‌توانید به نویسنده‌ی دیگر استناد کنید: This critique is echoed in Sabeti (2019).", examples: [{ text: "Her essay offers a sharp critique of the policy.", fa: "مقاله‌ی او نقدی تیز بر این سیاست ارائه می‌کند." }, { text: "Copying a paragraph without citation is plagiarism.", fa: "رونویسی از یک پاراگراف بدونِ ارجاع، سرقتِ علمی است." }, { text: "Paraphrase properly: change structure and words, then cite the source.", fa: "بازنویسیِ درست: ساختار و واژه‌ها را تغییر دهید، بعد منبع را ارجاع کنید." }], notesFa: ["critique ساختارمند و سنجش‌گرانه است؛ criticism می‌تواند صرفاً اعتراض باشد.", "paraphrase + cite = راهِ مشروع؛ paraphrase بدون cite = plagiarism."] },
      { kind: "culture", titleFa: "اصالتِ متن در دانشگاه‌های انگلیسی‌زبان", bodyFa: "در دانشگاه‌های انگلیسی‌زبان، اصالتِ متن (academic integrity) خطِ قرمزِ فرهنگی است: حتی نقل‌قولِ بدونِ گیومه و ارجاع، plagiarism محسوب می‌شود و پیامدش می‌تواند تکرارِ درس یا اخراج باشد. در بریتانیا و آمریکا، ابزارهایی مثل Turnitin همه‌ی مقاله‌ها را با پایگاه‌های پیشین مقایسه می‌کنند؛ دانشجویان یاد می‌گیرند پیش از نوشتن، note-taking با نقلِ دقیقِ صفحه داشته باشند. نکته‌ی مهم برای فارسی‌زبانان: در بسیاری از سنت‌های آموزشیِ ما بازگوییِ بدونِ ارجاع عادی است؛ در محیطِ آکادمیکِ انگلیسی، هر جمله‌ی فکریِ غیرِ خودتان باید یک نشانی داشته باشد — این سخت‌گیری، احترام به کارِ دیگران است نه بی‌اعتمادی به شما." },
      { kind: "tip", textFa: "در حینِ مطالعه، برای هر یادداشت سه چیز بنویسید: ایده، صفحه، نشانی‌ی کامل منبع. نوشتنِ مقاله بدونِ بازگشت به متن‌ها، نصفِ خطرِ plagiarism را حذف می‌کند." },
      {
        kind: "exercise", exercise: {
          kind: "fill_blank", id: "en-c1-e085", skill: "vocabulary",
          promptFa: "فعلِ ارجاع‌دهی را بنویسید.",
          sentence: "You must ___ every source you quote to avoid plagiarism.",
          accepted: ["cite", "reference"],
          hintFa: "ارجاع دادن",
          explanationFa: "cite = ذکرِ منبع؛ reference هم در این بافت درست است؛ بدونِ آن، نقل‌قول سرقتِ علمی می‌شود.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "multiple_choice", id: "en-c1-e086", skill: "vocabulary",
          promptFa: "اسمِ نقدِ سنجش‌گرانه را انتخاب کنید.",
          question: "The article is not just a summary; it is a sharp ___ of the government's policy.",
          options: ["critique", "citation", "methodology", "clause"],
          answerIndex: 0,
          explanationFa: "نقدِ ساختارمند critique است؛ citation ارجاع و methodology روشِ پژوهش.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "translation", id: "en-c1-e087", skill: "writing",
          promptFa: "این جمله را به انگلیسی ترجمه کنید.",
          direction: "from_fa",
          source: "استفاده از متنِ دیگران بدونِ ارجاع، سرقتِ علمی است.",
          accepted: ["Using other people's texts without citation is plagiarism.", "Using other people's texts without referencing them is plagiarism.", "Using others' texts without citation is plagiarism.", "Using other people's text without citation is plagiarism."],
          explanationFa: "«سرقتِ علمی» با plagiarism (نامُعین) و «ارجاع» با citation یا referencing؛ جمله‌ی عمومی با gerund آغاز می‌شود.",
        },
      },
    ],
  },
  {
    id: "en-c1-m9-l2", level: "C1", module: "en-c1-m9",
    title: { fa: "بستنِ مقاله: implication, scope, coherence", en: "Closing the essay: implication, scope, coherence" },
    objectivesFa: ["پیامدها را با implication و دامنه را با scope بیان کنید", "انسجامِ منطقیِ متن را با coherent بسنجید", "انشای پژوهشیِ نهایی ۱۵۰ تا ۱۸۰ کلمه بنویسید"],
    estMinutes: 20,
    vocabIds: ["en-c1-w088", "en-c1-w089", "en-c1-w090"],
    elements: [
      { kind: "explain", titleFa: "نتیجه‌گیریِ دو گامی", bodyFa: "نتیجه‌گیریِ مقاله دو کار می‌کند: جمعِ یافته‌ها و بیانِ پیامد: The findings are limited in scope; nevertheless, their implication for teacher training is clear. جمله‌ی scope، صداقتِ متن را نشان می‌دهد و جمله‌ی implication، ارزشِ آن را.", examples: [{ text: "The study's scope is limited to primary schools.", fa: "دامنه‌ی این مطالعه به مدارسِ ابتدایی محدود است." }, { text: "The policy's implications for rural schools are unclear.", fa: "پیامدهای این سیاست برای مدارسِ روستایی روشن نیست." }, { text: "Within this scope, the findings support early intervention.", fa: "در همین دامنه، یافته‌ها مداخله‌ی زودهنگام را تأیید می‌کنند." }], notesFa: ["scope را با within/outside the scope of بگویید.", "implication یعنی پیامدِ عملی یا دلالتِ معنایی؛ جمعش رایج‌تر است."] },
      { kind: "explain", titleFa: "coherence: مقاله‌ای که راه می‌رود", bodyFa: "coherent یعنی پیوندِ منطقیِ درونی: هر جمله به قبلی وصل است و تز تا پایان یک‌خط می‌رود. ابزارش: پیوندها (however, hence, on balance)، ضمایرِ ارجاعی و تکرارِ هدفمندِ کلیدواژه‌ها. خودتان را بسنجید: اگر فقط جمله‌های اولِ هر پاراگراف را بخوانید، باید استدلالِ کل مقاله شنیده شود.", examples: [{ text: "A coherent essay moves smoothly from thesis to evidence.", fa: "انشای منسجم، نرم از تز به شواهد می‌گذرد." }, { text: "Keep one idea per paragraph to stay coherent.", fa: "برای منسجم‌ماندن، در هر پاراگراف فقط یک ایده." }, { text: "The argument stays coherent because each claim cites evidence.", fa: "استدلال منسجم می‌ماند چون هر ادعا شاهدی نقل می‌کند." }], notesFa: ["coherent = پیوندِ منطقی؛ cohesive = پیوندِ زبانی؛ هر دو لازم‌اند.", "در بازبینی، تز را با رنگ‌ماژیک بکشید؛ هر پاراگراف باید به آن وصل باشد."] },
      { kind: "tip", textFa: "آزمونِ نهایی قبل از تحویل: تز، هر claim پاراگراف و جمله‌ی نهایی را با یک خط بکشید؛ این سه باید یک قصه بگویند. بعد واژه‌شماری: ۱۵۰ تا ۱۸۰ کلمه، نه بیشتر و نه کمتر." },
      {
        kind: "exercise", exercise: {
          kind: "fill_blank", id: "en-c1-e088", skill: "vocabulary",
          promptFa: "اسمِ دامنه‌ی پژوهش را بنویسید.",
          sentence: "The study's ___ is limited to primary schools.",
          accepted: ["scope"],
          hintFa: "محدوده",
          explanationFa: "scope = دامنه‌ی پژوهش؛ محدودکردنِ آن نشانه‌ی صداقتِ علمی است.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "multiple_choice", id: "en-c1-e089", skill: "writing",
          promptFa: "صفتِ مناسبِ انسجام را انتخاب کنید.",
          question: "A ___ essay moves smoothly from thesis to evidence to conclusion.",
          options: ["coherent", "random", "verbose", "neutral"],
          answerIndex: 0,
          explanationFa: "coherent یعنی منسجمِ منطقی؛ random تصادفی و verbose پرگویی.",
        },
      },
      {
        kind: "exercise", exercise: {
          kind: "open_writing", id: "en-c1-e090", skill: "writing",
          promptFa: "انشای پژوهشیِ کوتاه (۱۵۰ تا ۱۸۰ کلمه) بنویسید: «آیا شبکه‌های اجتماعی بیش از آنکه سود برسانند ضرر می‌رسانند؟» ساختار الزامی: تز در دو جمله‌ی اول؛ یک استدلالِ مخالف با admittedly و پاسخ به آن؛ نتیجه‌گیری با notwithstanding یا on balance. از واژگانِ مسیر استفاده کنید: framing, disinformation, leverage, stance.",
          taskFa: "انشای کوتاهِ سه‌لایه درباره‌ی سود و زیانِ شبکه‌های اجتماعی بنویسید.",
          sampleAnswer: "Social media has transformed how we form opinions, and on balance its harms now outweigh its benefits. The strongest argument concerns attention and truth: platforms profit from engagement, so sensationalist framing and outright disinformation travel faster than careful corrections. Studies of recent elections indicate that false stories spread further than accurate reporting, and even media-literate users struggle to read between the lines of a viral claim. Admittedly, defenders rightly point out that these networks give marginalised voices leverage and connect isolated communities; for many, online groups are a lifeline. This concession is important, yet it addresses access rather than the quality of discourse: a platform can connect people while degrading the conversation between them. Notwithstanding the genuine benefits, I contend that the current design, ranked by outrage rather than accuracy, runs counter to a healthy public sphere. Ultimately, society should regulate engagement-driven design and relearn the slower habits of argument.",
          criteriaFa: ["حداقل ۱۵۰ و حداکثر ۱۸۰ کلمه", "تزِ روشن در جمله‌های اول", "یک استدلالِ مخالف با admittedly/concede و پاسخِ مستدل به آن", "نتیجه‌گیری با on balance/notwithstanding/ultimately", "به‌کارگیریِ حداقل سه واژه‌ی C1 این مسیر (framing, disinformation, leverage, stance, contend)", "گرامر درست و انسجامِ منطقی بین پاراگراف‌ها"],
          explanationFa: "انشای موفق: تزِ متوازن، پذیرشِ نقطه‌ضعف با admittedly، پاسخ با شواهد، و نتیجه‌گیریِ on balance — همان معماریِ سه‌لایه‌ی ماژولِ چهارم با واژگانِ رسانه‌ایِ ماژولِ پنجم.",
        },
      },
    ],
  },
];
export const c1Dialogues: StructuredDialogue[] = [
  {
    id: "en-c1-dlg-10",
    level: "C1",
    titleFa: "مذاکره‌ی قراردادِ همکاری",
    situationFa: "به‌عنوان مشاورِ مستقل با کارفرما بر سرِ قیمت و فازِ دومِ پروژه مذاکره می‌کنید؛ با counteroffer و شرطیِ مؤدبانه جلو می‌روید و شرایط را کتبی می‌بندید.",
    lines: [
      { speaker: "Maya", text: "Thanks for sending the proposal. Our budget, however, caps this phase at twelve thousand dollars.", fa: "ممنون که پیشنهاد را فرستادید. اما بودجه‌ی ما این فاز را سقفِ دوازده هزار دلار بسته است." },
      { speaker: "You", text: "I appreciate the transparency. The full scope is eighteen, but I can see a path: we phase the work and revisit pricing in quarter two.", fa: "شفافیت‌تان را ارج می‌نهم. کلِ دامنه هجده است، ولی راهی می‌بینم: کار را فازبندی می‌کنیم و قیمت را در فصلِ دوم دوباره بررسی می‌کنیم." },
      { speaker: "Maya", text: "What would make that attractive for you?", fa: "چه چیزی این را برای شما جذاب می‌کند؟" },
      { speaker: "You", text: "A twelve-month commitment. If you confirmed the second phase now, I could bring the total to fifteen and include the training session at no extra cost.", fa: "یک تعهدِ دوازده‌ماهه. اگر فازِ دوم را حالا تأیید کنید، می‌توانم مجموع را پانزده کنم و جلسه‌ی آموزش را بدون هزینه‌ی اضافه بگنجانم." },
      { speaker: "Maya", text: "That's a serious counteroffer. I'll need the revised terms in writing before we sign anything binding.", fa: "پیشنهادِ متقابلِ جدی‌ای است. پیش از امضای هر توافقِ الزام‌آور، شرایطِ بازنویسی‌شده را مکتوب لازم دارم." },
      { speaker: "You", text: "Of course. I'll send a draft today; we can amend any clause that doesn't work for your legal team.", fa: "حتماً. امروز پیش‌نویس را می‌فرستم؛ هر بندی که برای گروهِ حقوقی‌تان جواب ندهد را می‌توانیم اصلاح کنیم." },
      { speaker: "Maya", text: "Good. Let's negotiate the final numbers on Thursday.", fa: "خوب. اعدادِ نهایی را پنجشنبه مذاکره کنیم." },
    ],
    exerciseIds: ["en-c1-e055", "en-c1-e056", "en-c1-e057"],
  },
  {
    id: "en-c1-dlg-11",
    level: "C1",
    titleFa: "گفت‌وگو درباره‌ی پوششِ رسانه‌ای",
    situationFa: "دو همکار بعد از انتشار خبرِ داغ، چارچوب‌بندی و موضعِ رسانه‌ها را تحلیل می‌کنند و درباره‌ی اطلاعاتِ غلطِ عامدانه هشدار می‌دهند.",
    lines: [
      { speaker: "Neda", text: "Have you seen how the papers covered yesterday's protest? Same event, completely different stories.", fa: "دیدی روزنامه‌ها تجمعِ دیروز را چطور پوشش دادند؟ یک رویداد، کاملاً داستان‌های متفاوت." },
      { speaker: "You", text: "Exactly — one outlet called it a 'riot', another a 'mass vigil'. That's framing at work.", fa: "دقیقاً — یک رسانه گفت «شورش»، دیگری «عزاداریِ جمعی». این کارِ چارچوب‌بندی است." },
      { speaker: "Neda", text: "The tabloid's headline was pure sensationalist clickbait.", fa: "تیترِ تابلید صرفاً کلیک‌خورِ احساساتی بود." },
      { speaker: "You", text: "And the op-ed beside it took a clear stance: 'order must come first'. You have to read the stance, not just the facts.", fa: "و مقاله‌ی نظرِ کنارش موضعی روشن گرفت: «اول نظم». باید موضع را بخوانی، نه فقط واقعیت‌ها را." },
      { speaker: "Neda", text: "My uncle shared a post claiming gatherings were banned outright. It turned out to be disinformation.", fa: "دایی‌ام پستی را بازنشر کرد که تجمع‌ها کلی ممنوع شده‌اند. معلوم شد اطلاعاتِ غلطِ عامدانه بود." },
      { speaker: "You", text: "Which is why I check the source before sharing. In a nutshell: who wrote it, what do they gain, and what's missing?", fa: "برای همین قبل از بازنشر منبع را چک می‌کنم. در یک کلام: چه‌کسی نوشته، چه سودی دارد، و چه چیزی غایب است؟" },
    ],
    exerciseIds: ["en-c1-e049", "en-c1-e052", "en-c1-e054"],
  },
];

export const c1Culture: CultureNote[] = [
  {
    id: "en-c1-cul-08",
    level: "C1",
    titleFa: "فرهنگِ بحث و اصالتِ متن در دانشگاه‌های انگلیسی‌زبان",
    bodyFa: "در سمینارهای دانشگاه‌های بریتانیا و آمریکا، «انتقاد» تعارف نیست، احترام است: استاد انتظار دارد دانشجو با عبارت‌هایی مثل I'd like to push back on that یا Isn't there a tension between these two claims، ادعای او را به چالش بکشد؛ سکوت، بی‌علاقگی خوانده می‌شود. با این حال، نقد باید به ایده بچسبد نه به شخص: That's an interesting point, but the sample seems small مؤدبانه است و Your argument is stupid رکیک. ساعاتِ پرسشِ استاد (office hours) فرصتِ رسمیِ گفت‌وگوی یک‌به‌یک است و حضوری که با پیش‌خواندنِ متن بیاید، امتیازِ بزرگی می‌گیرد. درباره‌ی نوشتار، سخت‌گیریِ ارجاع‌دهی فرهنگی است: هر جمله‌ی فکریِ غیرِ خودتان — حتی بازگوییِ آزاد (paraphrase) — باید cite شود؛ ابزارهایی مثل Turnitin متن‌ها را با میلیون‌ها مقاله مقایسه می‌کنند و نقل‌قولِ بی‌گیومه را هم می‌گیرند. آشناترین هدیه‌ی فارسی‌زبانان به این محیط، همین hedging است: دانا بودن و محتاط بودن، در فرهنگِ آکادمیکِ انگلیسی یک چیزند.",
    topic: "education",
  },
  {
    id: "en-c1-cul-09",
    level: "C1",
    titleFa: "کتاب و گفت‌وگوی ادبی در زندگیِ روزمره‌ی انگلیسی‌زبان‌ها",
    bodyFa: "در فرهنگ‌های انگلیسی‌زبان، کتاب گفت‌وگوی روزمره است نه فعالیتِ نخبه‌ها: باشگاه‌های کتاب (book clubs) در کافه‌ها و کتابخانه‌های محلی جلسه‌ی ماهانه دارند و پرسشِ استانداردِ آن‌ها «What did you make of the ending?» است — توجه کنید make of یعنی برداشتِ شما. جایزه‌های ادبی مثل Booker Prize و Pulitzer هر سال تیترِ خبری می‌شوند و فروشِ کتاب‌فروشی‌های مستقل با «اوهامِ ماه» (a book of the month table) شکل می‌گیرد. روایتِ رسمیِ قرائتِ عمومی، World Book Night و کتاب‌خانه‌های عمومیِ رایگان است که حتی در قطار و مطب دیده می‌شوند. در گفت‌وگوی ادبی، واژگانِ این ماژول بومی می‌شود: بومی‌ها درباره‌ی narrator's reliability، پایانِ ambiguous یا motifِ تکرارشونده حرف می‌زنند؛ خواندنِ یک رمانِ برنده‌ی Booker با همین چک‌لیست، هم زبان و هم فرهنگ را یک‌جا بالا می‌برد. نکته‌ی ظریف: لحنِ نقدِ کتاب در انگلیسی معمولاً محتاط است — reviewerها می‌گویند the ending felt rushed نه it's bad؛ این همان hedgingِ آکادمیک است که به قفسه‌ی کتاب هم سرریز کرده.",
    topic: "literature",
  },
];

export const c1LevelExam: LevelExam = {
  level: "C1",
  passPercent: 70,
  sections: [
    {
      skill: "vocabulary",
      exercises: [
        {
          kind: "multiple_choice", id: "en-c1-t-v01", skill: "vocabulary",
          promptFa: "گزینه‌ی درست را انتخاب کنید.",
          question: "Their long experience gives them considerable ___ in these talks.",
          options: ["leverage", "liability", "clause", "outlet"],
          answerIndex: 0,
          explanationFa: "موقعیتِ قدرت در مذاکره با leverage گفته می‌شود؛ liability مسئولیتِ حقوقی است.",
        },
        {
          kind: "multiple_choice", id: "en-c1-t-v02", skill: "vocabulary",
          promptFa: "گزینه‌ی درست را انتخاب کنید.",
          question: "The contract ___ that payment is due within 30 days.",
          options: ["stipulates", "amends", "concedes", "weighs"],
          answerIndex: 0,
          explanationFa: "تصریحِ شرط در قرارداد با stipulate می‌آید؛ amend یعنی اصلاحِ بند.",
        },
        {
          kind: "fill_blank", id: "en-c1-t-v03", skill: "vocabulary",
          promptFa: "جای خالی را پر کنید (ادعای غیرِ علّی).",
          sentence: "A strong ___ between the two variables does not prove causation.",
          accepted: ["correlation", "association"],
          hintFa: "همبستگی",
          explanationFa: "رابطه‌ی آماری بدونِ ادعای علّیت: correlation؛ جمله‌ی کلیدی: correlation does not imply causation.",
        },
        {
          kind: "matching", id: "en-c1-t-v04", skill: "vocabulary",
          promptFa: "هر واژه‌ی رسانه‌ای را به معنی فارسی‌اش وصل کنید.",
          pairs: [{ a: "stance", b: "موضع؛ موضع‌گیری" }, { a: "framing", b: "چارچوب‌بندی" }, { a: "outlet", b: "بنگاه خبری؛ رسانه" }],
          explanationFa: "سه واژه‌ی پایه‌ی سواد رسانه‌ای؛ stance موضعِ متن، framing قابِ روایت، outlet رسانه.",
        },
        {
          kind: "fill_blank", id: "en-c1-t-v05", skill: "vocabulary",
          promptFa: "پیوندِ رسمیِ «علی‌رغم» را بنویسید.",
          sentence: "___ the criticism, the study remains influential.",
          accepted: ["Notwithstanding", "Despite", "notwithstanding", "despite"],
          hintFa: "علی‌رغم",
          explanationFa: "notwithstanding + اسم = علی‌رغم؛ جایگزینِ رسمیِ despite در نثرِ آکادمیک.",
        },
        {
          kind: "multiple_choice", id: "en-c1-t-v06", skill: "vocabulary",
          promptFa: "گزینه‌ی درست را انتخاب کنید.",
          question: "Critics have ___ the government's figures into question.",
          options: ["called", "made", "said", "looked"],
          answerIndex: 0,
          explanationFa: "قالبِ ثابت call something into question = مورد تردید قرار دادن.",
        },
      ],
    },
    {
      skill: "grammar",
      exercises: [
        {
          kind: "multiple_choice", id: "en-c1-t-g01", skill: "grammar",
          promptFa: "گزینه‌ی درست را انتخاب کنید (وارونگی پس از قیدِ منفی).",
          question: "Never before ___ such demand for online courses.",
          options: ["have we seen", "we have seen", "we saw", "did we saw"],
          answerIndex: 0,
          explanationFa: "Never before در آغاز، وارونگیِ حالِ کامل می‌خواهد: have we seen؛ ادامه با فاعلِ عادی.",
        },
        {
          kind: "fill_blank", id: "en-c1-t-g02", skill: "grammar",
          promptFa: "کلمه‌ی پیوندِ جمله‌ی شکافتی را بنویسید.",
          sentence: "It was the final paragraph ___ needed rewriting.",
          accepted: ["that"],
          hintFa: "قالبِ cleft",
          explanationFa: "قالبِ It was X that... برای برجسته‌کردنِ جزءِ جمله؛ اینجا فاعلِ نیاز به بازنویسی.",
        },
        {
          kind: "word_order", id: "en-c1-t-g03", skill: "grammar",
          promptFa: "کلمه‌ها را به ترتیب درست چینید (جمله‌ی شکافتیِ What...).",
          taskFa: "یعنی: «چیزی که بیش از همه ما را شگفت‌زده کرد، پایانِ داستان بود.»",
          words: ["What", "us", "surprised", "the", "was", "ending", "most", "."],
          answer: "What surprised us most was the ending.",
          explanationFa: "قالبِ What + بند + was + جزءِ برجسته‌شده: What surprised us most + was + the ending.",
        },
        {
          kind: "error_detection", id: "en-c1-t-g04", skill: "grammar",
          promptFa: "بخش نادرست جمله را پیدا کنید.",
          sentence: "The implement of the reforms was slower than expected.",
          options: ["The implement", "of the reforms", "was slower", "than expected"],
          answerIndex: 0,
          correction: "The implementation",
          correctedSentence: "The implementation of the reforms was slower than expected.",
          explanationFa: "اسم‌سازیِ implement می‌شود implementation؛ در نثرِ آکادمیک the implementation of... درست است.",
        },
        {
          kind: "multiple_choice", id: "en-c1-t-g05", skill: "grammar",
          promptFa: "گزینه‌ی درست را انتخاب کنید (وارونگی پس از So + صفت).",
          question: "So persuasive ___ his speech that several listeners changed their minds.",
          options: ["was", "it was", "were", "had"],
          answerIndex: 0,
          explanationFa: "بعد از So + صفت در آغازِ جمله، وارونگی می‌آید: So persuasive was his speech that...",
        },
        {
          kind: "fill_blank", id: "en-c1-t-g06", skill: "grammar",
          promptFa: "فعلِ کمکیِ وارونگی را بنویسید.",
          sentence: "Rarely ___ we encountered such a well-argued proposal.",
          accepted: ["have"],
          hintFa: "حالِ کامل + وارونگی",
          explanationFa: "Rarely در آغاز، وارونگی می‌سازد: Rarely have we encountered...",
        },
      ],
    },
    {
      skill: "reading",
      exercises: [
        {
          kind: "multiple_choice", id: "en-c1-t-r01", skill: "reading",
          promptFa: "متن را بخوانید و پاسخ دهید. «When the Meridian Herald published an op-ed praising the city's new congestion charge, readers were quick to notice the byline: the paper's own economics columnist. The piece argued that traffic had fallen and that revenue was funding better buses, but it barely mentioned traders who claim the scheme is hurting their shops. Critics accused the paper of adopting the council's framing of the issue rather than challenging it. The editor responded that opinion pages are, by definition, spaces for argued stances rather than neutral summaries. She added that a counter-op-ed by a market trader would run the following week, giving both sides equal space. Media-literate readers, however, know that placement matters: a lead op-ed shapes the day's agenda in a way a reply rarely does. In a landscape where outlets compete for attention, sensationalist headlines and selective statistics can quietly tilt even a fact-checked piece. — Why were some readers critical of the op-ed?»",
          question: "Why were some readers critical of the op-ed?",
          options: ["It largely adopted the council's framing and ignored opposing views", "It contained invented statistics", "It was written by a market trader", "It was too short for an op-ed"],
          answerIndex: 0,
          explanationFa: "جمله‌ی سوم: critics accused the paper of adopting the council's framing rather than challenging it — نقدِ نادیده‌گرفتنِ رویِ دیگر.",
        },
        {
          kind: "multiple_choice", id: "en-c1-t-r02", skill: "reading",
          promptFa: "همان متن: «When the Meridian Herald published an op-ed praising the city's new congestion charge, readers were quick to notice the byline: the paper's own economics columnist. The piece argued that traffic had fallen and that revenue was funding better buses, but it barely mentioned traders who claim the scheme is hurting their shops. Critics accused the paper of adopting the council's framing of the issue rather than challenging it. The editor responded that opinion pages are, by definition, spaces for argued stances rather than neutral summaries. She added that a counter-op-ed by a market trader would run the following week, giving both sides equal space. Media-literate readers, however, know that placement matters: a lead op-ed shapes the day's agenda in a way a reply rarely does. In a landscape where outlets compete for attention, sensationalist headlines and selective statistics can quietly tilt even a fact-checked piece. — What does the passage suggest about counter-op-eds?»",
          question: "What does the passage suggest about counter-op-eds?",
          options: ["They rarely shape the agenda as much as a lead op-ed", "They are banned by most outlets", "They convinced the council to drop the charge", "They carry more weight than editorials"],
          answerIndex: 0,
          explanationFa: "جمله‌ی ششم: a lead op-ed shapes the day's agenda in a way a reply rarely does — پاسخِ متقابل به‌ندرت برنامه‌ی روز را می‌سازد.",
        },
        {
          kind: "multiple_choice", id: "en-c1-t-r03", skill: "reading",
          promptFa: "متن را بخوانید و پاسخ دهید. «A recent study set out to test whether later school start times improve teenagers' exam performance. Researchers compared two schools: one moved its first lesson to 10 a.m., the other kept 8:30. Attendance improved at the late-start school, and students reported sleeping about forty minutes longer. The authors put forward a tentative explanation: extra sleep may well improve concentration, which could raise results. They are careful, however, not to claim causation — the correlation might reflect other differences between the schools, such as catchment area. A cautious reading of the findings suggests that start times deserve a wider trial rather than an immediate nationwide change. — Why are the authors careful not to claim causation?»",
          question: "Why are the authors careful not to claim causation?",
          options: ["The results were insignificant", "Other differences between the schools might explain the correlation", "They did not measure attendance", "The trial was too expensive to repeat"],
          answerIndex: 1,
          explanationFa: "جمله‌ی پنجم: the correlation might reflect other differences between the schools — احتمالِ عاملِ سوم، علتِ احتیاط است.",
        },
        {
          kind: "multiple_choice", id: "en-c1-t-r04", skill: "reading",
          promptFa: "همان متن: «A recent study set out to test whether later school start times improve teenagers' exam performance. Researchers compared two schools: one moved its first lesson to 10 a.m., the other kept 8:30. Attendance improved at the late-start school, and students reported sleeping about forty minutes longer. The authors put forward a tentative explanation: extra sleep may well improve concentration, which could raise results. They are careful, however, not to claim causation — the correlation might reflect other differences between the schools, such as catchment area. A cautious reading of the findings suggests that start times deserve a wider trial rather than an immediate nationwide change. — What do the authors recommend?»",
          question: "What do the authors recommend?",
          options: ["An immediate nationwide change", "A wider trial before broader adoption", "Cancelling early lessons everywhere", "Ignoring the attendance data"],
          answerIndex: 1,
          explanationFa: "جمله‌ی پایانی: deserve a wider trial rather than an immediate nationwide change — آزمونِ گسترده‌تر، نه تغییرِ فوری.",
        },
      ],
    },
    {
      skill: "writing",
      exercises: [
        {
          kind: "fill_blank", id: "en-c1-t-w01", skill: "writing",
          promptFa: "جمله‌ی نتیجه‌گیریِ انشا را با پیوندِ جمع‌بندیِ متوازن کامل کنید.",
          sentence: "___, the benefits of later start times outweigh the practical difficulties.",
          accepted: ["On balance", "Ultimately", "All in all"],
          hintFa: "جمع‌بندیِ پس از سنجشِ دو طرف",
          explanationFa: "در نتیجه‌گیریِ انشای متوازن، پیوندِ on balance (یا ultimately) حکمِ نهایی را می‌سازد.",
        },
        {
          kind: "open_writing", id: "en-c1-t-w02", skill: "writing",
          promptFa: "انشای استدلالیِ کوتاه (۱۵۰ تا ۱۸۰ کلمه) بنویسید: «آیا دانشگاه‌ها باید همه‌ی امتحان‌های کتبی را با ارزشیابیِ پیوسته جایگزین کنند؟» الزامات ساختاری: تزِ روشن در آغاز؛ یک استدلالِ پشتیبان؛ پذیرش و پاسخ به یک استدلالِ مخالف (admittedly... however...)؛ نتیجه‌گیری با on balance یا ultimately. از حداقل دو ساختارِ این سطح استفاده کنید (وارونگی، cleft، hedging با may/might، جمله‌ی مجهولِ گزارشی).",
          taskFa: "انشای سه‌لایه درباره‌ی جایگزینیِ امتحان با ارزشیابیِ پیوسته بنویسید.",
          sampleAnswer: "Continuous assessment is, in my view, a fairer and more accurate way of measuring learning than a single exam. Firstly, coursework reflects a student's ability over months rather than three stressful hours; research on assessment consistently shows that performance under pressure is a poor predictor of later success. Secondly, feedback throughout the term allows students to correct weaknesses while it still matters. Admittedly, critics argue that take-home work invites plagiarism and that exams guarantee equality of conditions. This objection is serious but not decisive: modern plagiarism-detection tools, combined with oral defences of written work, can protect academic integrity while preserving the benefits of continuous feedback. Under no circumstances should integrity be sacrificed, yet it can be secured without returning to exam halls. On balance, the advantages of continuous assessment outweigh its risks, provided universities invest in clear referencing training and robust verification. Ultimately, what we should measure is learning, not nerves.",
          criteriaFa: ["حداقل ۱۵۰ و حداکثر ۱۸۰ کلمه", "تزِ روشن در جمله‌های نخست و استدلالِ پشتیبان با شاهد", "پذیرش و پاسخِ استدلالِ مخالف با admittedly + however", "نتیجه‌گیری با on balance/ultimately", "حداقل دو ساختارِ C1 (وارونگی، cleft، hedging، مجهولِ گزارشی)", "گرامر درست و انسجامِ منطقیِ سه‌لایه"],
          explanationFa: "انشای الگو: تز + دو استدلال + پذیرشِ نقد + پاسخِ آن + نتیجه‌گیریِ متوازن — همان معماریِ thesis/antithesis/synthesis که در ماژولِ چهار تمرین کردید.",
        },
      ],
    },
  ],
};

