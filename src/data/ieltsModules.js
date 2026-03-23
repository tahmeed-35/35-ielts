// ─── IELTS Modules — merged with expert.json + extended question types ──────
// Expert data verified as legitimate IDP/Cambridge-aligned IELTS content.

export const ieltsModules = [
  {
    id: "listening",
    title: "Listening",
    icon: "🎧",
    duration: "30 minutes",
    totalQuestions: 40,
    sections: 4,
    questionsPerSection: 10,
    color: "#DC2626",
    description: "4 recorded sections with 10 questions each. Audio plays ONCE — no second chances.",
    questionTypes: [
      {
        type: "Multiple Choice",
        whatItTests: "Ability to catch specific details, opinions, and attitudes from spoken English under one-time playback pressure. Not memorising words — real-time understanding while spotting distractors that sound right but are wrong.",
        timingStrategy: "Use the 30-second pause before each recording to read every question and option thoroughly. Answer instantly during the audio and never go back — if you miss one, guess and stay locked into the speaker's pace.",
        stepByStep: [
          "In the pause, read the stem and all options, underlining keywords plus likely distractors.",
          "Predict how the ideas might be paraphrased.",
          "Listen for paraphrases, not exact words.",
          "Cross off options as soon as you hear contradictions.",
          "Choose and note your answer immediately."
        ],
        tricks: [
          "Read the options before the stem — this shows exactly what the examiner is testing (fact, number, opinion).",
          "Underline keywords, but circle the traps too.",
          "The correct answer almost always comes right after a very similar-sounding distractor — listen through the whole sentence before deciding."
        ],
        tips: [
          "Predict synonyms for every single option before the audio starts.",
          "Keep quick mental notes of numbers and dates.",
          "Listen to the speaker's tone — it often separates facts from opinions."
        ],
        commonMistakes: [
          "Missing distractors — students stop at the first keyword they recognise instead of waiting for the full idea. The speaker frequently says something tempting then corrects it.",
          "Mis-matching synonyms — IELTS deliberately paraphrases to test real comprehension. Literal thinkers stay stuck below Band 7."
        ],
        strategy: "Train yourself to hunt exclusively for paraphrases, never exact wording. Combine ruthless prediction with instant elimination."
      },
      {
        type: "Matching",
        whatItTests: "Ability to connect spoken ideas to a list of options while following the exact flow of the conversation. Tracks multiple speakers or topics without losing the sequence.",
        timingStrategy: "Read every statement or option thoroughly in the pre-listening pause. Match as the audio plays — never jump ahead or back.",
        stepByStep: [
          "Read all options first and paraphrase each in your own words.",
          "Identify the key idea in every statement.",
          "Listen in the exact order the ideas appear.",
          "Note the match the moment you hear the paraphrase.",
          "Use elimination for anything left at the end."
        ],
        tricks: [
          "Options always appear in the same order as the audio — stay strictly sequential and you will never get lost.",
          "Rephrase every statement yourself so your ear is ready for the paraphrase.",
          "Use elimination for remaining options at the end."
        ],
        tips: [
          "Matches happen in audio order — never skip statements.",
          "If one is unclear, leave it and return via elimination.",
          "Focus on the speaker's key ideas, not isolated keywords."
        ],
        commonMistakes: [
          "Skipping statements creates total chaos — the audio is strictly linear. Students who jump around lose the thread and end up with multiple wrong matches.",
          "Matching based on a single keyword rather than the full meaning."
        ],
        strategy: "Read everything first, then locate paraphrases in strict audio order. This systematic flow turns Matching from stressful to automatic."
      },
      {
        type: "Plan / Map / Diagram Labelling",
        whatItTests: "Ability to follow spatial descriptions in real time and link directions/positions to a visual.",
        timingStrategy: "Study the visual during the pause — note compass directions and landmarks. Then follow the speaker's route in real-time and fill labels as you go.",
        stepByStep: [
          "Orient yourself on the map — note North, entrance, key landmarks.",
          "Label what you already know from the visual.",
          "Follow the speaker's route direction-by-direction.",
          "Write answers immediately — don't wait.",
          "Check spelling during the transfer time."
        ],
        tricks: [
          "The speaker gives the answer AFTER the location clue — stay one step ahead.",
          "Key direction words: opposite, adjacent, next to, between, facing, beyond.",
          "Pre-label known items to reduce cognitive load during audio."
        ],
        tips: [
          "Study the visual BEFORE audio starts — the 30-second pause is your edge.",
          "Write first letter of options next to map labels to save time.",
          "Confirm answers during the 10-minute transfer time."
        ],
        commonMistakes: [
          "Not orienting yourself on the map before audio starts — candidates who are still getting their bearings as the audio plays miss the first two answers.",
          "Confusing left/right when the map is rotated or the speaker references it from a different perspective."
        ],
        strategy: "Orient → label known items → follow speaker's path step-by-step → fill blanks → verify during transfer time."
      },
      {
        type: "Note / Form / Table Completion",
        whatItTests: "Ability to capture specific data directly from speech — names, numbers, addresses, times, categories.",
        timingStrategy: "Read headers and column titles before the audio to predict answer types (name, number, date). Answers come in order — don't skip ahead.",
        stepByStep: [
          "Read the form structure and identify what type of answer is needed for each gap.",
          "Predict the answer type (number, name, category, date).",
          "Listen and write exactly what you hear.",
          "Check the word limit — 'NO MORE THAN TWO WORDS AND/OR A NUMBER'.",
          "Verify spelling during the transfer time."
        ],
        tricks: [
          "Hyphenated words count as one word — 'part-time' is one word.",
          "The speaker often spells out proper nouns — be ready to write fast.",
          "Numbers are often spoken twice — if you miss the first, catch the second."
        ],
        tips: [
          "Check the word limit before writing — adding an extra article will cost you the mark.",
          "Spell numbers and dates correctly.",
          "Listen for 'correction' language: 'actually', 'sorry, I mean' — the second version is the answer."
        ],
        commonMistakes: [
          "Exceeding the word limit by adding 'the' or 'a' — this nullifies a correct answer.",
          "Misspelling proper nouns — candidates lose easy marks on names and places they clearly understood."
        ],
        strategy: "Analyse the form → predict answer types → write exactly what you hear → verify word count and spelling."
      },
      {
        type: "Sentence Completion",
        whatItTests: "Whether you can extract specific information from speech and fit it grammatically into a sentence.",
        timingStrategy: "Read the incomplete sentence and predict the grammar type needed (noun, verb, adjective). The answer completes the meaning, not just the grammar.",
        stepByStep: [
          "Read each sentence and identify the missing word type.",
          "Predict what kind of information is missing.",
          "Listen for the paraphrase of the sentence keywords.",
          "Write the answer using the exact words from the audio.",
          "Check the completed sentence reads grammatically."
        ],
        tricks: [
          "The missing word type tells you what to listen for — if the gap is after a verb, expect a noun phrase.",
          "Signpost words alert you that the answer is coming: 'The key thing is…', 'The main reason is…'",
          "Answers follow strict audio order — never write an answer for question 5 while still on question 3."
        ],
        tips: [
          "Keep answers concise — match the word limit strictly.",
          "Check grammatical agreement: singular vs plural, verb tense.",
          "Listen for emphasis — speakers often stress the answer."
        ],
        commonMistakes: [
          "Writing more words than allowed when the answer technically fits but breaks the limit.",
          "Choosing a word you heard but that changes the logical meaning of the sentence."
        ],
        strategy: "Read → predict grammar type → listen for paraphrase → write concisely → check grammar and word count."
      },
      {
        type: "Summary Completion",
        whatItTests: "Ability to follow a sustained passage of speech and identify key information that completes a written summary.",
        timingStrategy: "Read the entire summary first to understand the topic flow. Identify gaps and predict answer word class. Use context clues from surrounding sentences.",
        stepByStep: [
          "Read the whole summary to understand context.",
          "Identify what type of information each gap needs.",
          "Locate the relevant part of the audio using surrounding keywords.",
          "Listen and fill gaps with exact words from the audio.",
          "Check spelling and word count."
        ],
        tricks: [
          "Summary text often heavily paraphrases the audio — your keywords must be synonyms, not exact matches.",
          "The summary usually covers one continuous section of the recording, not scattered parts.",
          "Read the words around the gap — they point precisely to where the answer is in the audio."
        ],
        tips: [
          "Answers may come from a specific section of the audio only.",
          "Check spelling carefully on every answer.",
          "The summary may use formal vocabulary while the audio uses informal — know both."
        ],
        commonMistakes: [
          "Losing track of where you are in the summary because the paraphrase is very different from the audio.",
          "Missing answers because the vocabulary gap between the summary and audio is too large for under-prepared candidates."
        ],
        strategy: "Read summary → identify missing word types → match with audio segments → fill exactly → verify spelling."
      }
    ]
  },
  {
    id: "reading",
    title: "Reading",
    icon: "📖",
    duration: "60 minutes",
    totalQuestions: 40,
    sections: 3,
    questionsPerSection: "13–14",
    color: "#DC2626",
    description: "3 passages of increasing difficulty. 13–14 questions per passage. No extra transfer time — answers go straight on the answer sheet.",
    questionTypes: [
      {
        type: "Matching Headings",
        whatItTests: "Whether you can grasp the central theme of each paragraph and ignore distracting details. The purest measure of academic reading skill — seeing the writer's big picture in dense text.",
        timingStrategy: "Scan all headings in under a minute, then skim paragraphs one by one and match immediately. Never read the full passage word-for-word.",
        stepByStep: [
          "Read and understand every heading.",
          "Skim each paragraph, focusing on the first and last sentences.",
          "Choose the heading that captures the whole theme.",
          "Move to the next paragraph.",
          "Eliminate used headings as you go."
        ],
        tricks: [
          "Headings are deliberately jumbled — never assume they follow passage order.",
          "Look for the repeated concepts and the writer's opinion — ignore examples.",
          "There are always MORE headings than paragraphs — some are dead ends by design."
        ],
        tips: [
          "Work paragraph by paragraph in text order.",
          "Skim only key sentences — first, last, and any sentence with 'however', 'therefore', 'thus'.",
          "If stuck between two headings, eliminate the one that matches only a detail."
        ],
        commonMistakes: [
          "Choosing headings that are too specific — Students fixate on one detail or example instead of the paragraph's overall message. Examiners design exactly these traps.",
          "Spending more than 90 seconds on a single paragraph — this kills time for the rest of the passage."
        ],
        strategy: "Skim for the core theme, match to the broadest heading that fits, and ignore everything else. This big-picture approach separates Band 8 from everyone else."
      },
      {
        type: "True / False / Not Given",
        whatItTests: "Precision in finding exact information and distinguishing what is stated, contradicted, or completely absent. Zero room for assumptions or real-world knowledge.",
        timingStrategy: "Scan for keywords or synonyms, locate the exact sentence, read it twice, then decide. Speed comes from location, accuracy from careful comparison.",
        stepByStep: [
          "Underline every keyword in the statement.",
          "Scan the passage for synonyms or exact matches.",
          "Read the relevant sentence and the one before/after.",
          "Mark T if supported, F if contradicted, NG if nothing is said.",
          "Never add your own logic — only what is written."
        ],
        tricks: [
          "True statements are often paraphrased; False are direct opposites — train for both.",
          "NOT GIVEN means the information is simply absent — even if it feels logical.",
          "Watch for partial matches — the passage discusses the topic but not the specific claim = NG."
        ],
        tips: [
          "Use synonyms to locate the relevant section fast.",
          "Pay attention to qualifiers: all, some, often, rarely — one word changes the answer.",
          "Statements follow the order of the passage."
        ],
        commonMistakes: [
          "Assuming Not Given when information is implied — IELTS is brutally literal. Over-thinkers who read between the lines lose the band.",
          "Marking False instead of Not Given — the passage mentions the topic but doesn't directly support or contradict the statement."
        ],
        strategy: "Match every statement line-by-line to the text using keywords and synonyms. Decide on what is actually written — nothing more, nothing less."
      },
      {
        type: "Yes / No / Not Given",
        whatItTests: "Whether you can identify the writer's OPINION or CLAIM and compare it to a statement — not factual information.",
        timingStrategy: "Locate opinion markers (believe, argue, claim, suggest) first, then compare the statement to the writer's expressed view.",
        stepByStep: [
          "Identify opinion words in the passage (believes, argues, claims, suggests).",
          "Locate the section where the writer expresses a view on the topic.",
          "Compare the statement to the writer's view.",
          "YES = agrees, NO = contradicts, NG = writer doesn't express a view.",
          "Never use your own knowledge or logic."
        ],
        tricks: [
          "This is about the WRITER'S OPINION — not facts, not general truth.",
          "Don't confuse with True/False/Not Given — the mechanism is different.",
          "Passage sequence matches question order — use this to locate quickly."
        ],
        tips: [
          "Look for opinion signal words: 'I believe', 'it is argued', 'the author suggests'.",
          "NG means the author simply doesn't address the point at all.",
          "The difference between NO and NG is everything — practise this distinction deliberately."
        ],
        commonMistakes: [
          "Confusing this with T/F/NG — candidates treat opinion questions as factual and lose all marks for the section.",
          "Using your own opinion instead of the author's — the most common high-scoring candidate error."
        ],
        strategy: "Find opinion signal → compare statement to writer's expressed view → choose YES/NO/NG based strictly on the text."
      },
      {
        type: "Matching Information",
        whatItTests: "Ability to locate specific information (a reason, description, comparison, example) within paragraphs — without reading everything.",
        timingStrategy: "Read questions first to know exactly what you're looking for, then scan each paragraph for those specific types of information.",
        stepByStep: [
          "Read all questions and underline key ideas.",
          "Identify what type of information each question needs (reason, example, statistic).",
          "Scan each paragraph rapidly for that information type.",
          "Match paragraph letter to question.",
          "Note: paragraphs can be reused."
        ],
        tricks: [
          "A paragraph can be used MORE THAN ONCE — the instructions will tell you.",
          "Focus on what the question is really asking — not just the topic, but the type of information.",
          "Don't read linearly — scan for information type."
        ],
        tips: [
          "Look for paraphrases — exact passage words won't appear in the questions.",
          "Mark paragraph letters as you work — efficiency is everything.",
          "Leave hard ones and return — time saved on easy ones pays off."
        ],
        commonMistakes: [
          "Assuming each paragraph is used only once when it isn't.",
          "Matching based on the general topic rather than the specific piece of information requested."
        ],
        strategy: "Read questions → identify info type needed → scan paragraphs → match carefully → return to unresolved ones."
      },
      {
        type: "Matching Features",
        whatItTests: "Ability to link specific characteristics or claims to particular people, theories, periods, or categories mentioned across the passage.",
        timingStrategy: "Identify what is being matched (people, theories, etc.), scan for their names, and read the context around each mention.",
        stepByStep: [
          "Read the list of features/options.",
          "Scan the passage for each person or entity being matched.",
          "Read the context around each mention carefully.",
          "Match the feature to the correct entity.",
          "Options can be reused — check the instructions."
        ],
        tricks: [
          "Scan for proper nouns, dates, or theory names first — they anchor the answers.",
          "The passage may discuss people in a different order than the questions.",
          "Two similar options in the same paragraph is a classic trap — read both sentences carefully."
        ],
        tips: [
          "List all features first and mark them in the passage.",
          "Use context to determine attribution — who said what.",
          "Re-read if two entities are mentioned together."
        ],
        commonMistakes: [
          "Matching the wrong person because two are mentioned in the same paragraph.",
          "Not checking whether options can be reused and assuming each is unique."
        ],
        strategy: "List options → find each in the passage → confirm attribution precisely → match."
      },
      {
        type: "Sentence Completion",
        whatItTests: "Ability to locate specific information in the passage and extract words to complete a sentence grammatically and meaningfully.",
        timingStrategy: "Read the incomplete sentence, predict the word type needed, then scan the passage for that information using synonyms.",
        stepByStep: [
          "Read the incomplete sentence and identify the missing word type.",
          "Underline keywords in the sentence.",
          "Scan the passage for synonyms of those keywords.",
          "Extract exact words from the passage — do not paraphrase.",
          "Check the completed sentence is grammatically correct."
        ],
        tricks: [
          "Answers must be taken DIRECTLY from the passage — no interpretation.",
          "Answers appear in passage order — use this to locate quickly.",
          "The sentence paraphrases the passage — your job is reverse-engineering the paraphrase."
        ],
        tips: [
          "Check the word limit before writing (usually 1–2 words).",
          "Don't change the word form — copy the exact form used in the passage.",
          "Ensure grammatical agreement with the rest of the sentence."
        ],
        commonMistakes: [
          "Exceeding the word limit by adding unnecessary articles or adjectives.",
          "Changing the word form — writing 'production' when the passage says 'produce'."
        ],
        strategy: "Read sentence → identify keywords → locate in passage → copy exact words → verify grammar and limit."
      },
      {
        type: "Summary / Flow-chart Completion",
        whatItTests: "Whether you can follow a section of the passage, understand the flow of information, and extract precise words or phrases to complete a summary.",
        timingStrategy: "Read the entire summary to understand the topic flow, identify gaps, predict word types, then pinpoint the relevant passage section.",
        stepByStep: [
          "Read the full summary to understand what section of the passage it covers.",
          "Predict what type of word is needed for each gap.",
          "Locate the relevant passage section using the summary's keywords.",
          "Extract exact words (or choose from a word list if provided).",
          "Check word limit and spelling."
        ],
        tricks: [
          "If a word list is provided, check ALL options before choosing.",
          "If no word list, copy exact words from the passage — never paraphrase.",
          "The summary usually covers one continuous passage section — locate that section first."
        ],
        tips: [
          "Predict part of speech before reading the options or scanning the passage.",
          "Word list options include distractors — eliminate by meaning, not just word recognition.",
          "Verify spelling — misspelling a copied word still costs the mark."
        ],
        commonMistakes: [
          "Using words NOT from the passage when no word list is provided.",
          "Picking the first word that seems to fit without checking surrounding context."
        ],
        strategy: "Read summary → predict missing word types → locate passage section → fill precisely → verify limit and spelling."
      },
      {
        type: "Multiple Choice",
        whatItTests: "Deep comprehension — distinguishing correct information from plausible distractors, all of which appear in or near the relevant passage section.",
        timingStrategy: "Locate the passage section first, read it carefully, then evaluate each option systematically.",
        stepByStep: [
          "Identify the question type (fact, reason, opinion, main idea).",
          "Locate the relevant paragraph using keywords from the question.",
          "Read that section carefully.",
          "Evaluate each option against the passage — not your knowledge.",
          "For 'choose TWO': find both independently."
        ],
        tricks: [
          "The correct answer paraphrases the passage — distractors use passage words but change the meaning.",
          "Eliminate options that use passage words but describe something not stated.",
          "For 'choose TWO' questions — each answer is fully independent."
        ],
        tips: [
          "Always read ALL options before choosing — the first one is often a distractor.",
          "For difficult questions: eliminate the two most obviously wrong first.",
          "Don't spend more than 2 minutes debating between two options — make a decision and move."
        ],
        commonMistakes: [
          "Choosing an option because it uses words from the passage but changes the meaning — the most common distractor technique.",
          "Not reading all options before committing to the first one that seems right."
        ],
        strategy: "Locate passage section → eliminate obviously wrong options → compare remaining to the text word-by-word → choose the best match."
      },
      {
        type: "Matching Sentence Endings",
        whatItTests: "Ability to understand the logical or grammatical connection between the first half of a sentence and the correct ending from a list — testing both comprehension and academic grammar awareness.",
        timingStrategy: "Read the sentence beginnings first, predict what kind of ending is needed (reason, result, contrast), then scan the passage to verify. Eliminate impossible endings immediately.",
        stepByStep: [
          "Read all sentence beginnings carefully and underline keywords.",
          "Predict the type of completion needed (cause, contrast, example, result).",
          "Scan the passage for the relevant section using keywords from the beginning.",
          "Read the full sentence with each potential ending to check logical fit.",
          "Eliminate endings that are grammatically wrong or contradict the passage."
        ],
        tricks: [
          "Sentence beginnings follow passage order — use this structure to locate each one quickly.",
          "There are always MORE endings than beginnings — some endings are pure distractors.",
          "Test every remaining ending for grammatical correctness before final selection — the wrong ones often break subject-verb agreement."
        ],
        tips: [
          "If a beginning and ending seem to match on topic, verify the logical connection too — topic match alone is a trap.",
          "Cross off used endings as you work — this narrows choices and speeds up later questions.",
          "The most common distractor is an ending that is factually correct but belongs to a different sentence in the passage."
        ],
        commonMistakes: [
          "Choosing an ending based on topic match alone without checking if the passage actually links the two ideas in that sentence.",
          "Ignoring grammar — endings that break the grammatical structure of the sentence are always wrong, even if the content sounds logical."
        ],
        strategy: "Read beginning → predict ending type → locate in passage → verify logic AND grammar → eliminate → confirm."
      },
      {
        type: "Diagram Label Completion",
        whatItTests: "Ability to understand a visual representation (diagram, process, machine, structure) and match labels to specific parts using information from the passage.",
        timingStrategy: "Study the diagram before reading — note what is already labelled, what is missing, and what the visual is showing. Then locate the relevant passage section and extract label words.",
        stepByStep: [
          "Study the diagram fully — understand what it represents (machine, process, building, etc.).",
          "Identify all gaps and note their position relative to labelled parts.",
          "Locate the section of the passage that describes this diagram.",
          "Read that section carefully and match descriptions to diagram positions.",
          "Copy exact words from the passage within the word limit."
        ],
        tricks: [
          "The passage section describing the diagram is usually one continuous block — find it by scanning for the diagram's subject name.",
          "Positional language in the passage (above, below, adjacent to, connecting) maps directly to the visual — use it.",
          "If the diagram shows a process, the passage will describe steps in chronological order — use this sequence to stay oriented."
        ],
        tips: [
          "Study the visual before the passage — this makes the relevant section much easier to locate.",
          "Labels must be exact words from the passage — never paraphrase.",
          "Check the word limit for each label (usually 'NO MORE THAN TWO WORDS')."
        ],
        commonMistakes: [
          "Not studying the diagram before reading — candidates who dive straight into the passage lose orientation and waste time re-orienting.",
          "Paraphrasing instead of copying exact words — even if the meaning is correct, a paraphrase gets zero marks."
        ],
        strategy: "Study diagram → identify gaps and their positions → locate passage section → extract exact label words → verify position and word limit."
      },
      {
        type: "Short-answer Questions",
        whatItTests: "Precision reading — ability to locate exact factual information quickly and express it concisely within a strict word limit.",
        timingStrategy: "Treat this as a fast-scan task. Questions follow passage order, so work through them sequentially. Locate, read the relevant 1–2 sentences, and write the answer immediately.",
        stepByStep: [
          "Read the question carefully and underline all keywords.",
          "Identify what type of answer is needed (name, date, number, reason, method).",
          "Scan the passage using keywords and synonyms to find the relevant section.",
          "Read the sentences around the match carefully.",
          "Write the answer using exact words from the passage within the word limit."
        ],
        tricks: [
          "Questions follow passage order — use this to locate answers progressively, never jumping around.",
          "The answer is almost always a noun phrase — if you find yourself writing a long clause, you've grabbed too much.",
          "The word limit is strict — 'NO MORE THAN THREE WORDS' means three, never four."
        ],
        tips: [
          "Answers are always taken directly from the passage — no paraphrasing or interpretation.",
          "What/When/Where/Who/How questions tell you exactly what type of information to look for.",
          "If the question asks for a specific fact (date, name, number), that fact will be somewhere in the passage — scan systematically."
        ],
        commonMistakes: [
          "Exceeding the word limit — a correct answer with one extra word scores zero. Count every word before writing.",
          "Paraphrasing the answer instead of copying from the passage — this is always wrong for short-answer questions."
        ],
        strategy: "Identify question type → scan passage in order for keywords → locate exact answer → copy within word limit → verify count."
      }
    ]
  },
  {
    id: "writing",
    title: "Writing",
    icon: "✍️",
    duration: "60 minutes",
    totalQuestions: 2,
    sections: 2,
    questionsPerSection: "1 task each",
    color: "#DC2626",
    description: "Task 1 (150+ words, 20 min) + Task 2 (250+ words, 40 min). Task 2 counts for DOUBLE the marks.",
    questionTypes: [
      {
        type: "Task 1 — Describe Visual Data (Academic)",
        whatItTests: "Ability to describe visual data objectively, highlight trends, and compare figures using precise academic English — no opinions allowed.",
        timingStrategy: "Exactly 20 minutes: 3 min planning key trends and overview, 15 min writing, 2 min checking word count and language.",
        stepByStep: [
          "Analyse the chart and note 2–3 main trends plus highs/lows.",
          "Paraphrase the prompt in the introduction.",
          "Write a clear overview of the most important features.",
          "Write two body paragraphs grouping similar data.",
          "Use accurate figures and varied vocabulary."
        ],
        tricks: [
          "Always dedicate one full paragraph to the overview — this is the single most important paragraph.",
          "Group data logically (by time or category) rather than describing everything in sequence.",
          "Never give your opinion — just describe and compare."
        ],
        tips: [
          "Paraphrase the prompt in the very first sentence to prove vocabulary range.",
          "Vary trend language: 'rose sharply', 'fluctuated', 'reached a peak', 'remained stable'.",
          "Use specific data (numbers, percentages, years) to support every point."
        ],
        commonMistakes: [
          "Copying numbers and labels verbatim — this shows zero language skill and is penalised heavily.",
          "Missing the overview paragraph — fatal for Band 7+ because it proves you cannot see the big picture."
        ],
        strategy: "Identify key trends → paraphrase everything → write strong overview → support with grouped data. Follow this and hit Band 8 in Task 1."
      },
      {
        type: "Task 2 — Argumentative Essay",
        whatItTests: "Whether you can develop a clear position, support it with logical arguments and examples, and organise ideas coherently — all while staying 100% on topic.",
        timingStrategy: "Exactly 40 minutes: 5 min planning position and outline, 30 min writing, 5 min editing. Never under 250 words.",
        stepByStep: [
          "Analyse the question and choose your position.",
          "Outline: introduction, two body paragraphs, conclusion.",
          "Write a paraphrased introduction with a clear thesis.",
          "Each body paragraph: topic sentence + explanation + example.",
          "Summarise in conclusion without introducing new ideas."
        ],
        tricks: [
          "Address every single part of the question — missing one part drops Task Response to Band 5 automatically.",
          "Take a clear position in the introduction — don't sit on the fence for opinion questions.",
          "Four or five paragraphs gives more depth without sacrificing coherence."
        ],
        tips: [
          "Answer all parts fully — partial answers are the fastest way to cap your score.",
          "Use a range of linking words ('furthermore', 'on the other hand', 'consequently') to raise coherence.",
          "Vary sentence structure: simple, compound, and complex in every paragraph."
        ],
        commonMistakes: [
          "Off-topic content — examiners are ruthless about relevance. Even one off-topic paragraph destroys Task Response.",
          "A weak conclusion that introduces new information — this signals poor academic writing control."
        ],
        strategy: "Introduce topic + position → develop balanced arguments with examples → conclude strongly. This 'introduce–argue–conclude' framework is unbeatable."
      }
    ]
  },
  {
    id: "speaking",
    title: "Speaking",
    icon: "🗣️",
    duration: "11–14 minutes",
    totalQuestions: 3,
    sections: 3,
    questionsPerSection: "varies",
    color: "#DC2626",
    description: "3 parts: Introduction & Interview, Long Turn (cue card), and Discussion. Face-to-face with a certified examiner.",
    questionTypes: [
      {
        type: "Part 1 — Introduction & Interview",
        whatItTests: "Natural spoken English on everyday topics — fluency, basic vocabulary range, and grammatical control in short conversational answers.",
        timingStrategy: "4–5 minutes: answer each question in 20–30 seconds — direct reply then expand naturally. Don't rush or give one-word answers.",
        stepByStep: [
          "Listen carefully to the exact question.",
          "Answer directly with your opinion or a yes/no.",
          "Expand with one reason or personal example.",
          "Use natural linking and a mix of tenses.",
          "Keep it concise yet informative."
        ],
        tricks: [
          "Build flexible phrases you can adapt to any topic — don't memorise scripts.",
          "Slip in different tenses even in short answers to show grammatical range.",
          "Prepare 3–4 personal topics: home, work/study, hobbies, hometown — these almost always appear."
        ],
        tips: [
          "Talk exactly as you would in real life — the examiner can detect memorised scripts and marks you down.",
          "A variety of tenses and vocabulary proves your full ability.",
          "Use natural fillers: 'Well…', 'Actually…', 'To be honest…' — they buy you thinking time without sounding unnatural."
        ],
        commonMistakes: [
          "One-word answers give the examiner nothing to assess and kill every band criterion.",
          "Frequent hesitation and long pauses signal low fluency and drop your score immediately."
        ],
        strategy: "Answer directly → expand with a brief example or reason → keep it natural. This technique turns short answers into Band 8 performances."
      },
      {
        type: "Part 2 — Long Turn (Cue Card)",
        whatItTests: "Ability to speak fluently and coherently for two full minutes on one topic, organising ideas and adding details without help.",
        timingStrategy: "1 minute preparation + 2 minutes speaking: use every second of prep to note 4–5 points, then speak non-stop for the full time.",
        stepByStep: [
          "In the prep minute, note 4–5 points from the cue card.",
          "Start with a short introduction to the topic.",
          "Describe details following the card's bullet points.",
          "Explain feelings or reasons.",
          "Finish with a personal opinion if time remains."
        ],
        tricks: [
          "Prepare enough material to speak exactly two minutes — never stop early.",
          "Follow the cue card bullets but add extra personal stories to fill time naturally.",
          "Use the 'time travel' technique: past → present → future to generate content easily."
        ],
        tips: [
          "Speak continuously for the full two minutes — being cut off is fine, stopping early is not.",
          "Weave in your personal opinion to show depth and personality.",
          "Use descriptive language: adjectives, adverbs, sensory details — they raise your lexical score."
        ],
        commonMistakes: [
          "Running out of ideas midway — happens when notes are too short. You repeat or go silent, destroying fluency.",
          "Repeating the same words and phrases — this shows limited vocabulary and caps your lexical score."
        ],
        strategy: "Describe → explain → give a real example → conclude. Use the cue card as your guide — this complete structure fills the time and hits every criterion for Band 8+."
      },
      {
        type: "Part 3 — Two-way Discussion",
        whatItTests: "Whether you can discuss abstract ideas, express opinions with justification, and engage in an academic-level conversation about broader issues.",
        timingStrategy: "4–5 minutes: structure each answer as Opinion → Reason → Example → Counter-point if time allows. Depth is everything here.",
        stepByStep: [
          "Listen to the complete question before forming your answer.",
          "State your opinion clearly.",
          "Give a reason or explanation.",
          "Support with a concrete example.",
          "Optionally acknowledge the other side for coherence."
        ],
        tricks: [
          "This is the hardest part — think of it as an academic discussion, not a chat.",
          "Use hedging language: 'It could be argued that…', 'There's a tendency to…', 'Generally speaking…'",
          "If you don't understand a question, ask legitimately: 'Could you rephrase that, please?'"
        ],
        tips: [
          "Show critical thinking: compare past and present, discuss different perspectives, explore cause and effect.",
          "Link to broader issues: society, technology, education, globalisation — this signals Band 8+.",
          "Use complex vocabulary but only words you're confident with — mispronounced advanced words hurt more than they help."
        ],
        commonMistakes: [
          "Giving Part 1-style short answers in Part 3 — this part demands depth, development, and complexity.",
          "Panicking when asked an unexpected question — hesitation is normal, silence is not."
        ],
        strategy: "State opinion → support with reason → give concrete example → optionally acknowledge the other side. Show analytical depth and you will access Band 8+."
      }
    ]
  }
];

// ─── Band Score Descriptors ──────────────────────────────────────────────────
export const bandScores = [
  { band: 9, label: "Expert", description: "Full command of the language. Appropriate, accurate, fluent with complete understanding.", color: "#16A34A" },
  { band: 8, label: "Very Good", description: "Fully operational command with occasional unsystematic inaccuracies. Handles complex argumentation well.", color: "#22C55E" },
  { band: 7, label: "Good", description: "Operational command with occasional inaccuracies. Generally handles complex language and detailed reasoning.", color: "#84CC16" },
  { band: 6, label: "Competent", description: "Effective command despite inaccuracies. Can use and understand fairly complex language, particularly in familiar situations.", color: "#EAB308" },
  { band: 5, label: "Modest", description: "Partial command. Copes with overall meaning in most situations, though likely to make many mistakes.", color: "#F97316" },
  { band: 4, label: "Limited", description: "Basic competence limited to familiar situations. Frequent problems in understanding and expression.", color: "#EF4444" },
  { band: 3, label: "Extremely Limited", description: "Conveys and understands only general meaning in very familiar situations. Frequent breakdowns in communication.", color: "#DC2626" },
  { band: 2, label: "Intermittent", description: "No real communication possible except basic information using isolated words or short phrases.", color: "#B91C1C" },
  { band: 1, label: "Non-user", description: "Essentially has no ability to use the language beyond possibly a few isolated words.", color: "#991B1B" },
  { band: 0, label: "Did Not Attempt", description: "No assessable information provided. Did not attend or attempt the test.", color: "#6B7280" }
];
