// クイズデータ：問題文・選択肢・正答・解説・参考文献
const quizData = [
  {
    id: 1,
    title: "第1問：PSVTの初期対応",
    question: "血行動態が安定している発作性上室性頻拍（PSVT）の初期対応として最も適切なのはどれか。",
    choices: [
      "直ちに電気的カルディオバージョン",
      "アデノシン（ATP）の静注",
      "リドカインの静注",
      "アミオダロンの持続静注"
    ],
    correctIndex: 1, // 0スタートなので「2)」が正解
    explanation:
      "血行動態が安定している狭QRS頻拍では、まず迷走神経刺激（修正バルサルバ法など）を試み、それで改善しなければアデノシン（ATP）静注が第一選択となります。電気的カルディオバージョンは血行動態不安定例で選択されます。",
    references:
      "主要参考文献: 2019 ESC Guidelines for the management of supraventricular tachycardia; Page RL et al. Circulation. 2015."
  },
  {
    id: 2,
    title: "第2問：CARTの目的",
    question: "肝硬変患者に対するCART（Cell-free and Concentrated Ascites Reinfusion Therapy）の目的として最も適切なのはどれか。",
    choices: [
      "腹水を抜去し、そのまま廃棄して体重を減らす",
      "腹水中のアルブミン等の蛋白成分を濃縮し再静注することで循環動態と栄養状態を保つ",
      "腹水をエタノール処理して抗腫瘍効果を得る",
      "腹水を透析液として利用して腎機能を改善する"
    ],
    correctIndex: 1,
    explanation:
      "CARTは腹水から細胞成分を除去し、アルブミンなどの蛋白を濃縮して再静注することで、除水と循環血液量・栄養状態の維持を両立させる治療です。単純穿刺のみでは循環血液量低下や腎機能悪化を来しうるため、CARTが選択されることがあります。",
    references:
      "主要参考文献: Yamada S et al. Ther Apher Dial. 2015; Goto T et al. Hepatol Res. 2003; 日本肝臓学会 肝硬変診療ガイドライン."
  },
  {
    id: 3,
    title: "第3問：バンコマイシン AUC/MIC",
    question: "重症MRSA感染症に対するバンコマイシン治療のAUC/MIC目標として最も適切なのはどれか（MIC=1 mg/Lとする）。",
    choices: [
      "50〜100",
      "200〜300",
      "400〜600",
      "800以上"
    ],
    correctIndex: 2,
    explanation:
      "重症MRSA感染症では、現在はトラフ値ではなくAUC/MICによる管理が推奨されており、AUC24/MIC 400〜600（MIC=1 mg/L）が目標とされています。これにより有効性と腎毒性リスクのバランスを取ることができます。",
    references:
      "主要参考文献: Rybak MJ et al. ASHP/IDSA/PIDS/SIDP Consensus Guidelines 2020; Patel N et al. Clin Infect Dis. 2011."
  },
  {
    id: 4,
    title: "第4問：PCP（ニューモシスチス肺炎）の治療",
    question: "非HIV患者のPCP（Pneumocystis pneumonia）が疑われる場合、治療方針として最も適切なのはどれか。",
    choices: [
      "β-D-グルカンやPCR結果が揃うまで治療開始を待つ",
      "TMP/SMXを早期に治療量で開始し、ステロイド併用はHIV例とは区別して慎重に判断する",
      "画像が非典型な場合はPCPの可能性が低いため治療量は不要である",
      "軽症PCPではマクロライド系抗菌薬が第一選択となる"
    ],
    correctIndex: 1,
    explanation:
      "非HIV-PCPは進行が速く予後不良であり、β-D-グルカンやPCR結果を待つことで治療開始が遅れると死亡率が上昇します。PCPが疑われればTMP/SMXを治療量で早期に開始することが重要です。HIV-PCPでは低酸素例でステロイド併用に明確な予後改善効果がありますが、非HIV-PCPではRCTを含め有用性ははっきりせず、routine併用は推奨されません。ステロイドは症例ごとに慎重に検討します。マクロライドはPCPには無効です。",
    references:
      "主要参考文献: NIH/CDC/IDSA OI Guidelines; Lemiale V et al. JAMA. 2025; Roux A et al. Clin Infect Dis. 2014; Thomas CF, Limper AH. N Engl J Med. 2004; Tasaka S. Respir Investig. 2018."
  },
  {
    id: 5,
    title: "第5問：HLHの典型像",
    question: "HLH（血球貪食症候群）の典型所見として誤っているものはどれか。",
    choices: [
      "持続する発熱",
      "脾腫",
      "汎血球減少",
      "高度の好中球増多"
    ],
    correctIndex: 3,
    explanation:
      "HLHでは発熱、脾腫、2系統以上の血球減少、高フェリチン血症、高トリグリセリド血症または低フィブリノーゲン血症、sIL-2R上昇などが特徴です。典型像は汎血球減少であり、“高度の好中球増多”はむしろ通常の細菌感染症に近いパターンで、HLHの特徴とは言えません。",
    references:
      "主要参考文献: Henter JI et al. Pediatr Blood Cancer. 2007 (HLH-2004 criteria); Jordan MB et al. Nat Rev Dis Primers. 2019."
  }
];

// DOMにクイズを描画
function renderQuiz() {
  const quizContainer = document.getElementById("quiz");
  quizContainer.innerHTML = "";

  quizData.forEach((q, qi) => {
    const card = document.createElement("div");
    card.className = "question-card";

    const titleEl = document.createElement("div");
    titleEl.className = "question-title";
    titleEl.textContent = q.title;

    const textEl = document.createElement("div");
    textEl.className = "question-text";
    textEl.textContent = q.question;

    const choicesEl = document.createElement("div");
    choicesEl.className = "choices";

    q.choices.forEach((choice, ci) => {
      const label = document.createElement("label");
      label.className = "choice-label";

      const input = document.createElement("input");
      input.type = "radio";
      input.name = `q${qi}`;
      input.value = ci;

      label.appendChild(input);
      label.appendChild(document.createTextNode(` ${ci + 1}) ${choice}`));
      choicesEl.appendChild(label);
    });

    const explanationEl = document.createElement("div");
    explanationEl.id = `exp-q${qi}`;
    explanationEl.className = "explanation";
    explanationEl.style.display = "none";

    card.appendChild(titleEl);
    card.appendChild(textEl);
    card.appendChild(choicesEl);
    card.appendChild(explanationEl);

    quizContainer.appendChild(card);
  });
}

// 採点処理
function gradeQuiz() {
  let score = 0;
  let answeredCount = 0;

  quizData.forEach((q, qi) => {
    const selected = document.querySelector(`input[name="q${qi}"]:checked`);
    const explanationEl = document.getElementById(`exp-q${qi}`);

    if (!selected) {
      explanationEl.style.display = "block";
      explanationEl.className = "explanation incorrect";
      explanationEl.innerHTML =
        `<div class="explanation-title">未回答です。</div>` +
        `<div>正解：${q.correctIndex + 1}) ${q.choices[q.correctIndex]}</div>` +
        `<div>${q.explanation}</div>` +
        `<div class="references">${q.references}</div>`;
      return;
    }

    answeredCount++;

    const answerIndex = Number(selected.value);
    const isCorrect = answerIndex === q.correctIndex;
    if (isCorrect) score++;

    explanationEl.style.display = "block";
    explanationEl.className = "explanation " + (isCorrect ? "correct" : "incorrect");

    explanationEl.innerHTML =
      `<div class="explanation-title">${isCorrect ? "正解です。" : "不正解です。"}</div>` +
      `<div>あなたの回答：${answerIndex + 1}) ${q.choices[answerIndex]}</div>` +
      `<div>正解：${q.correctIndex + 1}) ${q.choices[q.correctIndex]}</div>` +
      `<div>${q.explanation}</div>` +
      `<div class="references">${q.references}</div>`;
  });

  const scoreArea = document.getElementById("scoreArea");
  scoreArea.textContent = `スコア：${score} / ${quizData.length}問（回答済み ${answeredCount}問）`;
}

// 初期化
window.addEventListener("DOMContentLoaded", () => {
  renderQuiz();
  const submitBtn = document.getElementById("submitBtn");
  submitBtn.addEventListener("click", gradeQuiz);
});
