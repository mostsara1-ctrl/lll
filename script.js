const rawData = [
    // القائمة الكاملة (تم وضع الكلمات ومعانيها للصور)
    {w:"كَتَبَ", s:["ك", "ت", "ب"], q:"pencil"}, {w:"شَرِبَ", s:["ش", "ر", "ب"], q:"water"},
    {w:"قَرَأَ", s:["ق", "ر", "أ"], q:"book"}, {w:"جَلَسَ", s:["ج", "ل", "س"], q:"chair"},
    {w:"رَسَمَ", s:["ر", "س", "م"], q:"palette"}, {w:"دَخَلَ", s:["د", "خ", "ل"], q:"door-open"},
    {w:"خَرَجَ", s:["خ", "ر", "ج"], q:"exit"}, {w:"سَمِعَ", s:["س", "م", "ع"], q:"ear"},
    {w:"عَلِمَ", s:["ع", "ل", "م"], q:"idea"}, {w:"فَهِمَ", s:["ف", "ه", "م"], q:"brain"},
    {w:"لَعِبَ", s:["ل", "ع", "ب"], q:"toy"}, {w:"حَمِدَ", s:["ح", "م", "د"], q:"pray"},
    {w:"نَصَرَ", s:["ن", "ص", "ر"], q:"trophy"}, {w:"زَرَعَ", s:["ز", "ر", "ع"], q:"farming"},
    {w:"حَصَدَ", s:["ح", "ص", "د"], q:"harvest"}, {w:"أَكَلَ", s:["أ", "ك", "ل"], q:"eat"},
    {w:"رَكِبَ", s:["ر", "ك", "ب"], q:"car"}, {w:"سَجَدَ", s:["س", "ج", "د"], q:"mosque"},
    {w:"بَلَحٌ", s:["ب", "ل", "ح"], q:"dates"}, {w:"جَمَلٌ", s:["ج", "م", "ل"], q:"camel"},
    {w:"مَدْرَسَة", s:["مد", "ر", "س", "ة"], q:"school"}, {w:"مَسْجِد", s:["مس", "ج", "د"], q:"mosque"},
    {w:"مَطْبَخ", s:["مط", "ب", "خ"], q:"kitchen"}, {w:"مَلْعَب", s:["مل", "ع", "ب"], q:"stadium"},
    {w:"مَكْتَب", s:["مك", "ت", "ب"], q:"office"}, {w:"يَقْرَأُ", s:["يق", "ر", "أ"], q:"reading"},
    {w:"يَكْتُبُ", s:["يك", "ت", "ب"], q:"writing"}, {w:"نَجْمٌ", s:["نجم"], q:"star"},
    {w:"بَدْرٌ", s:["بدر"], q:"moon"}, {w:"فَصْلٌ", s:["فصل"], q:"class"},
    {w:"شَمْسٌ", s:["شمس"], q:"sun"}, {w:"بَحْرٌ", s:["بحر"], q:"sea"},
    {w:"نَهْرٌ", s:["نهر"], q:"river"}, {w:"قَصْرٌ", s:["قصر"], q:"palace"},
    {w:"تَمْرٌ", s:["تمر"], q:"dates"}, {w:"ثَلْجٌ", s:["ثلج"], q:"ice"},
    {w:"وَرْدٌ", s:["ورد"], q:"flower"}, {w:"قَمْحٌ", s:["قمح"], q:"wheat"},
    {w:"أَرْنَب", s:["أر", "ن", "ب"], q:"rabbit"}, {w:"أَحْمَد", s:["أح", "م", "د"], q:"boy"},
    {w:"كِتَاب", s:["ك", "تا", "ب"], q:"book"}, {w:"بَاب", s:["با", "ب"], q:"door"},
    {w:"سَمَاء", s:["س", "ما", "ء"], q:"sky"}, {w:"صِيَام", s:["ص", "يا", "م"], q:"fasting"},
    {w:"جِبَال", s:["ج", "با", "ل"], q:"mountains"}, {w:"عُصْفُور", s:["عص", "فو", "ر"], q:"bird"},
    {w:"حُوت", s:["حو", "ت"], q:"whale"}, {w:"نُور", s:["نو", "ر"], q:"light"},
    {w:"طُيُور", s:["ط", "يو", "ر"], q:"birds"}, {w:"بُذُور", s:["ب", "ذو", "ر"], q:"seeds"},
    {w:"سَرِير", s:["س", "ري", "ر"], q:"bed"}, {w:"طَوِيل", s:["ط", "وي", "ل"], q:"tall"},
    {w:"كَبِير", s:["ك", "بي", "ر"], q:"big"}, {w:"حَدِيقَة", s:["ح", "دي", "ق", "ة"], q:"garden"},
    {w:"فِيل", s:["في", "ل"], q:"elephant"}, {w:"سَعِيد", s:["س", "عي", "د"], q:"happy"},
    {w:"رَحِيم", s:["ر", "حي", "م"], q:"mercy"}, {w:"طِيب", s:["طي", "ب"], q:"perfume"},
    {w:"بَيْت", s:["بيت"], q:"house"}, {w:"عَيْن", s:["عين"], q:"eye"},
    {w:"صَفَّقَ", s:["صف", "ف", "ق"], q:"clap"}, {w:"رَتَّبَ", s:["رت", "ت", "ب"], q:"clean"},
    {w:"سَبُّورَة", s:["سب", "بو", "ر", "ة"], q:"blackboard"}, {w:"قِطَّة", s:["قط", "ط", "ة"], q:"cat"},
    {w:"مِقَصّ", s:["م", "قص", "ص"], q:"scissors"}, {w:"جَدِّي", s:["جد", "دي"], q:"grandfather"},
    {w:"أُمِّي", s:["أم", "مي"], q:"mother"}, {w:"مُعَلِّم", s:["م", "عل", "ل", "م"], q:"teacher"},
    {w:"طَيَّار", s:["طي", "يا", "ر"], q:"pilot"}, {w:"سَيَّارَة", s:["سي", "يا", "ر", "ة"], q:"car"},
    {w:"دَرَّاجَة", s:["در", "را", "ج", "ة"], q:"bicycle"}, {w:"سُكَّر", s:["سك", "ك", "ر"], q:"sugar"},
    {w:"بَطَّة", s:["بط", "ط", "ة"], q:"duck"}, {w:"شُبَّاك", s:["شب", "با", "ك"], q:"window"},
    {w:"فَلَّاح", s:["فل", "لا", "ح"], q:"farmer"}, {w:"رَمَّان", s:["رم", "ما", "ن"], q:"pomegranate"},
    {w:"صَدَّقَ", s:["صد", "د", "ق"], q:"check"}, {w:"فَكَّرَ", s:["فك", "ك", "ر"], q:"think"},
    {w:"عَمَّان", s:["عم", "ما", "ن"], q:"city"}, {w:"حَقَّقَ", s:["حق", "ق", "ق"], q:"check"},
    {w:"القَمَر", s:["ال", "ق", "م", "ر"], q:"moon"}, {w:"الوَلَد", s:["ال", "و", "ل", "د"], q:"boy"},
    {w:"البَاب", s:["ال", "با", "ب"], q:"door"}, {w:"المَوز", s:["ال", "موز"], q:"banana"},
    {w:"اليَد", s:["ال", "يد"], q:"hand"}, {w:"الحِصَان", s:["ال", "ح", "صا", "ن"], q:"horse"},
    {w:"الغَزَال", s:["ال", "غ", "زا", "ل"], q:"deer"}, {w:"الفَرَس", s:["ال", "ف", "ر", "س"], q:"horse"},
    {w:"الشَّمْس", s:["اش", "شم", "س"], q:"sun"}, {w:"الرَّجُل", s:["ار", "ر", "ج", "ل"], q:"man"},
    {w:"التُّفَّاح", s:["ات", "تف", "فا", "ح"], q:"apple"}, {w:"الدَّرْس", s:["اد", "در", "س"], q:"lesson"},
    {w:"الصَّيْف", s:["اص", "صي", "ف"], q:"summer"}, {w:"الطَّيْر", s:["اط", "طي", "ر"], q:"bird"},
    {w:"السَّمَك", s:["اس", "س", "م", "ك"], q:"fish"}, {w:"النُّور", s:["ان", "نو", "ر"], q:"light"},
    {w:"الذَّهَب", s:["اذ", "ذ", "ه", "ب"], q:"gold"}, {w:"الثَّمَر", s:["اث", "ث", "م", "ر"], q:"fruit"},
    {w:"الزَّهْر", s:["از", "زه", "ر"], q:"flower"}, {w:"الضَّوْء", s:["اض", "ضو", "ء"], q:"bulb"}
];

let currentIdx = 0;
let score = 0;

function clean(str) {
    return str.replace(/([^\u0621-\u064A])/g, "").trim();
}

function loadGame() {
    const item = rawData[currentIdx];
    document.getElementById('progress').innerText = `الكلمة: ${currentIdx + 1} / 100`;
    document.getElementById('main-img').src = `https://img.icons8.com/flat-round/200/000000/${item.q}.png`;
    document.getElementById('feedback').innerText = "";
    document.getElementById('btn-retry').style.display = "none";
    document.getElementById('btn-check').style.display = "inline-block";

    const inputs = document.querySelectorAll('.slot');
    inputs.forEach(input => {
        input.value = "";
        input.className = "slot";
    });

    // نطق الكلمة تلقائياً عند التحميل
    setTimeout(speakWord, 500);
}

function speakWord() {
    const item = rawData[currentIdx];
    const msg = new SpeechSynthesisUtterance(item.w);
    msg.lang = 'ar-SA';
    msg.rate = 0.8; // سرعة النطق (أبطأ قليلاً للوضوح)
    window.speechSynthesis.speak(msg);
}

function verify() {
    const item = rawData[currentIdx];
    let isCorrect = true;
    let filled = 0;

    for (let i = 0; i < 5; i++) {
        const input = document.getElementById('s' + i);
        const userVal = clean(input.value);
        const targetVal = item.s[i] ? clean(item.s[i]) : "";

        if (userVal !== "") filled++;

        if (userVal === targetVal) {
            if (targetVal !== "") input.classList.add('correct');
        } else {
            input.classList.add('wrong');
            isCorrect = false;
        }
    }

    if (filled !== item.s.length) isCorrect = false;

    const feedback = document.getElementById('feedback');
    if (isCorrect) {
        feedback.innerText = "أحسنت! إجابة صحيحة ✅";
        feedback.style.color = "green";
        score++;
        document.getElementById('score').innerText = `أحسنت: ${score}`;
    } else {
        feedback.innerText = "خطأ.. حاول ثانية ❌";
        feedback.style.color = "red";
        document.getElementById('btn-retry').style.display = "inline-block";
        document.getElementById('btn-check').style.display = "none";
    }
}

function retry() { loadGame(); }
function nextWord() {
    currentIdx = (currentIdx + 1) % rawData.length;
    loadGame();
}

window.onload = loadGame;