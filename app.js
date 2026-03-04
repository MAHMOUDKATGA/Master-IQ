/**
 * Master IQ - Application Logic
 */

// Translations Dictionary
const i18n = {
    ar: {
        dir: 'rtl',
        title: 'Master IQ',
        subtitle: 'اختبر قدراتك الذهنية بمقاييس عالمية',
        feat1: 'تحليل دقيق للذكاء المنطقي',
        feat2: 'تحدي غير محدود',
        feat3: 'نتائج فورية ومفصلة',
        startBtn: 'ابدأ الاختبار الآن',
        question: 'السؤال',
        resultTitle: 'نتيجتك النهائية',
        iqLabel: 'مستوى الـ IQ تقديراً:',
        correctLabel: 'الأسئلة المجابة',
        timeLabel: 'الوقت المستغرق',
        restartBtn: 'إعادة الاختبار',
        shareBtn: 'مشاركة النتيجة',
        homeBtn: 'الرئيسية',
        rankingBtn: 'قائمة التصنيفات',
        leaderboardTitle: 'قائمة أفضل 10 نتائج',
        scoreHeader: 'النتيجة',
        dateHeader: 'التاريخ',
        backBtn: 'الرجوع',
        highScoreLabel: 'أعلى نتيجة:',
        rushBtn: 'السباق المنطقي (Blitz)',
        rushTitle: 'السباق المنطقي',
        rushDesc: 'أطول سلسلة إجابات صحيحة بأسرع وقت! كل ثانية مهمة.',
        combo: 'سلسلة:',
        gameOver: 'انتهى السباق!',
        yourStreak: 'سلسلتك الحالية:',
        bestStreak: 'أفضل سلسلة:',
        mathLabel: 'الذكاء الرياضي',
        logicLabel: 'الذكاء المنطقي',
        levels: { genius: 'عبقري', superior: 'متفوق جداً', high: 'فوق المتوسط', average: 'متوسط' },
        gen: {
            seq: 'أكمل المتتابعة التالية',
            arith: 'ما هو ناتج العملية التالية',
            logic: 'إذا كان {p1} أطول من {p2}، و{p2} أطول من {p3}، فمن هو الأطول؟',
            op: 'ما هي العملية الحسابية المفقودة؟',
            alpha: 'أكمل متتابعة الحروف التالية',
            matrix: 'ما هو العنصر المفقود في المصفوفة؟',
            deduct: 'إذا كان كل {a} هو {b}، وكل ${b} هو {c}، فهل كل {a} هو {c}؟'
        },
        difficulty: {
            title: 'اختر مستوى التحدي',
            easy: 'سهل',
            normal: 'متوسط',
            hard: 'صعب',
            impossible: 'مستحيل (أساطير)',
            descEasy: 'مناسب للأطفال أو للتسلية البسيطة',
            descNormal: 'اختبار الذكاء التقليدي المتوازن',
            descHard: 'أسئلة معقدة تتطلب تركيزاً عالياً',
            descImpossible: 'فقط لـ 1% من البشر! تحدي شبه مستحيل'
        }
    },
    en: {
        dir: 'ltr',
        title: 'Master IQ',
        subtitle: 'Test your mental abilities with global standards',
        feat1: 'Precise logical IQ analysis',
        feat2: 'Unlimited Challenge',
        feat3: 'Instant detailed results',
        startBtn: 'Start Test Now',
        question: 'Question',
        resultTitle: 'Final Result',
        iqLabel: 'Estimated IQ Level:',
        correctLabel: 'Answered Questions',
        timeLabel: 'Time Taken',
        restartBtn: 'Retake Test',
        shareBtn: 'Share Result',
        homeBtn: 'Home',
        rankingBtn: 'Ranking',
        leaderboardTitle: 'Top 10 Results',
        scoreHeader: 'Score',
        dateHeader: 'Date',
        backBtn: 'Back',
        highScoreLabel: 'High Score:',
        rushBtn: 'Logic Rush (Blitz)',
        rushTitle: 'Logic Rush',
        rushDesc: 'Longest streak in shortest time! Every second counts.',
        combo: 'Combo:',
        gameOver: 'Rush Over!',
        yourStreak: 'Your Streak:',
        bestStreak: 'Best Streak:',
        mathLabel: 'Mathematical IQ',
        logicLabel: 'Logical IQ',
        levels: { genius: 'Genius', superior: 'Very Superior', high: 'Above Average', average: 'Average' },
        gen: {
            seq: 'Complete the following sequence',
            arith: 'What is the result of the following',
            logic: 'If {p1} is taller than {p2}, and {p2} is taller than {p3}, who is the tallest?',
            op: 'What is the missing operator?',
            alpha: 'Complete the following letter sequence',
            matrix: 'What is the missing element in the matrix?',
            deduct: 'If all {a} are {b}, and all {b} are {c}, are all {a} therefore {c}?'
        },
        difficulty: {
            title: 'Select Challenge Level',
            easy: 'Easy',
            normal: 'Normal',
            hard: 'Hard',
            impossible: 'Impossible (Mythic)',
            descEasy: 'Suitable for beginners or casual play',
            descNormal: 'Standard balanced IQ test',
            descHard: 'Complex puzzles for sharp minds',
            descImpossible: 'Only for the top 1%! Near-impossible tasks'
        }
    },
    tr: {
        dir: 'ltr',
        title: 'Master IQ',
        subtitle: 'Zihinsel yeteneklerinizi küresel standartlarla test edin',
        feat1: 'Hassas mantıksal IQ analizi',
        feat2: 'Sınırsız Mücadele',
        feat3: 'Anında ayrıntılı sonuçlar',
        startBtn: 'Şimdi Teste Başla',
        question: 'Soru',
        resultTitle: 'Final Sonucu',
        iqLabel: 'Tahmini IQ Seviyesi:',
        correctLabel: 'Cevaplanan Sorular',
        timeLabel: 'Geçen Süre',
        restartBtn: 'Testi Tekrarla',
        shareBtn: 'Sonucu Paylaş',
        homeBtn: 'Ana Menü',
        highScoreLabel: 'En Yüksek Skor:',
        rushBtn: 'Mantık Yarışı (Blitz)',
        rushTitle: 'Mantık Yarışı',
        rushDesc: 'En kısa sürede en uzun seri! Her saniye önemlidir.',
        combo: 'Seri:',
        gameOver: 'Yarış Bitti!',
        yourStreak: 'Senin Serin:',
        bestStreak: 'En İyi Seri:',
        mathLabel: 'Matematiksel IQ',
        logicLabel: 'Mantıksal IQ',
        levels: { genius: 'Dahi', superior: 'Üstün Yetenekli', high: 'Ortalamanın Üstü', average: 'Ortalama' },
        gen: {
            seq: 'Aşağıdaki diziyi tamamlayın',
            arith: 'Aşağıdaki işlemin sonucu nedir',
            logic: 'Eğer {p1}, {p2}\'den uzunsa ve {p2}, {p3}\'ten uzunsa, en uzun kimdir?',
            op: 'Eksik operatör nedir?',
            alpha: 'Aşağıdaki harf dizisini tamamlayın',
            matrix: 'Matristeki eksik eleman nedir?',
            deduct: 'Eğer tüm {a}lar {b} ise ve tüm {b}ler {c} ise, o halde tüm {a}lar {c} midir?'
        },
        difficulty: {
            title: 'Zorluk Seviyesi Seçin',
            easy: 'Kolay',
            normal: 'Normal',
            hard: 'Zor',
            impossible: 'İmkansız (Efsanevi)',
            descEasy: 'Yeni başlayanlar veya rahat oyun için uygun',
            descNormal: 'Standart dengeli IQ testi',
            descHard: 'Keskin zihinler için karmaşık bulmacalar',
            descImpossible: 'Sadece en üst %1 için! Neredeyse imkansız görevler'
        }
    },
    zh: {
        dir: 'ltr',
        title: '智商大师',
        subtitle: '以国际标准测试您的智力水平',
        feat1: '精确的逻辑智商分析',
        feat2: '无限挑战',
        feat3: '即时详细结果',
        startBtn: '立即开始测试',
        question: '问题',
        resultTitle: '最终结果',
        iqLabel: '估计智商水平：',
        correctLabel: '已答问题',
        timeLabel: '耗时',
        restartBtn: '重新测试',
        shareBtn: '分享结果',
        homeBtn: '首页',
        highScoreLabel: '最高分:',
        rushBtn: '逻辑冲刺 (Blitz)',
        rushTitle: '逻辑冲刺',
        rushDesc: '在最短的时间内保持最长的连胜！每一秒都很重要。',
        combo: '连击:',
        gameOver: '冲刺结束!',
        yourStreak: '你的连胜:',
        bestStreak: '最佳连胜:',
        mathLabel: '数学智商',
        logicLabel: '逻辑智商',
        levels: { genius: '天才', superior: '极优秀', high: '高于平均水平', average: '中等' },
        gen: {
            seq: '完成以下序列',
            arith: '以下运算的结果是多少',
            logic: '如果 {p1} 比 {p2} 高，{p2} 比 {p3} 高，那么谁最高？',
            op: '缺失的运算符是什么？',
            alpha: '完成以下字母序列',
            matrix: '矩阵中缺失的元素是什么？',
            deduct: '如果所有 {a} 都是 {b}，且所有 {b} 都是 {c}，那么所有 {a} 是否都是 {c}？'
        },
        difficulty: {
            title: '选择挑战难度',
            easy: '简单',
            normal: '普通',
            hard: '困难',
            impossible: '不可能 (神话)',
            descEasy: '适合初学者或休闲娱乐',
            descNormal: '标准的平衡智商测试',
            descHard: '为敏锐头脑准备的复杂谜题',
            descImpossible: '仅限前1%！近乎不可能的任务'
        }
    },
    de: {
        dir: 'ltr',
        title: 'Master IQ',
        subtitle: 'Testen Sie Ihre geistigen Fähigkeiten mit globalen Standards',
        feat1: 'Präzise logische IQ-Analyse',
        feat2: 'Unbegrenzte Herausforderung',
        feat3: 'Sofortige detaillierte Ergebnisse',
        startBtn: 'Test jetzt starten',
        question: 'Frage',
        resultTitle: 'Endergebnis',
        iqLabel: 'Geschätztes IQ-Niveau:',
        correctLabel: 'Beantwortete Fragen',
        timeLabel: 'Benötigte Zeit',
        restartBtn: 'Test wiederholen',
        shareBtn: 'Ergebnis teilen',
        homeBtn: 'Startseite',
        highScoreLabel: 'Bestleistung:',
        rushBtn: 'Logik Rush (Blitz)',
        rushTitle: 'Logik Rush',
        rushDesc: 'Längste Serie in kürzester Zeit! Jede Sekunde zählt.',
        combo: 'Combo:',
        gameOver: 'Rush Ende!',
        yourStreak: 'Deine Serie:',
        bestStreak: 'Beste Serie:',
        mathLabel: 'Mathematischer IQ',
        logicLabel: 'Logischer IQ',
        levels: { genius: 'Genie', superior: 'Hochbegabt', high: 'Überdurchschnittlich', average: 'Durchschnittlich' },
        gen: {
            seq: 'Vervollständigen Sie die folgende Sequenz',
            arith: 'Was ist das Ergebnis von',
            logic: 'Wenn {p1} größer als {p2} ist und {p2} größer als {p3} ist, wer ist am größten?',
            op: 'Was ist der fehlende Operator?',
            alpha: 'Vervollständigen Sie die folgende Buchstabenfolge',
            matrix: 'Was ist das fehlende Element in der Matrix?',
            deduct: 'Wenn alle {a} {b} sind und alle {b} {c} sind, sind dann alle {a} auch {c}?'
        },
        difficulty: {
            title: 'Schwierigkeitsgrad wählen',
            easy: 'Einfach',
            normal: 'Normal',
            hard: 'Schwer',
            impossible: 'Unmöglich (Mythisch)',
            descEasy: 'Geeignet für Anfänger oder Gelegenheitsspieler',
            descNormal: 'Standardmäßig ausgewogener IQ-Test',
            descHard: 'Komplexe Rätsel für scharfe Verstande',
            descImpossible: 'Nur für die obersten 1%! Fast unmögliche Aufgaben'
        }
    },
    fr: {
        dir: 'ltr',
        title: 'Master IQ',
        subtitle: 'Testez vos capacités mentales selon les normes mondiales',
        feat1: 'Analyse précise de l\'IQ logique',
        feat2: 'Défi illimité',
        feat3: 'Résultats détaillés instantanés',
        startBtn: 'Commencer le test',
        question: 'Question',
        resultTitle: 'Résultat Final',
        iqLabel: 'Niveau d\'IQ estimé :',
        correctLabel: 'Questions répondues',
        timeLabel: 'Temps pris',
        restartBtn: 'Recommencer',
        shareBtn: 'Partager le résultat',
        homeBtn: 'Accueil',
        highScoreLabel: 'Meilleur score:',
        rushBtn: 'Logic Rush (Blitz)',
        rushTitle: 'Logic Rush',
        rushDesc: 'La plus longue série en un minimum de temps ! Chaque seconde compte.',
        combo: 'Combo:',
        gameOver: 'Rush Terminé !',
        yourStreak: 'Votre Série :',
        bestStreak: 'Meilleure Série :',
        mathLabel: 'IQ Mathématique',
        logicLabel: 'IQ Logique',
        levels: { genius: 'Génie', superior: 'Très supérieur', high: 'Au-dessus de la moyenne', average: 'Moyen' },
        gen: {
            seq: 'Complétez la séquence suivante',
            arith: 'Quel est le résultat de',
            logic: 'Si {p1} est plus grand que {p2} et {p2} est plus grand que {p3}, qui est le plus grand ?',
            op: 'Quel est l\'opérateur manquant ?',
            alpha: 'Complétez la séquence de lettres suivante',
            matrix: 'Quel est l\'élément manquant dans la matrice ?',
            deduct: 'Si tous les {a} sont des {b}, et tous les {b} sont des {c}, est-ce que tous les {a} هستند des {c} ?'
        },
        difficulty: {
            title: 'Choisir le Niveau',
            easy: 'Facile',
            normal: 'Normal',
            hard: 'Difficile',
            impossible: 'Impossible (Mythique)',
            descEasy: 'Convient aux débutants ou au jeu décontracté',
            descNormal: 'Test d\'IQ équilibré standard',
            descHard: 'Puzzles complexes pour esprits vifs',
            descImpossible: 'Seulement pour le top 1% ! Tâches quasi impossibles'
        }
    },
    ja: {
        dir: 'ltr',
        title: 'マスターIQ',
        subtitle: '世界基準であなたの知的能力をテストする',
        feat1: '正確な論理的IQ分析',
        feat2: '無限の挑戦',
        feat3: '即座に詳細な結果を表示',
        startBtn: '今すぐテストを開始',
        question: '問題',
        resultTitle: '最終結果',
        iqLabel: '推定知能指数レベル：',
        correctLabel: '回答済み',
        timeLabel: '所要時間',
        restartBtn: 'もう一度受ける',
        shareBtn: '結果を共有',
        homeBtn: 'ホーム',
        highScoreLabel: 'ハイスコア:',
        rushBtn: 'ロジック・ラッシュ (Blitz)',
        rushTitle: 'ロジック・ラッシュ',
        rushDesc: '最短時間で最長の連勝を！一秒一秒が勝負です。',
        combo: 'コンボ:',
        gameOver: 'ラッシュ終了！',
        yourStreak: 'あなたの連勝:',
        bestStreak: '自己ベスト:',
        mathLabel: '数学的IQ',
        logicLabel: '論理的IQ',
        levels: { genius: '天才', superior: '非常に優秀', high: '平均以上', average: '平均的' },
        gen: {
            seq: '次の数列を完成させてください',
            arith: '次の計算結果は何ですか',
            logic: '{p1}が{p2}より背が高く、{p2}が{p3}より背が高い場合、最も背が高いのは誰ですか？',
            op: '不足している演算子は何ですか？',
            alpha: '次のアルファベットの続きを答えてください',
            matrix: 'マトリックスの欠けている要素は何ですか？',
            deduct: 'すべての{a}が{b}であり、すべての{b}が{c}である場合、すべての{a}は{c}ですか？'
        },
        difficulty: {
            title: '難易度を選択',
            easy: '初級',
            normal: '中級',
            hard: '上級',
            impossible: '不可能 (神話級)',
            descEasy: '初心者やカジュアルなプレイに最適',
            descNormal: '標準的でバランスの取れたIQテスト',
            descHard: '鋭い頭脳のための複雑なパズル',
            descImpossible: 'トップ1%のみ！ほぼ不可能な課題'
        }
    }
};

// Procedural Audio Engine
const AudioEngine = {
    ctx: null,
    init() {
        if (!this.ctx) this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    },
    play(freq, type = 'sine', duration = 0.1) {
        this.init();
        try {
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = type;
            osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
            gain.gain.setValueAtTime(0.1, this.ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + duration);
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start();
            osc.stop(this.ctx.currentTime + duration);
        } catch (e) { console.error("Audio error", e); }
    },
    correct() { this.play(880, 'sine', 0.2); if (navigator.vibrate) navigator.vibrate(50); },
    wrong() { this.play(220, 'triangle', 0.3); if (navigator.vibrate) navigator.vibrate([100, 50, 100]); },
    click() { this.play(440, 'sine', 0.05); }
};

// UI Elements & State
let currentLang = 'ar';
let currentQuestionIndex = 0;
let score = 0;
let timerInterval;
let timeLeft = 15 * 60;
let currentQuestionCategory = '';
let stats = { math: { correct: 0, total: 0 }, logic: { correct: 0, total: 0 } };
let isRushMode = false;
let rushStreak = 0;
let rushTimer;
let rushTimeLeft = 0;
let rushBest = localStorage.getItem('master_iq_rush_best') || 0;
let currentDifficulty = 'normal';
const difficultySettings = {
    easy: { time: 20 * 60, factor: 0.8 },
    normal: { time: 15 * 60, factor: 1.0 },
    hard: { time: 10 * 60, factor: 1.3 },
    impossible: { time: 5 * 60, factor: 1.8 }
};

const welcomeScreen = document.getElementById('welcome-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const leaderboardScreen = document.getElementById('leaderboard-screen');
const rushScreen = document.getElementById('rush-screen');
const difficultyScreen = document.getElementById('difficulty-screen');
const startBtnInit = document.getElementById('start-btn-init');
const startBtn = document.getElementById('start-btn');
const langMenuBtn = document.getElementById('lang-menu-btn');
const langDropdown = document.getElementById('lang-dropdown');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const progressBar = document.getElementById('progress-bar');
const timerText = document.getElementById('timer-text');


// Initial Load
document.addEventListener('DOMContentLoaded', () => {
    loadHighScore();
});

startBtnInit.addEventListener('click', () => { AudioEngine.click(); showDifficultySelection(); });
document.getElementById('start-quiz-btn').addEventListener('click', () => { AudioEngine.click(); startQuiz(); });
document.getElementById('diff-back-btn').addEventListener('click', () => { AudioEngine.click(); goHome(); });
langMenuBtn.addEventListener('click', () => { AudioEngine.click(); langDropdown.classList.toggle('hidden'); });
document.getElementById('home-btn').addEventListener('click', () => { AudioEngine.click(); goHome(); });
document.getElementById('quiz-back-btn').addEventListener('click', () => { AudioEngine.click(); goHome(); });
document.getElementById('ranking-btn').addEventListener('click', () => { AudioEngine.click(); showLeaderboard(); });
document.getElementById('leaderboard-back-btn').addEventListener('click', () => { AudioEngine.click(); goHome(); });
document.getElementById('rush-mode-btn').addEventListener('click', () => { AudioEngine.click(); startRushMode(); });
document.getElementById('rush-back-btn').addEventListener('click', () => { AudioEngine.click(); goHome(); });

document.querySelectorAll('.difficulty-card').forEach(card => {
    card.addEventListener('click', () => {
        AudioEngine.click();
        document.querySelectorAll('.difficulty-card').forEach(c => c.classList.remove('active'));
        card.classList.add('active');
        currentDifficulty = card.dataset.level;
    });
});

function showDifficultySelection() {
    [welcomeScreen, quizScreen, resultScreen, leaderboardScreen, rushScreen].forEach(s => s.classList.remove('active'));
    difficultyScreen.classList.add('active');
}

document.querySelectorAll('.lang-opt').forEach(opt => {
    opt.addEventListener('click', () => { AudioEngine.click(); setLanguage(opt.dataset.lang); });
});

function showLeaderboard() {
    [welcomeScreen, quizScreen, resultScreen].forEach(s => s.classList.remove('active'));
    leaderboardScreen.classList.add('active');
    updateLeaderboardUI();
}

function goHome() {
    resetQuizState();
    [quizScreen, resultScreen, leaderboardScreen, rushScreen].forEach(s => s.classList.remove('active'));
    welcomeScreen.classList.add('active');
}

function startRushMode() {
    isRushMode = true;
    rushStreak = 0;
    document.getElementById('rush-current-streak').innerText = '0';
    [welcomeScreen, quizScreen, resultScreen, leaderboardScreen].forEach(s => s.classList.remove('active'));
    setTimeout(() => {
        rushScreen.classList.add('active');
        loadRushQuestion();
    }, 500);
}

function loadRushQuestion() {
    const keys = Object.keys(generators);
    const data = generators[keys[Math.floor(Math.random() * keys.length)]]();
    const q = renderQuestionData(data, currentLang);

    const qText = document.getElementById('rush-question-text');
    qText.innerHTML = (q.extraHTML || "") + q.text + (q.isStroop ? `<br><span style="font-size: 3rem; color: ${q.color}; font-weight: 900; filter: drop-shadow(0 0 10px ${q.color})">${q.word}</span>` : "");

    const optionsContainer = document.getElementById('rush-options');
    optionsContainer.innerHTML = '';
    q.options.forEach((opt, index) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.innerText = opt;
        btn.addEventListener('click', () => selectRushOption(index, q.correct));
        optionsContainer.appendChild(btn);
    });

    startRushTimer();
}

function startRushTimer() {
    clearInterval(rushTimer);
    rushTimeLeft = 5.0;
    const clip = document.getElementById('rush-timer-clip');
    const text = document.getElementById('rush-time-text');

    rushTimer = setInterval(() => {
        rushTimeLeft -= 0.1;
        text.innerText = rushTimeLeft.toFixed(1);
        const dashOffset = (1 - (rushTimeLeft / 5.0)) * 220;
        clip.style.strokeDashoffset = dashOffset;

        if (rushTimeLeft <= 0) {
            clearInterval(rushTimer);
            endRush();
        }
    }, 100);
}

function selectRushOption(index, correctIdx) {
    if (index === correctIdx) {
        AudioEngine.correct();
        rushStreak++;
        document.getElementById('rush-current-streak').innerText = rushStreak;
        document.getElementById('rush-current-streak').classList.add('combo-pop');
        setTimeout(() => document.getElementById('rush-current-streak').classList.remove('combo-pop'), 300);
        loadRushQuestion();
    } else {
        AudioEngine.wrong();
        endRush();
    }
}

function endRush() {
    clearInterval(rushTimer);
    isRushMode = false;
    document.querySelector('.rush-card').classList.add('shake-anim');

    setTimeout(() => {
        document.querySelector('.rush-card').classList.remove('shake-anim');

        const isNewBest = rushStreak > rushBest;
        if (isNewBest) {
            localStorage.setItem('master_iq_rush_best', rushStreak);
            rushBest = rushStreak;
            loadHighScore(); // Update UI
        }

        // Show result overlay instead of alert
        const overlay = document.createElement('div');
        overlay.className = 'rush-overlay glass-card';
        overlay.innerHTML = `
            <h2>${i18n[currentLang].gameOver}</h2>
            <div class="rush-streak-results">
                <div class="stat"><span>${i18n[currentLang].yourStreak}</span> <strong>${rushStreak}</strong></div>
                ${isNewBest ? `<div class="new-best-badge">NEW BEST!</div>` : ""}
            </div>
            <button class="primary-btn" id="rush-restart-btn">${i18n[currentLang].restartBtn}</button>
            <button class="secondary-btn" id="rush-home-btn">${i18n[currentLang].homeBtn}</button>
        `;
        document.body.appendChild(overlay);

        document.getElementById('rush-restart-btn').addEventListener('click', () => {
            overlay.remove();
            startRushMode();
        });
        document.getElementById('rush-home-btn').addEventListener('click', () => {
            overlay.remove();
            goHome();
        });
    }, 600);
}

function resetQuizState() {
    clearInterval(timerInterval);
    currentQuestionIndex = 0;
    score = 0;
    timeLeft = 15 * 60;
    currentQuestionData = null;
    stats = { math: { correct: 0, total: 0 }, logic: { correct: 0, total: 0 } };
    timerText.innerText = "15:00";
}

function loadHighScore() {
    const high = localStorage.getItem('master_iq_highscore') || 0;
    if (high > 0) {
        const container = document.getElementById('high-score-container');
        if (container) container.style.display = 'flex';
        const valEl = document.getElementById('high-score-val');
        if (valEl) valEl.innerText = high;
    }

    // Rush Best
    const rb = localStorage.getItem('master_iq_rush_best') || 0;
    const rushBtn = document.getElementById('rush-mode-btn');
    if (rb > 0 && rushBtn) {
        let bestText = rushBtn.querySelector('.best-tag');
        if (!bestText) {
            bestText = document.createElement('span');
            bestText.className = 'best-tag';
            rushBtn.appendChild(bestText);
        }
        bestText.innerText = `Best: ${rb}`;
    }
}

function saveHighScore(iq) {
    const currentHigh = localStorage.getItem('master_iq_highscore') || 0;
    if (iq > currentHigh) {
        localStorage.setItem('master_iq_highscore', iq);
        loadHighScore();
    }
}

function setLanguage(lang) {
    currentLang = lang;
    const t = i18n[lang];

    // Update body direction and class
    document.body.className = t.dir;
    document.getElementById('current-lang-label').innerText = document.querySelector(`.lang-opt[data-lang="${lang}"]`).innerText;
    langDropdown.classList.add('hidden');

    // Update UI Texts (Batch update)
    const mapping = {
        'ui-title': t.title, 'ui-subtitle': t.subtitle, 'ui-feat-1': t.feat1,
        'ui-feat-2': t.feat2, 'ui-feat-3': t.feat3, 'ui-start-btn': t.startBtn,
        'ui-result-title': t.resultTitle, 'ui-iq-label': t.iqLabel,
        'ui-correct-label': t.correctLabel, 'ui-time-label': t.timeLabel,
        'ui-restart-btn': t.restartBtn, 'ui-high-score-label': t.highScoreLabel,
        'ui-math-label': t.mathLabel, 'ui-logic-label': t.logicLabel,
        'ui-home-btn': t.homeBtn, 'ui-home-btn-quiz': t.homeBtn,
        'ui-ranking-btn': t.rankingBtn, 'ui-leaderboard-title': t.leaderboardTitle,
        'ui-score-header': t.scoreHeader, 'ui-date-header': t.dateHeader,
        'ui-back-from-leaderboard': t.homeBtn,
        'ui-rush-btn': t.rushBtn,
        'ui-combo-label': t.combo,
        'ui-back-from-rush': t.homeBtn,
        'ui-difficulty-title': t.difficulty.title,
        'ui-diff-easy': t.difficulty.easy,
        'ui-diff-desc-easy': t.difficulty.descEasy,
        'ui-diff-normal': t.difficulty.normal,
        'ui-diff-desc-normal': t.difficulty.descNormal,
        'ui-diff-hard': t.difficulty.hard,
        'ui-diff-desc-hard': t.difficulty.descHard,
        'ui-diff-impossible': t.difficulty.impossible,
        'ui-diff-desc-impossible': t.difficulty.descImpossible,
        'ui-start-btn-final': t.startBtn
    };
    Object.keys(mapping).forEach(id => {
        const el = document.getElementById(id);
        if (el) el.innerText = mapping[id];
    });

    const shareBtnSpan = document.querySelector('#share-btn span');
    if (shareBtnSpan) shareBtnSpan.innerText = t.shareBtn;

    const homeBtnLabel = document.getElementById('ui-home-btn');
    if (homeBtnLabel) homeBtnLabel.innerText = t.homeBtn;

    const backBtn = document.getElementById('quiz-back-btn');
    if (backBtn) backBtn.title = t.homeBtn;

    if (quizScreen.classList.contains('active')) loadQuestion(currentQuestionData);
}

// Procedural Generation Logic (Refactored to separate data from rendering)
let currentQuestionData = null;

const generators = {
    mathSequence: () => {
        let sequence = [];
        let nextVal;

        if (currentDifficulty === 'impossible') {
            const type = Math.random();
            if (type < 0.34) { // Prime-Step Series (Differences are primes)
                const primes = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29];
                let val = Math.floor(Math.random() * 20) + 1;
                sequence = [val];
                const startIdx = Math.floor(Math.random() * 5);
                for (let i = 0; i < 3; i++) {
                    val += primes[startIdx + i];
                    sequence.push(val);
                }
                nextVal = val + primes[startIdx + 3];
            } else if (type < 0.67) { // Recursive: x_n = (x_{n-1} * 2) - n
                let val = Math.floor(Math.random() * 5) + 2;
                sequence = [val];
                for (let i = 1; i < 4; i++) {
                    val = (val * 2) - i;
                    sequence.push(val);
                }
                nextVal = (val * 2) - 4;
            } else { // Multi-layer Fibonacci (a, b, c, a+b+c)
                let a = Math.floor(Math.random() * 3) + 1;
                let b = Math.floor(Math.random() * 3) + 1;
                let c = Math.floor(Math.random() * 3) + 1;
                sequence = [a, b, c, a + b + c];
                nextVal = b + c + sequence[3];
            }
        } else {
            let maxStart = 10, maxStep = 5;
            if (currentDifficulty === 'hard') { maxStart = 50; maxStep = 10; }
            const start = Math.floor(Math.random() * maxStart) + 1;
            const step = Math.floor(Math.random() * maxStep) + 2;
            const type = Math.random() > 0.5 ? 'add' : 'mul';
            for (let i = 0; i < 4; i++) {
                sequence.push(type === 'add' ? start + (i * step) : start * Math.pow(step, i));
            }
            nextVal = type === 'add' ? start + (4 * step) : start * Math.pow(step, 4);
        }

        const options = [nextVal, nextVal + 2, nextVal - 2, nextVal * 2].sort(() => Math.random() - 0.5);
        return { type: 'mathSequence', sequence, nextVal, options, correctIdx: options.indexOf(nextVal) };
    },
    arithmetic: () => {
        let result, expression;

        if (currentDifficulty === 'impossible') {
            // ((A * B) - C) / D
            let d = Math.floor(Math.random() * 5) + 2;
            let res = Math.floor(Math.random() * 20) + 5;
            let c = Math.floor(Math.random() * 10) + 2;
            // Solve for A*B: (A*B - C) = res * d  => A*B = res*d + c
            let targetAB = (res * d) + c;
            // Find factors of targetAB or fallback
            let a = 1, b = targetAB;
            for (let i = 2; i <= Math.sqrt(targetAB); i++) {
                if (targetAB % i === 0) { a = i; b = targetAB / i; break; }
            }
            expression = `((${a} * ${b}) - ${c}) / ${d}`;
            result = res;
        } else {
            let maxVal = 50;
            if (currentDifficulty === 'hard') maxVal = 200;
            let a = Math.floor(Math.random() * maxVal) + 10;
            let b = Math.floor(Math.random() * maxVal) + 10;
            const op = Math.random() > 0.5 ? '+' : '-';
            result = op === '+' ? a + b : a - b;
            expression = `${a} ${op} ${b}`;
        }

        const options = [result, result + 1, result + 5, result - 5].sort(() => Math.random() - 0.5);
        return { type: 'arithmetic', expression, result, options, correctIdx: options.indexOf(result) };
    },
    comparison: () => {
        const namesEN = ["Alex", "John", "Ben"];
        const namesAR = ["أحمد", "خالد", "عمر"];
        const shuffledIdx = [0, 1, 2].sort(() => Math.random() - 0.5);
        const optionsIdx = [0, 1, 2].sort(() => Math.random() - 0.5);
        return { type: 'comparison', namesEN, namesAR, shuffledIdx, optionsIdx };
    },
    stroop: () => {
        const colors = [
            { name: { ar: 'أحمر', en: 'RED', tr: 'KIRMIZI', zh: '红色', de: 'ROT', fr: 'ROUGE', ja: '赤' }, val: '#ef4444' },
            { name: { ar: 'أزرق', en: 'BLUE', tr: 'MAVİ', zh: '蓝色', de: 'BLAU', fr: 'BLEU', ja: '青' }, val: '#3b82f6' },
            { name: { ar: 'أخضر', en: 'GREEN', tr: 'YEŞİL', zh: '绿色', de: 'GRÜN', fr: 'VERT', ja: '緑' }, val: '#10b981' },
            { name: { ar: 'أصفر', en: 'YELLOW', tr: 'SARI', zh: '黄色', de: 'GELB', fr: 'JAUNE', ja: '黄' }, val: '#f59e0b' },
            { name: { ar: 'أرجواني', en: 'PURPLE', tr: 'MOR', zh: '紫色', de: 'LILA', fr: 'VIOLET', ja: '紫' }, val: '#8b5cf6' }
        ];
        const c1 = colors[Math.floor(Math.random() * colors.length)];
        const c2 = colors[Math.floor(Math.random() * colors.length)];
        const mode = Math.random() > 0.5 ? 'color' : 'word';
        const questionAR = mode === 'color' ? 'ما هو لون الخط؟' : 'ما هي الكلمة المكتوبة؟';
        const questionEN = mode === 'color' ? 'What is the color?' : 'What is the word?';
        const options = colors.map(c => c.name);
        const correctIdx = mode === 'color' ? colors.indexOf(c2) : colors.indexOf(c1);
        return { type: 'stroop', word: c1.name, color: c2.val, mode, questionAR, questionEN, options, correctIdx };
    },
    missingOperator: () => {
        const ops = [
            { sign: '+', func: (a, b) => a + b },
            { sign: '-', func: (a, b) => a - b },
            { sign: '*', func: (a, b) => a * b },
            { sign: '/', func: (a, b) => Math.floor(a / b) }
        ];
        const a = Math.floor(Math.random() * 12) + 2;
        const b = Math.floor(Math.random() * 10) + 2;
        const op = ops[Math.floor(Math.random() * ops.length)];
        const res = op.func(a, b);
        const options = ops.map(o => o.sign);
        return { type: 'missingOperator', a, b, res, options, correctIdx: options.indexOf(op.sign) };
    },
    letterSeries: () => {
        const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
        let start = Math.floor(Math.random() * 10);
        let step = Math.floor(Math.random() * 3) + 1;

        if (currentDifficulty === 'impossible') {
            start = Math.floor(Math.random() * 5);
            step = Math.floor(Math.random() * 5) + 3; // Large jumps
        }

        const sequence = [];
        for (let i = 0; i < 4; i++) sequence.push(alphabet[start + (i * step)]);
        const nextLetterIdx = start + (4 * step);
        const nextLetter = alphabet[nextLetterIdx % 26]; // Wrap around for impossible
        const options = [nextLetter, alphabet[(nextLetterIdx + 1) % 26], alphabet[(nextLetterIdx - 1 + 26) % 26], 'Z'].sort();
        return { type: 'letterSeries', sequence, options, correctIdx: options.indexOf(nextLetter) };
    },
    spatialMatrix: () => {
        const sets = [
            ['🍎', '🍊', '🍌'], ['🐶', '🐱', '🐭'], ['🚗', '🚲', '✈️'], ['🔴', '🔵', '🟢'], ['☀️', '🌙', '⭐'],
            ['🔺', '🟦', '🟡'], ['♠️', '♥️', '♣️'], ['🔒', '🔑', '🔓'], ['🍔', '🍕', '🌮'], ['🎹', '🎸', '🥁']
        ];
        const set = sets[Math.floor(Math.random() * sets.length)];
        let matrix;
        let correctIdx;

        if (currentDifficulty === 'impossible') {
            // Rule 1: Row rotation
            // Rule 2: Column substitution (offset)
            // Result: matrix[i][j] = set[(i + j + (some constant)) % 3]
            const offset = Math.floor(Math.random() * 3);
            matrix = [
                [set[offset % 3], set[(offset + 1) % 3], set[(offset + 2) % 3]],
                [set[(offset + 1) % 3], set[(offset + 2) % 3], set[offset % 3]],
                [set[(offset + 2) % 3], set[offset % 3], '?']
            ];
            correctIdx = (offset + 1) % 3;
        } else if (currentDifficulty === 'hard') {
            matrix = [
                [set[0], set[1], set[2]],
                [set[1], set[2], set[0]],
                [set[2], set[0], '?']
            ];
            correctIdx = 1;
        } else {
            matrix = [
                [set[0], set[1], set[2]],
                [set[0], set[1], set[2]],
                [set[0], set[1], '?']
            ];
            correctIdx = 2;
        }

        const options = [...set, '❓'].sort(() => Math.random() - 0.5);
        return { type: 'spatialMatrix', matrix, options, correctIdx: options.indexOf(set[correctIdx]) };
    },
    advancedDeduction: () => {
        const categories = [
            { ar: ['القطط', 'الحيوانات', 'الكائنات'], en: ['Cats', 'Animals', 'Creatures'] },
            { ar: ['المربعات', 'الأشكال', 'الرسومات'], en: ['Squares', 'Shapes', 'Drawings'] },
            { ar: ['الأشجار', 'النباتات', 'الكائنات الحية'], en: ['Trees', 'Plants', 'Living things'] },
            { ar: ['السيارات', 'المركبات', 'الآلات'], en: ['Cars', 'Vehicles', 'Machines'] }
        ];
        const cat = categories[Math.floor(Math.random() * categories.length)];
        let qAR, qEN, correctIdx;

        if (currentDifficulty === 'impossible') {
            const variant = Math.random();
            if (variant < 0.34) { // Triple Negation
                qAR = `إذا لم يكن من غير الصحيح أن كل ${cat.ar[0]} ليست ${cat.ar[1]}، فهل ${cat.ar[0]} هي ${cat.ar[1]}؟`;
                qEN = `If it is not untrue that all ${cat.en[0]} are not ${cat.en[1]}, are ${cat.en[0]} indeed ${cat.en[1]}?`;
                correctIdx = 1; // No (not untrue = true, true that they ARE NOT = No)
            } else if (variant < 0.67) { // Exclusive categories
                qAR = `إذا كان كل "أ" هو "ب"، وكل "ج" هو ليس "ب"، فهل من المستحيل أن يكون "أ" هو "ج"؟`;
                qEN = `If all A are B, and all C are not B, is it impossible for any A to be C?`;
                correctIdx = 0; // Yes (Impossible)
            } else { // Modal logic
                qAR = `إذا كان "بعض" ${cat.ar[0]} هي ${cat.ar[1]}، و"لا شيء" من ${cat.ar[1]} هو ${cat.ar[2]}، فهل بالضرورة "بعض" ${cat.ar[0]} "ليست" ${cat.ar[2]}؟`;
                qEN = `If "some" ${cat.en[0]} are ${cat.en[1]}, and "none" of ${cat.en[1]} are ${cat.en[2]}, is it necessarily true that "some" ${cat.en[0]} are "not" ${cat.en[2]}?`;
                correctIdx = 0; // Yes (The some A that are B are not C)
            }
        } else {
            qAR = `إذا كان كل ${cat.ar[0]} هو ${cat.ar[1]}، وكل ${cat.ar[1]} هو ${cat.ar[2]}، فهل كل ${cat.ar[0]} هو ${cat.ar[2]}؟`;
            qEN = `If all ${cat.en[0]} are ${cat.en[1]}, and all ${cat.en[1]} are ${cat.en[2]}, are all ${cat.en[0]} therefore ${cat.en[2]}?`;
            correctIdx = 0; // Yes
        }

        const choices = [{ ar: 'نعم', en: 'Yes' }, { ar: 'لا', en: 'No' }];
        return { type: 'deduction', qAR, qEN, options: choices, correctIdx };
    }
};

function renderQuestionData(data, lang) {
    const t = i18n[lang];
    if (data.type === 'mathSequence') {
        currentQuestionCategory = 'math';
        return {
            text: `${t.gen.seq}: ${data.sequence.join(', ')}, ...`,
            options: data.options.map(String),
            correct: data.correctIdx
        };
    } else if (data.type === 'arithmetic') {
        currentQuestionCategory = 'math';
        return {
            text: `${t.gen.arith}: ${data.expression} = ?`,
            options: data.options.map(String),
            correct: data.correctIdx
        };
    } else if (data.type === 'comparison') {
        currentQuestionCategory = 'logic';
        const names = lang === 'ar' ? data.namesAR : data.namesEN;
        const p1 = names[data.shuffledIdx[0]], p2 = names[data.shuffledIdx[1]], p3 = names[data.shuffledIdx[2]];
        const text = t.gen.logic.split('{p1}').join(p1).split('{p2}').join(p2).split('{p3}').join(p3);
        const options = data.optionsIdx.map(i => names[i]);
        return { text, options, correct: options.indexOf(p1) };
    } else if (data.type === 'stroop') {
        const text = lang === 'ar' ? data.questionAR : data.questionEN;
        return {
            text: text,
            word: data.word[lang],
            color: data.color,
            options: data.options.map(o => o[lang]),
            correct: data.correctIdx,
            isStroop: true
        };
    } else if (data.type === 'missingOperator') {
        currentQuestionCategory = 'math';
        return {
            text: `${t.gen.op}: ${data.a} ? ${data.b} = ${data.res}`,
            options: data.options,
            correct: data.correctIdx
        };
    } else if (data.type === 'letterSeries') {
        currentQuestionCategory = 'logic';
        return {
            text: `${t.gen.alpha}: ${data.sequence.join(', ')}, ...`,
            options: data.options,
            correct: data.correctIdx
        };
    } else if (data.type === 'spatialMatrix') {
        currentQuestionCategory = 'logic';
        const matrixHTML = data.matrix.map(row => `<div class="matrix-row">${row.join(' ')}</div>`).join('');
        return {
            text: t.gen.matrix,
            extraHTML: `<div class="spatial-matrix">${matrixHTML}</div>`,
            options: data.options,
            correct: data.correctIdx
        };
    } else if (data.type === 'deduction') {
        currentQuestionCategory = 'logic';
        const text = lang === 'ar' ? data.qAR : data.qEN;
        return {
            text: text,
            options: data.options.map(o => lang === 'ar' ? o.ar : o.en),
            correct: data.correctIdx
        };
    }
}


function startQuiz() {
    [welcomeScreen, resultScreen, leaderboardScreen, rushScreen, difficultyScreen].forEach(s => s.classList.remove('active'));
    const config = difficultySettings[currentDifficulty];
    timeLeft = config.time;
    setTimeout(() => {
        quizScreen.classList.add('active');
        loadQuestion(); // Generate first question
        startTimer();
    }, 500);
}

function loadQuestion(existingData = null) {
    if (!existingData) {
        const keys = Object.keys(generators);
        currentQuestionData = generators[keys[Math.floor(Math.random() * keys.length)]]();
    } else {
        currentQuestionData = existingData;
    }

    const q = renderQuestionData(currentQuestionData, currentLang);
    questionText.innerHTML = (q.extraHTML || "") + q.text;
    document.getElementById('question-count').innerText = `${i18n[currentLang].question} ${currentQuestionIndex + 1}`;

    const progressPercent = Math.min(((currentQuestionIndex + 1) / 30) * 100, 100);
    progressBar.style.width = `${progressPercent}%`;

    optionsContainer.innerHTML = '';
    q.options.forEach((opt, index) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.innerText = opt;
        btn.addEventListener('click', () => selectOption(index, q.correct));
        optionsContainer.appendChild(btn);
    });
}

function selectOption(index, correctIdx) {
    stats[currentQuestionCategory].total++;
    if (index === correctIdx) {
        score++;
        stats[currentQuestionCategory].correct++;
        AudioEngine.correct();
    } else {
        AudioEngine.wrong();
    }
    currentQuestionIndex++;
    if (currentQuestionIndex >= 30) {
        endQuiz();
    } else {
        loadQuestion();
    }
}

function endQuiz() {
    clearInterval(timerInterval);
    quizScreen.classList.remove('active');
    const ratio = Math.min(score / 30, 2.0);
    const difficultyFactor = difficultySettings[currentDifficulty].factor;
    let iq = Math.round((70 + (ratio * 65)) * difficultyFactor);

    saveScore(iq);

    let level = i18n[currentLang].levels.average;
    if (iq > 125) level = i18n[currentLang].levels.genius;
    else if (iq > 115) level = i18n[currentLang].levels.superior;
    else if (iq > 105) level = i18n[currentLang].levels.high;

    saveHighScore(iq);

    setTimeout(() => {
        resultScreen.classList.add('active');
        document.getElementById('iq-score').innerText = iq;
        document.getElementById('iq-level').innerText = level;
        document.getElementById('correct-answers').innerText = score;

        const spent = (15 * 60) - timeLeft;
        document.getElementById('time-taken').innerText = `${Math.floor(spent / 60)}:${(spent % 60).toString().padStart(2, '0')}`;

        // Show category stats
        const mathPerc = stats.math.total > 0 ? Math.round((stats.math.correct / stats.math.total) * 100) : 0;
        const logicPerc = stats.logic.total > 0 ? Math.round((stats.logic.correct / stats.logic.total) * 100) : 0;

        document.getElementById('math-stat').innerText = `${mathPerc}%`;
        document.getElementById('math-bar').style.width = `${mathPerc}%`;
        document.getElementById('logic-stat').innerText = `${logicPerc}%`;
        document.getElementById('logic-bar').style.width = `${logicPerc}%`;
    }, 500);
}

function saveScore(iq) {
    let leaderboard = JSON.parse(localStorage.getItem('master_iq_leaderboard') || '[]');
    const newEntry = {
        score: iq,
        difficulty: currentDifficulty,
        date: new Date().toLocaleDateString(currentLang === 'ar' ? 'ar-EG' : 'en-US', {
            year: 'numeric', month: 'short', day: 'numeric'
        })
    };
    leaderboard.push(newEntry);
    leaderboard.sort((a, b) => b.score - a.score);
    leaderboard = leaderboard.slice(0, 10);
    localStorage.setItem('master_iq_leaderboard', JSON.stringify(leaderboard));

    const high = localStorage.getItem('master_iq_highscore') || 0;
    if (iq > high) {
        localStorage.setItem('master_iq_highscore', iq);
        loadHighScore();
    }
}

function updateLeaderboardUI() {
    const leaderboard = JSON.parse(localStorage.getItem('master_iq_leaderboard') || '[]');
    const body = document.getElementById('leaderboard-body');
    body.innerHTML = '';

    if (leaderboard.length === 0) {
        body.innerHTML = `<tr><td colspan="3" style="padding: 40px; color: var(--text-muted);">لا توجد نتائج مسجلة بعد</td></tr>`;
        return;
    }

    leaderboard.forEach((entry, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${index + 1}</td>
            <td style="font-weight: bold; color: var(--primary-glow);">
                ${entry.score}
                <div style="font-size: 0.6rem; opacity: 0.7; color: var(--text-muted);">${entry.difficulty || 'normal'}</div>
            </td>
            <td style="font-size: 0.85rem; color: var(--text-muted);">${entry.date}</td>
        `;
        body.appendChild(row);
    });
}

function startTimer() {
    timerInterval = setInterval(() => {
        timeLeft--;
        const mins = Math.floor(timeLeft / 60);
        const secs = timeLeft % 60;
        timerText.innerText = `${mins}:${secs.toString().padStart(2, '0')}`;
        if (timeLeft <= 0) endQuiz();
    }, 1000);
}

document.getElementById('restart-btn').addEventListener('click', () => { AudioEngine.click(); location.reload(); });
setLanguage('ar'); // Initial load
