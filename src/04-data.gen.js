<script>
const SECTIONS = [
 {
  "id": "s0",
  "n": 1,
  "ar": "خطة المحاضرة",
  "en": "The lecture plan",
  "slides": "1–2"
 },
 {
  "id": "s1",
  "n": 2,
  "ar": "الهاردوير والسوفتوير",
  "en": "Hardware & software",
  "slides": "3–5"
 },
 {
  "id": "s2",
  "n": 3,
  "ar": "الخوارزميات وإزاي تكتب برنامج",
  "en": "Algorithms: how to write a program",
  "slides": "6–16"
 },
 {
  "id": "s3",
  "n": 4,
  "ar": "التعويض",
  "en": "Substitution",
  "slides": "17–19"
 },
 {
  "id": "s4",
  "n": 5,
  "ar": "الذاكرة والمتغيرات والأنواع",
  "en": "Memory, variables, types",
  "slides": "20–25"
 },
 {
  "id": "s5",
  "n": 6,
  "ar": "الإدخال والإخراج",
  "en": "Input and output",
  "slides": "26–29"
 },
 {
  "id": "s6",
  "n": 7,
  "ar": "التعابير الحسابية",
  "en": "Arithmetic expressions",
  "slides": "30"
 },
 {
  "id": "s7",
  "n": 8,
  "ar": "أول برنامج",
  "en": "First program",
  "slides": "31–35"
 },
 {
  "id": "s8",
  "n": 9,
  "ar": "برامج نموذجية",
  "en": "Sample programs",
  "slides": "36–39"
 }
];
const QUESTIONS = [
 {
  "id": "q1",
  "s": "s1",
  "t": "recall",
  "slide": 4,
  "ar": "إيه الوحدة اللي بتنسّق عمل كل الوحدات التانية، وتبعت إشارات التحكم، وتحس بحالتها؟",
  "en": "Which unit coordinates the operation of all the other units, sends control signals to them, and senses their status?",
  "o": [
   "Control Unit",
   "Arithmetic and Logic Unit (ALU)",
   "Memory Unit",
   "Input Unit"
  ],
  "a": 0,
  "why": "الشريحة 4 بتسمي الـ Control Unit «nerve center»: بيبعت إشارات التحكم لكل الوحدات ويحس بحالتها.|Slide 4 calls the Control Unit the nerve center that sends control signals to all units and senses their status."
 },
 {
  "id": "q2",
  "s": "s1",
  "t": "recall",
  "slide": 4,
  "ar": "إيه اللي بتعمله الـ Arithmetic and Logic Unit؟",
  "en": "What does the Arithmetic and Logic Unit do?",
  "o": [
   "بتقرأ المعاملات من الذاكرة، وتعمل العملية، وتخزّن الناتج في الذاكرة|It reads the operands from memory, performs the operation, and stores the resultant value in memory.",
   "بتنسّق عمل الوحدات التانية|It coordinates the other units.",
   "بتستقبل الإدخال من المستخدم وتترجمه|It accepts input from the user and translates it.",
   "بتعرض المعلومات للعالم الخارجي|It displays processed information to the outside world."
  ],
  "a": 0,
  "why": "ده نص تعريف الشريحة 4 للـ ALU بالحرف.|This is slide 4's definition of the ALU word for word."
 },
 {
  "id": "q3",
  "s": "s1",
  "t": "recall",
  "slide": 4,
  "ar": "الكيبورد والـ joystick والـ microphone والـ mouse أمثلة على إيه؟",
  "en": "A keyboard, a joystick, a microphone and a mouse are examples of what?",
  "o": [
   "Input Unit",
   "Output Unit",
   "Memory Unit",
   "Control Unit"
  ],
  "a": 0,
  "why": "الشريحة 4 بتديهم كأمثلة على الـ Input Unit، اللي بيستقبل الإدخال ويترجمه ويبعته للمعالج.|Slide 4 gives them as examples of the Input Unit, which accepts input, translates it, and transmits it to the processor."
 },
 {
  "id": "q4",
  "s": "s1",
  "t": "recall",
  "slide": 4,
  "ar": "الشاشات والطابعات (2D و3D) والسماعات والبروجكتور أمثلة على إيه؟",
  "en": "Monitors, printers (2D and 3D), speakers and projectors are examples of what?",
  "o": [
   "Output Unit",
   "Input Unit",
   "ALU",
   "Memory Unit"
  ],
  "a": 0,
  "why": "دي أمثلة الشريحة 4 على الـ Output Unit اللي بيعرض المعلومات للعالم برّه.|These are slide 4's examples of the Output Unit, which displays processed information to the outside world."
 },
 {
  "id": "q5",
  "s": "s1",
  "t": "recall",
  "slide": 4,
  "ar": "وظيفة الـ Memory Unit إيه بالظبط؟",
  "en": "What exactly is the job of the Memory Unit?",
  "o": [
   "بتخزّن البرامج والبيانات|It stores programs and data.",
   "بتخزّن البيانات بس|It stores data only.",
   "بتنفّذ العمليات الحسابية|It performs arithmetic operations.",
   "بتترجم الإدخال للمعالج|It translates input for the processor."
  ],
  "a": 0,
  "why": "الشريحة 4: «Memory Unit: stores programs and data». البرامج نفسها بتتخزن، مش البيانات بس.|Slide 4: \"Memory Unit: stores programs and data.\" The programs themselves are stored, not just data."
 },
 {
  "id": "q6",
  "s": "s1",
  "t": "recall",
  "slide": 4,
  "ar": "الذاكرة بتتقسم لكام فئة حسب الشريحة 4، وإيه هما؟",
  "en": "According to slide 4, memory has how many classes, and what are they?",
  "o": [
   "فئتين: primary و secondary|Two classes: primary and secondary.",
   "فئتين: input و output|Two classes: input and output.",
   "تلاتة: cache و RAM و disk|Three: cache, RAM and disk.",
   "فئة واحدة بس|One class only."
  ],
  "a": 0,
  "why": "الشريحة بتقول «two classes primary and secondary» — وبس، من غير تفاصيل زيادة.|The slide says \"two classes primary and secondary\" — and nothing more about them."
 },
 {
  "id": "q7",
  "s": "s1",
  "t": "recall",
  "slide": 3,
  "ar": "في رسم الشريحة 3، إيه اللي جوه الـ Processor؟",
  "en": "In the slide 3 diagram, what is inside the Processor?",
  "o": [
   "Control Unit و Arithmetic Logic Unit|The Control Unit and the Arithmetic Logic Unit.",
   "Memory Unit و Bus|The Memory Unit and the Bus.",
   "Input Unit و Output Unit|The Input Unit and the Output Unit.",
   "Memory Unit بس|The Memory Unit only."
  ],
  "a": 0,
  "why": "الرسم بيحط الـ Control Unit والـ ALU جوه صندوق اسمه Processor.|The diagram places the Control Unit and the ALU inside a box labelled Processor."
 },
 {
  "id": "q8",
  "s": "s1",
  "t": "recall",
  "slide": 3,
  "ar": "في رسم الشريحة 3، كل الوحدات متوصلة بإيه؟",
  "en": "In the slide 3 diagram, what are all the units connected to?",
  "o": [
   "الـ Bus",
   "الـ ALU",
   "الـ Input Unit",
   "الـ Memory Unit"
  ],
  "a": 0,
  "why": "الرسم بيرسم شريط أفقي اسمه Bus، وكل الوحدات ليها سهم عليه. الشريحة 4 مابتعرّفش الـ Bus في النص، الرسم هو اللي بيوضّحه.|The diagram draws a horizontal bar labelled Bus with an arrow to it from every unit. Slide 4 does not define the Bus in text; the diagram is what shows it."
 },
 {
  "id": "q9",
  "s": "s1",
  "t": "recall",
  "slide": 5,
  "ar": "إيه تعريف الـ software program في الشريحة 5؟",
  "en": "How does slide 5 define a software program?",
  "o": [
   "سلسلة من التعليمات|A sequence of instructions.",
   "مجموعة أجهزة متوصلة ببعض|A set of connected devices.",
   "مكان في الذاكرة بيتخزن فيه رقم|A memory location that holds a number.",
   "برنامج بلغة Python بس|A program written only in Python."
  ],
  "a": 0,
  "why": "«A software program is a sequence of such instructions» — التعليمات دي هي القدرات اللي الكمبيوتر بينفذها.|\"A software program is a sequence of such instructions\" — those instructions being the capabilities the computer performs."
 },
 {
  "id": "q10",
  "s": "s1",
  "t": "recall",
  "slide": 5,
  "ar": "الكمبيوتر بينفّذ كام تعليمة في المرة الواحدة؟",
  "en": "How many instructions does a computer perform at a time?",
  "o": [
   "واحدة|One.",
   "اتنين|Two.",
   "حسب سرعة المعالج|As many as the processor speed allows.",
   "كل التعليمات مع بعض|All of them together."
  ],
  "a": 0,
  "why": "الشريحة 5: «A computer can perform a specific set of instructions, one at a time».|Slide 5: \"A computer can perform a specific set of instructions, one at a time.\""
 },
 {
  "id": "q11",
  "s": "s1",
  "t": "recall",
  "slide": 5,
  "ar": "إيه اللي مش من القدرات الخمسة اللي عدّدتها الشريحة 5؟",
  "en": "Which of these is NOT one of the five capabilities listed on slide 5?",
  "o": [
   "تحميل فيديو من الإنترنت|Downloading a video from the internet.",
   "Get input",
   "Display output",
   "Repeat instructions"
  ],
  "a": 0,
  "why": "القايمة في الشريحة 5: get input، display output، compute an arithmetic expression، compute a logical expression and branch، repeat instructions. مفيش تحميل من الإنترنت.|Slide 5's list is: get input, display output, compute an arithmetic expression, compute a logical expression and branch, repeat instructions. Downloading is not on it."
 },
 {
  "id": "q12",
  "s": "s1",
  "t": "recall",
  "slide": 5,
  "ar": "أنهي قدرة من الخمسة بتخلي البرنامج يختار مسار بدل ما يمشي في سطر واحد؟",
  "en": "Which of the five capabilities lets a program choose a path instead of following one straight line?",
  "o": [
   "Compute a logical expression and branch|Compute a logical expression and branch.",
   "Get input|Get input.",
   "Display output|Display output.",
   "Compute an arithmetic expression|Compute an arithmetic expression."
  ],
  "a": 0,
  "why": "الـ branch هو التفرّع، وبيتبني على تقييم تعبير منطقي.|Branching is the fork in the path, and it is built on evaluating a logical expression."
 },
 {
  "id": "q13",
  "s": "s1",
  "t": "recall",
  "slide": 4,
  "ar": "الوحدة اللي بتستقبل الإدخال من المستخدم وتترجمه وتبعته للمعالج هي:",
  "en": "The unit that accepts input from users, translates it and transmits it to the processor is:",
  "o": [
   "Input Unit",
   "Output Unit",
   "Control Unit",
   "Memory Unit"
  ],
  "a": 0,
  "why": "ده نص تعريف الشريحة 4 للـ Input Unit.|That is slide 4's definition of the Input Unit."
 },
 {
  "id": "q14",
  "s": "s1",
  "t": "recall",
  "slide": 4,
  "ar": "الوحدة اللي بتعرض المعلومات بعد ما اتشغّلت للعالم برّه هي:",
  "en": "The unit that displays processed information to the outside world is:",
  "o": [
   "Output Unit",
   "Input Unit",
   "ALU",
   "Memory Unit"
  ],
  "a": 0,
  "why": "الشريحة 4: «Output Unit: display processed information to the outside world».|Slide 4: \"Output Unit: display processed information to the outside world.\""
 },
 {
  "id": "q15",
  "s": "s1",
  "t": "combined",
  "slide": 5,
  "ar": "برنامج بياخد ٣ أرقام من المستخدم ويطبع أكبرهم — محتاج أنهي قدرات من قايمة الشريحة 5؟",
  "en": "A program that reads three numbers from the user and prints the largest needs which capabilities from slide 5's list?",
  "o": [
   "Get input، و compute a logical expression and branch، و display output|Get input, compute a logical expression and branch, and display output.",
   "Compute an arithmetic expression بس|Compute an arithmetic expression only.",
   "Repeat instructions بس|Repeat instructions only.",
   "Get input بس|Get input only."
  ],
  "a": 0,
  "why": "لازم تاخد إدخال، وتقارن (تعبير منطقي وتفرّع) عشان تعرف الأكبر، وتطبع الناتج.|You need input, a comparison (logical expression and branch) to find the largest, and output to show it."
 },
 {
  "id": "q16",
  "s": "s1",
  "t": "recall",
  "slide": 4,
  "ar": "أنهي جملة صح عن الذاكرة؟",
  "en": "Which statement about memory is correct?",
  "o": [
   "بتخزّن البرامج والبيانات مع بعض|It stores programs and data.",
   "بتخزّن البيانات بس|It stores data only.",
   "بتخزّن البرامج بس|It stores programs only.",
   "هي جزء من الـ ALU|It is part of the ALU."
  ],
  "a": 0,
  "why": "الشريحة 4 بتقول «stores programs and data». والذاكرة وحدة مستقلة، مش جزء من الـ ALU.|Slide 4 says \"stores programs and data\". Memory is its own unit, not part of the ALU."
 },
 {
  "id": "q17",
  "s": "s2",
  "t": "recall",
  "slide": 10,
  "ar": "إيه الترتيب الصح للخطوات الأربعة لكتابة برنامج؟",
  "en": "What is the correct order of the four steps for writing a program?",
  "o": [
   "اقرأ المشكلة وحدد المدخلات والمخرجات ← اكتب الخطوات (algorithm) ← حوّلها كود (program) ← اختبر|Read the problem and identify input/output → write the steps (algorithm) → convert to code (program) → test.",
   "اكتب الكود ← اختبر ← اقرأ المشكلة ← اكتب الخطوات|Write code → test → read the problem → write the steps.",
   "اقرأ المشكلة ← اكتب الكود ← اكتب الخطوات ← اختبر|Read the problem → write code → write the steps → test.",
   "اختبر ← اكتب الكود ← اقرأ المشكلة ← اكتب الخطوات|Test → write code → read the problem → write the steps."
  ],
  "a": 0,
  "why": "الشريحة 10 بترقّمهم: 1) افهم المشكلة، 2) algorithm، 3) program، 4) testing.|Slide 10 numbers them: 1) understand the problem, 2) algorithm, 3) program, 4) testing."
 },
 {
  "id": "q18",
  "s": "s2",
  "t": "recall",
  "slide": 10,
  "ar": "الخطوة الأولى بتطلب تحدد إيه بالتحديد؟",
  "en": "What exactly does the first step ask you to identify?",
  "o": [
   "الـ input ومداه، والـ output، والعلاقة بينهم|The input and its range, the output, and the relationship between them.",
   "اسم البرنامج وامتداد الملف|The program name and file extension.",
   "نوع الكمبيوتر ولغة البرمجة|The computer model and the programming language.",
   "عدد الأسطر في الكود|The number of lines in the code."
  ],
  "a": 0,
  "why": "الشريحة 10: input و range، و output، والعلاقة (how to compute the output) اللي هي خطوة الفهم.|Slide 10: the input and its range, the output, and the relationship (how to compute the output) — comprehension."
 },
 {
  "id": "q19",
  "s": "s2",
  "t": "recall",
  "slide": 10,
  "ar": "الخطوة اللي بتطلع منها الـ Algorithm هي أنهي واحدة؟",
  "en": "Which step produces the Algorithm?",
  "o": [
   "التانية: اكتب أفكارك كسلسلة خطوات|Step 2: write your thoughts as a sequence of steps.",
   "التالتة: حوّل لغة البرمجة|Step 3: convert to code.",
   "الرابعة: اختبر|Step 4: test.",
   "الأولى: اقرأ المشكلة|Step 1: read the problem."
  ],
  "a": 0,
  "why": "الشريحة بتحط [Algorithm] جنب الخطوة 2.|The slide puts [Algorithm] next to step 2."
 },
 {
  "id": "q20",
  "s": "s2",
  "t": "recall",
  "slide": 10,
  "ar": "الخطوة اللي بتطلع منها الـ Program هي:",
  "en": "The step that produces the Program is:",
  "o": [
   "التالتة: حوّل الخطوات لكود|Step 3: convert the steps to code.",
   "التانية: اكتب الخطوات|Step 2: write the steps.",
   "الرابعة: اختبر|Step 4: test.",
   "الأولى: اقرأ المشكلة|Step 1: read the problem."
  ],
  "a": 0,
  "why": "الشريحة بتحط [Program] جنب الخطوة 3.|The slide puts [Program] next to step 3."
 },
 {
  "id": "q21",
  "s": "s2",
  "t": "recall",
  "slide": 10,
  "ar": "الـ Testing في الخطوة الرابعة معناه إيه بالظبط؟",
  "en": "What does Testing in step 4 actually mean?",
  "o": [
   "تقارن ناتج برنامجك بناتج بشر|Compare your program's result against a human result.",
   "تتأكد إن الكود بيشتغل من غير أخطاء بس|Only check that the code runs without errors.",
   "تقرأ الكود تاني|Read the code again.",
   "تخلي حد تاني يكتبه|Have someone else write it."
  ],
  "a": 0,
  "why": "الشريحة 10: «compare your program result against a human result» — مش مجرد إنه اشتغل.|Slide 10: \"compare your program result against a human result\" — not merely that it ran."
 },
 {
  "id": "q22",
  "s": "s2",
  "t": "combined",
  "slide": 10,
  "ar": "طالب قفز من المشكلة للكود على طول. إيه اللي ناقص في شغله؟",
  "en": "A student jumped straight from the problem to the code. What is missing?",
  "o": [
   "خطوة الخوارزمية: الخطوات المكتوبة قبل الكود|The algorithm step: the written steps before the code.",
   "خطوة الاختبار بس|Only the testing step.",
   "مفيش حاجة ناقصة|Nothing is missing.",
   "محتاج لغة برمجة تانية|A different programming language."
  ],
  "a": 0,
  "why": "الخطوة 2 هي اللي بتحوّل الفهم لخطوات، والكود بيتبني عليها.|Step 2 turns understanding into steps, and the code is built on it."
 },
 {
  "id": "q23",
  "s": "s2",
  "t": "recall",
  "slide": 11,
  "ar": "كلمة Algorithm جاية من مين، وفين، وإمتى؟",
  "en": "Where does the word algorithm come from, where, and when?",
  "o": [
   "محمد بن موسى الخوارزمي، بيت الحكمة في بغداد، القرن التاسع|Muḥammad ibn Musa al-Khwarizmi, the House of Wisdom in Baghdad, 9th century.",
   "إسحاق نيوتن، لندن، القرن السابع عشر|Isaac Newton, London, 17th century.",
   "ألان تورينج، مانشستر، القرن العشرين|Alan Turing, Manchester, 20th century.",
   "الخوارزمي، القاهرة، القرن الحداشر|al-Khwarizmi, Cairo, 11th century."
  ],
  "a": 0,
  "why": "الشريحة 11: الخوارزمي، من أول مديري بيت الحكمة، بغداد، القرن التاسع.|Slide 11: al-Khwarizmi, one of the first Directors of the House of Wisdom, Baghdad, 9th century."
 },
 {
  "id": "q24",
  "s": "s2",
  "t": "recall",
  "slide": 11,
  "ar": "التعريف غير الرسمي للخوارزمية في الشريحة 11 هو:",
  "en": "The informal definition of an algorithm on slide 11 is:",
  "o": [
   "مجموعة خطوات بتوصف إزاي تتعمل مهمة|A set of steps that describes how a task can be performed.",
   "برنامج مكتوب بلغة Python|A program written in Python.",
   "رسم بياني للبيانات|A graph of the data.",
   "قاعدة بيانات فيها النتائج|A database holding the results."
  ],
  "a": 0,
  "why": "ده نص الشريحة: «a set of steps that describes how a task can be performed».|The slide says: \"a set of steps that describes how a task can be performed.\""
 },
 {
  "id": "q25",
  "s": "s2",
  "t": "recall",
  "slide": 11,
  "ar": "عبارة «لو مفيش خوارزمية لحل مشكلة، يبقى حلها خارج قدرات الأجهزة» معناها إيه؟",
  "en": "\"If no algorithm exists for solving a problem, then the solution lies beyond the capabilities of machines\" means what?",
  "o": [
   "الآلة مش هتحل مشكلة مفيش لها خطوات محددة|A machine cannot solve a problem that has no defined steps.",
   "كل مشكلة ليها خوارزمية لازم|Every problem has an algorithm.",
   "الأجهزة أسرع من البشر دايماً|Machines are always faster than people.",
   "الخوارزمية لازم تكون بلغة برمجة|An algorithm must be in a programming language."
  ],
  "a": 0,
  "why": "الشريحة بتقول إن الخوارزمية شرط: من غيرها مفيش حل على الآلة. الجملة من كتاب Brookshear اللي الشرائح بتستشهد بيه.|The slide makes the algorithm a precondition: without one there is no machine solution. The line comes from Brookshear, which the slide cites."
 },
 {
  "id": "q26",
  "s": "s2",
  "t": "recall",
  "slide": 12,
  "ar": "التعريف الرسمي للخوارزمية بيقوم على تلات صفات. إيه هما؟",
  "en": "The formal definition rests on three properties. What are they?",
  "o": [
   "Ordered و Executable و Terminating|Ordered, Executable, Terminating.",
   "Fast و Short و Pretty|Fast, Short, Pretty.",
   "Input و Output و Memory|Input, Output, Memory.",
   "Readable و Short و Simple|Readable, Short, Simple."
  ],
  "a": 0,
  "why": "الشريحة 12: «an ordered set of executable steps that defines a terminating process».|Slide 12: \"an ordered set of executable steps that defines a terminating process.\""
 },
 {
  "id": "q27",
  "s": "s2",
  "t": "recall",
  "slide": 12,
  "ar": "يعني إيه «Ordered» في تعريف الخوارزمية؟",
  "en": "What does \"ordered\" mean in the definition of an algorithm?",
  "o": [
   "الخطوات بتتنفذ في تسلسل|The steps are executed in a sequence.",
   "الخطوات مرتبة أبجدياً|The steps are sorted alphabetically.",
   "الخطوات مكتوبة بالترتيب التنازلي|The steps are written in descending order.",
   "الخطوات اختيارية|The steps are optional."
  ],
  "a": 0,
  "why": "الشريحة 12: «Steps are executed in a sequence» — وبتذكر إن الخوارزميات المتوازية ليها أكتر من مسار تنفيذ.|Slide 12: \"Steps are executed in a sequence\" — noting that parallel algorithms may have more than one execution path."
 },
 {
  "id": "q28",
  "s": "s2",
  "t": "recall",
  "slide": 12,
  "ar": "أنهي مثال من الشريحة 12 بيوضّح خطوة مش Executable؟",
  "en": "Which example from slide 12 shows a step that is not executable?",
  "o": [
   "اعمل ليستة بكل الأعداد الصحيحة الموجبة|Make a list of all the positive integers.",
   "اقرأ نصف القطر من المستخدم|Get the radius from the user.",
   "احسب المساحة = Pi * R * R|Calculate Area = Pi * Radius * Radius.",
   "اطبع المساحة|Print Area."
  ],
  "a": 0,
  "why": "الشريحة 12 بتحط السؤال ده تحت «Executable» — الليستة دي مالهاش نهاية، فمش خطوة تتعمل.|Slide 12 puts this question under \"Executable\" — that list never ends, so it is not a step that can be done."
 },
 {
  "id": "q29",
  "s": "s2",
  "t": "recall",
  "slide": 12,
  "ar": "الشرائح بتذكر استثناء لإيه في صفة «Terminating»؟",
  "en": "What exception does the deck give for \"terminating\"?",
  "o": [
   "عمليات مفيدة مالهاش نهاية زي متابعة العلامات الحيوية لمريض|Meaningful non-terminating processes such as monitoring a patient's vital signs.",
   "البرامج اللي بتاخد إدخال من المستخدم|Programs that read user input.",
   "البرامج اللي فيها while loop|Programs with a while loop.",
   "البرامج اللي بتطبع كتير|Programs that print a lot."
  ],
  "a": 0,
  "why": "الشريحة 12: «some meaningful non-terminating processes such as monitoring the vital signs of a patient».|Slide 12: \"some meaningful non-terminating processes such as monitoring the vital signs of a patient.\""
 },
 {
  "id": "q30",
  "s": "s2",
  "t": "recall",
  "slide": 12,
  "ar": "الخوارزميات المتوازية (parallel) إيه اللي بيختلف فيها عن صفة «Ordered»؟",
  "en": "What is different about parallel algorithms with respect to \"ordered\"?",
  "o": [
   "ممكن يكون ليها أكتر من مسار تنفيذ|They may have more than one execution path.",
   "مالهاش خطوات|They have no steps.",
   "بتنفّذ خطوة واحدة بس|They execute only one step.",
   "مبتنتهيش أبداً|They never terminate."
  ],
  "a": 0,
  "why": "الشريحة 12 بين قوسين: «In parallel algorithms, we may have more than one execution path».|Slide 12 in parentheses: \"In parallel algorithms, we may have more than one execution path.\""
 },
 {
  "id": "q31",
  "s": "s2",
  "t": "recall",
  "slide": 12,
  "ar": "الخوارزميات الـ nondeterministic بالنسبة لصفة «Ordered»:",
  "en": "Nondeterministic algorithms, with respect to \"ordered\":",
  "o": [
   "مش بتلتزم بالقيد ده|Do not conform to that restriction.",
   "بتلتزم أكتر من غيرها|Conform more strictly than others.",
   "هي نفس المتوازية بالظبط|Are exactly the same as parallel ones.",
   "مبتنفعش تبقى خوارزمية|Cannot be algorithms at all."
  ],
  "a": 0,
  "why": "الشريحة 12: «Some algorithms (nondeterministic algorithms) do not conform to this restriction».|Slide 12: \"Some algorithms (nondeterministic algorithms) do not conform to this restriction.\""
 },
 {
  "id": "q32",
  "s": "s2",
  "t": "recall",
  "slide": 13,
  "ar": "إيه وصف الـ Pseudocode في الشريحة 13؟",
  "en": "How does slide 13 describe pseudocode?",
  "o": [
   "نظام كتابة بديهي تتكتب فيه الأفكار بشكل غير رسمي، وأقل رسمية من لغة البرمجة|An intuitive notational system where ideas are expressed informally; less formal than the target language.",
   "تمثيل رسومي بالأسهم والأشكال|A graphical representation with arrows and shapes.",
   "كود Python جاهز للتشغيل|Ready-to-run Python code.",
   "لغة برمجة رسمية معتمدة|A formal, standardized programming language."
  ],
  "a": 0,
  "why": "الشريحة 13: intuitive، informal، less formal من اللغة الهدف، وأسهل وأوضح.|Slide 13: intuitive, informal, less formal than the target language, flexible and easy to understand."
 },
 {
  "id": "q33",
  "s": "s2",
  "t": "recall",
  "slide": 13,
  "ar": "الـ Flowchart في الشريحة 13 هو:",
  "en": "A flowchart, per slide 13, is:",
  "o": [
   "تمثيل رسومي للخوارزمية بيوضّح الانتقالات ومسارات التنفيذ|A graphical representation of an algorithm that shows transitions and execution paths.",
   "طريقة كتابة أفكار بشكل نصي غير رسمي|A way of writing ideas informally as text.",
   "نوع من أنواع الذاكرة|A kind of memory.",
   "اختصار لـ for loop|Short for a for loop."
  ],
  "a": 0,
  "why": "الشريحة 13: graphical representation، وبتدي طريقة بسيطة لتصوّر الانتقالات وتحليل مسارات التنفيذ.|Slide 13: a graphical representation that provides a simple way to visualize transitions and analyze execution paths."
 },
 {
  "id": "q34",
  "s": "s2",
  "t": "recall",
  "slide": 14,
  "ar": "في pseudocode مساحة الدايرة، أنهي خطوة بتحدد Pi = 3.14؟",
  "en": "In the circle-area pseudocode, which step sets Pi = 3.14?",
  "o": [
   "الخطوة 2|Step 2.",
   "الخطوة 1|Step 1.",
   "الخطوة 3|Step 3.",
   "الخطوة 4|Step 4."
  ],
  "a": 0,
  "why": "الخطوة 2: «Set Pi = 3.14» — ودي قيمة ثابتة، مش إدخال من المستخدم.|Step 2: \"Set Pi = 3.14\" — a constant, not user input."
 },
 {
  "id": "q35",
  "s": "s2",
  "t": "recall",
  "slide": 14,
  "ar": "في نفس المثال، الخطوة 1 بتعمل إيه؟",
  "en": "In the same example, what does step 1 do?",
  "o": [
   "تاخد نصف القطر من المستخدم|Get the radius from the user.",
   "تحسب المساحة|Calculate the area.",
   "تطبع المساحة|Print the area.",
   "تحدد قيمة Pi|Set the value of Pi."
  ],
  "a": 0,
  "why": "«Step 1: Get Radius from user» — ده الـ input في المسألة.|\"Step 1: Get Radius from user\" — that is the problem's input."
 },
 {
  "id": "q36",
  "s": "s2",
  "t": "recall",
  "slide": 15,
  "ar": "العلاقة الصحيحة لتحويل Fahrenheit لـ Celsius هي:",
  "en": "The correct relationship for converting Fahrenheit to Celsius is:",
  "o": [
   "C = 5/9 * (F - 32)",
   "C = (F - 32) * 9/5",
   "C = 9/5 * F + 32",
   "C = F * 5/9"
  ],
  "a": 0,
  "why": "الشريحة 15: T(°C) = (T(°F) - 32) × 5/9، والخطوة 2 بتكتبها C = 5/9 * (F-32).|Slide 15: T(°C) = (T(°F) - 32) × 5/9, and step 2 writes it as C = 5/9 * (F-32)."
 },
 {
  "id": "q37",
  "s": "s2",
  "t": "trace",
  "slide": 15,
  "ar": "لو F = 212، يبقى C = ؟",
  "en": "If F = 212, then C = ?",
  "o": [
   "100",
   "212",
   "32",
   "180"
  ],
  "a": 0,
  "why": "(212 − 32) × 5/9 = 180 × 5/9 = 100.|(212 − 32) × 5/9 = 180 × 5/9 = 100."
 },
 {
  "id": "q38",
  "s": "s2",
  "t": "trace",
  "slide": 15,
  "ar": "لو F = 32، يبقى C = ؟",
  "en": "If F = 32, then C = ?",
  "o": [
   "0",
   "32",
   "5/9",
   "100"
  ],
  "a": 0,
  "why": "(32 − 32) × 5/9 = 0 — وده نقطة تجميد الماء.|(32 − 32) × 5/9 = 0 — the freezing point of water."
 },
 {
  "id": "q39",
  "s": "s2",
  "t": "recall",
  "slide": 15,
  "ar": "في مسألة تحويل درجة الحرارة، إيه الـ input وإيه الـ output؟",
  "en": "In the temperature problem, what is the input and what is the output?",
  "o": [
   "الـ input درجة الحرارة بالفهرنهايت، والـ output بالمئوية|Input: the temperature in Fahrenheit. Output: the temperature in Celsius.",
   "الـ input بالمئوية، والـ output بالفهرنهايت|Input in Celsius, output in Fahrenheit.",
   "الاتنين إدخال|Both are inputs.",
   "الاتنين مخرجات|Both are outputs."
  ],
  "a": 0,
  "why": "الخطوة 1 بتاخد F من المستخدم، والخطوة 3 بتطبع C.|Step 1 gets F from the user; step 3 prints C."
 },
 {
  "id": "q40",
  "s": "s2",
  "t": "recall",
  "slide": 16,
  "ar": "في مثال X² و X³، إزاي بيتحسب XCube؟",
  "en": "In the X²/X³ example, how is XCube computed?",
  "o": [
   "XCube = XSquare * X",
   "XCube = X * X",
   "XCube = XSquare * XSquare",
   "XCube = XSquare / X"
  ],
  "a": 0,
  "why": "الشريحة 16: «Step 3: Set XCube = XSquare * X» — بيستخدم ناتج الخطوة اللي قبلها.|Slide 16: \"Step 3: Set XCube = XSquare * X\" — it uses the result of the previous step."
 },
 {
  "id": "q41",
  "s": "s2",
  "t": "error",
  "slide": 16,
  "ar": "لو عكسنا الخطوة 2 والخطوة 3 في مثال X² و X³، إيه المشكلة؟",
  "en": "If we swap step 2 and step 3 in the X²/X³ example, what goes wrong?",
  "o": [
   "الخطوة بقت بتستخدم XSquare قبل ما يتحسب|A step uses XSquare before it has been computed.",
   "مفيش مشكلة خالص|No problem at all.",
   "البرنامج هيطبع مرتين|The program would print twice.",
   "X هيبقى نص|X would become a string."
  ],
  "a": 0,
  "why": "XCube = XSquare * X محتاج XSquare موجود. الاعتماديات هي اللي بتحدد الترتيب (شريحة 7).|XCube = XSquare * X needs XSquare to exist. Dependencies determine the order (slide 7)."
 },
 {
  "id": "q42",
  "s": "s2",
  "t": "recall",
  "slide": 8,
  "ar": "في وصفة الأومليت بـ while، إيه الشرط اللي لازم يفضل صح عشان التكرار يكمل؟",
  "en": "In the while-loop omelette recipe, which condition must stay true for the loop to keep repeating?",
  "o": [
   "«not well mixed» — لسه مش مختلط كويس|\"not well mixed\".",
   "«hot pan» — الطاسة سخنة|\"hot pan\".",
   "«2 eggs» — بيضتين|\"2 eggs\".",
   "«grains of salt» — شوية ملح|\"grains of salt\"."
  ],
  "a": 0,
  "why": "الشريحة 8: «While not well mixed: mix together in the bowl» — والشرط هو اللي بيخلي الـ while تكرر.|Slide 8: \"While not well mixed: mix together in the bowl\" — the condition is what keeps the while iterating."
 },
 {
  "id": "q43",
  "s": "s2",
  "t": "recall",
  "slide": 9,
  "ar": "لو عايز تعمل ٥ أطباق أومليت، الشرائح بتستخدم أنهي نوع تكرار؟",
  "en": "To make five omelette plates, which kind of loop does the deck use?",
  "o": [
   "for loop بعدد مرات معروف|A for loop, repeating a known number of times.",
   "while loop بشرط|A while loop with a condition.",
   "مفيش تكرار|No loop at all.",
   "دالة جاهزة|A built-in function."
  ],
  "a": 0,
  "why": "الشريحة 9: «Repeat 5 times» — وده الـ for loop اللي بيتكرر عدد معروف من المرات.|Slide 9: \"Repeat 5 times\" — the for loop, which repeats a known number of times."
 },
 {
  "id": "q44",
  "s": "s2",
  "t": "recall",
  "slide": 7,
  "ar": "حسب الشريحة 7، تغيير ترتيب خطوات الوصفة:",
  "en": "According to slide 7, changing the order of a recipe's steps:",
  "o": [
   "ممكن يخرّبها — مش لازم دايماً|May ruin it — not always.",
   "بايظها دايماً|Always ruins it.",
   "مابيأثرش خالص|Never matters.",
   "بيخليها أسرع|Makes it faster."
  ],
  "a": 0,
  "why": "الشريحة بتكتب «changing order MAY ruin it» وبتسأل عن أمثلة من غير ما تجزم.|The slide writes \"changing order MAY ruin it\" and asks about examples without asserting an outcome."
 },
 {
  "id": "q45",
  "s": "s2",
  "t": "recall",
  "slide": 7,
  "ar": "إيه اللي بيحدد الترتيب الصح للخطوات؟",
  "en": "What determines the correct order of the steps?",
  "o": [
   "الاعتماديات: كل خطوة بتبني على اللي قبلها|Dependencies: each step builds on the previous ones.",
   "طول الخطوة|The length of each step.",
   "ترتيب الحروف|Alphabetical order.",
   "عدد الخطوات|The number of steps."
  ],
  "a": 0,
  "why": "الشريحة 7: «Dependencies (building on previous steps) is the key to determine the order».|Slide 7: \"Dependencies (building on previous steps) is the key to determine the order.\""
 },
 {
  "id": "q46",
  "s": "s2",
  "t": "combined",
  "slide": 7,
  "ar": "ليه الشريحة بتشبّه الوصفة بالخوارزمية؟",
  "en": "Why does the deck compare a recipe to an algorithm?",
  "o": [
   "لأن الاتنين سلسلة خطوات ليها ترتيب|Because both are a sequence of steps that has an order.",
   "لأن الاتنين بيتكتبوا بـ Python|Because both are written in Python.",
   "لأن الاتنين بيتنفذوا على الكمبيوتر|Because both run on a computer.",
   "لأن الاتنين مالهمش نهاية|Because neither terminates."
  ],
  "a": 0,
  "why": "الشريحة 7 بتقول المشترك: sequence of steps، وليه ترتيب، والترتيب بيتحدد بالاعتماديات.|Slide 7 states the common ground: a sequence of steps, with an order, and dependencies determine that order."
 },
 {
  "id": "q47",
  "s": "s3",
  "t": "recall",
  "slide": 17,
  "ar": "ليه الشرائح بتقول إن السوفتوير بيتبع نفس مفاهيم تقييم التعابير الرياضية؟",
  "en": "Why does the deck say software follows the same concepts as evaluating mathematical expressions?",
  "o": [
   "لأن السوفتوير اتطوّر الأول عشان يحل مسائل رياضية|Because software evolved first to serve solving mathematical problems.",
   "لأن الرياضيات أسهل من البرمجة|Because mathematics is easier than programming.",
   "لأن الكمبيوتر بيفهم الرياضيات بس|Because computers understand only mathematics.",
   "لأن كل البرامج بتتكتب بمعادلات|Because all programs are written as equations."
  ],
  "a": 0,
  "why": "الشريحة 17: «Software evolved first to serve solving mathematical problems. Therefore, it follows the main concepts of evaluating expressions».|Slide 17: \"Software evolved first to serve solving mathematical problems. Therefore, it follows the main concepts of evaluating expressions.\""
 },
 {
  "id": "q48",
  "s": "s3",
  "t": "recall",
  "slide": 17,
  "ar": "يعني إيه Substitution؟",
  "en": "What is substitution?",
  "o": [
   "إنك تحط قيمة الاسم مكانه وتكمّل خطوة خطوة|Replacing a name with its value and continuing step by step.",
   "إنك تغيّر اسم المتغير|Renaming a variable.",
   "إنك تحذف سطر من الكود|Deleting a line of code.",
   "إنك تطبع القيمة|Printing the value."
  ],
  "a": 0,
  "why": "الشريحة 17: «Substitution in mathematical expressions works the same way in code» — الاسم بيتشال وقيمته بتتحط مكانه.|Slide 17: \"Substitution in mathematical expressions works the same way in code\" — the name is replaced by its value."
 },
 {
  "id": "q49",
  "s": "s3",
  "t": "recall",
  "slide": 19,
  "ar": "في <span class=\"term\">math.exp(math.sqrt(x))</span>، إيه أول حاجة بتتحسب؟",
  "en": "In math.exp(math.sqrt(x)), what is computed first?",
  "o": [
   "math.sqrt(x)",
   "math.exp",
   "الاتنين مع بعض|Both at the same time",
   "اللي على الشمال|The leftmost one"
  ],
  "a": 0,
  "why": "الشريحة 19 بتمشي من جوّه لبرّه: أول حاجة math.sqrt(4) بترجع 2، وبعدها math.exp(2).|Slide 19 works inside-out: first math.sqrt(4) returns 2, then math.exp(2)."
 },
 {
  "id": "q50",
  "s": "s3",
  "t": "trace",
  "slide": 19,
  "ar": "<span class=\"term\">math.sqrt(4)</span> بترجع إيه؟",
  "en": "What does math.sqrt(4) return?",
  "o": [
   "2",
   "4",
   "16",
   "2.0 فقط كنص|2.0 as a string"
  ],
  "a": 0,
  "why": "الشريحة 19: «Function math.sqrt(4) ... returns back 2».|Slide 19: \"Function math.sqrt(4) ... returns back 2.\""
 },
 {
  "id": "q51",
  "s": "s3",
  "t": "trace",
  "slide": 19,
  "ar": "<span class=\"term\">math.exp(2)</span> بترجع إيه (زي ما الشريحة بتحسبها)؟",
  "en": "What does math.exp(2) return, as the slide computes it?",
  "o": [
   "7.38",
   "2.7182",
   "2",
   "4"
  ],
  "a": 0,
  "why": "الشريحة 19: «Function math.exp(2) ... returns back 7.38 which gets assigned to y». و2.7182 هي قيمة e نفسها، مش الناتج.|Slide 19: \"Function math.exp(2) ... returns back 7.38 which gets assigned to y.\" 2.7182 is the value of e itself, not the result."
 },
 {
  "id": "q52",
  "s": "s3",
  "t": "trace",
  "slide": 18,
  "ar": "x = 4 و y = e^√x — الناتج النهائي لـ y؟",
  "en": "With x = 4 and y = e^√x, the final value of y is?",
  "o": [
   "7.38",
   "2.7182",
   "4",
   "2"
  ],
  "a": 0,
  "why": "√4 = 2، و e² = 7.38. الشريحة بتمشي: e^√4 ← e^2 ← 2.7182² ← 7.38.|√4 = 2, and e² = 7.38. The slide goes: e^√4 → e^2 → 2.7182² → 7.38."
 },
 {
  "id": "q53",
  "s": "s3",
  "t": "recall",
  "slide": 19,
  "ar": "<span class=\"term\">import math</span> بتعمل إيه؟",
  "en": "What does import math do?",
  "o": [
   "بتستورد المكتبة اللي فيها الدوال الرياضية|It imports the library that contains the mathematical functions.",
   "بتحسب الجذر التربيعي|It computes a square root.",
   "بتطبع قيمة pi|It prints the value of pi.",
   "بتعرّف متغير اسمه math|It defines a variable named math."
  ],
  "a": 0,
  "why": "الشريحة 19: «import the library called math which contains mathematical functions».|Slide 19: \"import the library called math which contains mathematical functions.\""
 },
 {
  "id": "q54",
  "s": "s3",
  "t": "error",
  "slide": 19,
  "ar": "لو ناديت <span class=\"term\">math.sqrt(4)</span> من غير <span class=\"term\">import math</span>، إيه اللي يحصل؟",
  "en": "If you call math.sqrt(4) without import math, what happens?",
  "o": [
   "البرنامج بيفشل لأن math مش معرّفة|The program fails because math is not defined.",
   "بيطبع 2 عادي|It prints 2 anyway.",
   "بيطبع 0|It prints 0.",
   "بيشتغل بس ببطء|It runs, only slower."
  ],
  "a": 0,
  "why": "الشريحة 19: «Refer to the library before calling any function from inside it» — من غير الاستيراد الاسم math مش موجود.|Slide 19: \"Refer to the library before calling any function from inside it\" — without the import the name math does not exist."
 },
 {
  "id": "q55",
  "s": "s3",
  "t": "recall",
  "slide": 19,
  "ar": "<span class=\"term\">math.exp(x)</span> معناها إيه رياضيًا؟",
  "en": "What does math.exp(x) mean mathematically?",
  "o": [
   "e مرفوعة لأس x|e raised to the power x.",
   "x مرفوعة لأس 2|x squared.",
   "الجذر التربيعي لـ x|The square root of x.",
   "الأس الطبيعي لـ 10|The natural log of 10."
  ],
  "a": 0,
  "why": "الشريحة 19 بتعوّض math.exp(2) بـ e² وتساويها 7.38.|Slide 19 substitutes math.exp(2) with e² and evaluates it as 7.38."
 },
 {
  "id": "q56",
  "s": "s3",
  "t": "trace",
  "slide": 19,
  "ar": "لو x = 9، قيمة <span class=\"term\">math.exp(math.sqrt(x))</span> تكون حوالي كام؟",
  "en": "If x = 9, math.exp(math.sqrt(x)) is approximately?",
  "o": [
   "20.09",
   "3",
   "90.02",
   "7.39"
  ],
  "a": 0,
  "why": "√9 = 3، و e³ ≈ 20.09. (لو حسبتها بالعكس: √(e⁹) ≈ 90.02 — وده اللي يوضّح إن الترتيب مهم.)|√9 = 3, and e³ ≈ 20.09. (Reversed: √(e⁹) ≈ 90.02 — which shows the order matters.)"
 },
 {
  "id": "q57",
  "s": "s3",
  "t": "trace",
  "slide": 19,
  "ar": "لو x = 16، قيمة <span class=\"term\">math.exp(math.sqrt(x))</span> تكون حوالي كام؟",
  "en": "If x = 16, math.exp(math.sqrt(x)) is approximately?",
  "o": [
   "54.60",
   "4",
   "2",
   "16"
  ],
  "a": 0,
  "why": "√16 = 4، و e⁴ ≈ 54.60.|√16 = 4, and e⁴ ≈ 54.60."
 },
 {
  "id": "q58",
  "s": "s3",
  "t": "combined",
  "slide": 19,
  "ar": "<span class=\"term\">math.exp(math.sqrt(9))</span> و <span class=\"term\">math.sqrt(math.exp(9))</span> — إيه الصح؟",
  "en": "math.exp(math.sqrt(9)) versus math.sqrt(math.exp(9)) — which is true?",
  "o": [
   "النتايج مختلفة لأن ترتيب التقييم مختلف|The results differ because the evaluation order differs.",
   "النتايج متساوية دايماً|They are always equal.",
   "الاتنين بيدّوا خطأ|Both raise an error.",
   "التانية أسرع بس بنفس الناتج|The second is faster with the same result."
  ],
  "a": 0,
  "why": "الأولى = e³ ≈ 20.09، والتانية = √(e⁹) ≈ 90.02. التعويض بيمشي من جوّه لبرّه، فالترتيب بيغيّر الناتج.|The first is e³ ≈ 20.09; the second is √(e⁹) ≈ 90.02. Substitution runs inside-out, so order changes the result."
 },
 {
  "id": "q59",
  "s": "s3",
  "t": "trace",
  "slide": 19,
  "ar": "تمرين الشريحة: x = 4 و y = math.cos(math.exp(x/2-2)*math.pi)/math.sin(math.pi/2). قيمة y؟",
  "en": "The slide's exercise: x = 4 and y = math.cos(math.exp(x/2-2)*math.pi)/math.sin(math.pi/2). What is y?",
  "o": [
   "-1.0",
   "1.0",
   "0.0",
   "3.14"
  ],
  "a": 0,
  "why": "x/2-2 = 0، exp(0) = 1، 1*π = π، cos(π) = -1، sin(π/2) = 1، فـ y = -1/1 = -1.0.|x/2-2 = 0, exp(0) = 1, 1*π = π, cos(π) = -1, sin(π/2) = 1, so y = -1/1 = -1.0."
 },
 {
  "id": "q60",
  "s": "s3",
  "t": "trace",
  "slide": 19,
  "ar": "في نفس التمرين، قيمة <span class=\"term\">math.exp(x/2-2)</span> لما x = 4؟",
  "en": "In the same exercise, what is math.exp(x/2-2) when x = 4?",
  "o": [
   "1",
   "0",
   "7.38",
   "2"
  ],
  "a": 0,
  "why": "4/2-2 = 0، و e⁰ = 1.|4/2-2 = 0, and e⁰ = 1."
 },
 {
  "id": "q61",
  "s": "s3",
  "t": "trace",
  "slide": 19,
  "ar": "قيمة <span class=\"term\">math.cos(math.pi)</span>؟",
  "en": "What is math.cos(math.pi)?",
  "o": [
   "-1",
   "1",
   "0",
   "3.14"
  ],
  "a": 0,
  "why": "جيب تمام π = -1، وده اللي بيخلي ناتج التمرين سالب.|The cosine of π is -1, which is why the exercise comes out negative."
 },
 {
  "id": "q62",
  "s": "s3",
  "t": "trace",
  "slide": 19,
  "ar": "قيمة <span class=\"term\">math.sin(math.pi/2)</span>؟",
  "en": "What is math.sin(math.pi/2)?",
  "o": [
   "1",
   "0",
   "-1",
   "1.57"
  ],
  "a": 0,
  "why": "جيب π/2 = 1، فالقسمة على 1 مابتغيّرش الناتج.|The sine of π/2 is 1, so dividing by it does not change the result."
 },
 {
  "id": "q63",
  "s": "s3",
  "t": "recall",
  "slide": 19,
  "ar": "في تتبّع الشريحة 19، الخطوة الأولى إيه؟",
  "en": "In the slide 19 trace, what is step 1?",
  "o": [
   "القيمة 4 بتتخصص للمتغير x|4 is assigned to x.",
   "math.sqrt بتتحسب|math.sqrt is evaluated.",
   "y بتتطبع|y is printed.",
   "math بتتستورد|math is imported."
  ],
  "a": 0,
  "why": "الشريحة: «1. First 4 is assigned to x». التعويض بيبدأ بعد التخصيص.|The slide: \"1. First 4 is assigned to x.\" Substitution starts after assignment."
 },
 {
  "id": "q64",
  "s": "s3",
  "t": "recall",
  "slide": 18,
  "ar": "في سطور الشريحة 18: y = e^√4، بعدها y = e^2، بعدها y = 2.7182، بعدها y = 7.38. السطر «y = 2.7182» بيعمل إيه؟",
  "en": "On slide 18: y = e^√4, then y = e^2, then y = 2.7182, then y = 7.38. What does the line \"y = 2.7182\" do?",
  "o": [
   "بيعوّض عن e بقيمتها قبل الحساب|It replaces e with its value before computing.",
   "ده الناتج النهائي|It is the final answer.",
   "بيعرّف متغير جديد اسمه y|It defines a new variable named y.",
   "ده خطأ في الشريحة|It is an error in the slide."
  ],
  "a": 0,
  "why": "الشريحة بتستبدل e بـ 2.7182 وبعدها بتحسب 2.7182² = 7.38. الناتج النهائي هو 7.38.|The slide replaces e with 2.7182 and then computes 2.7182² = 7.38. The final answer is 7.38."
 },
 {
  "id": "q65",
  "s": "s4",
  "t": "recall",
  "slide": 20,
  "ar": "الذاكرة بتتقسم لإيه؟",
  "en": "Memory is divided into what?",
  "o": [
   "bytes",
   "variables",
   "files",
   "functions"
  ],
  "a": 0,
  "why": "الشريحة 20: «Memory is divided into bytes».|Slide 20: \"Memory is divided into bytes.\""
 },
 {
  "id": "q66",
  "s": "s4",
  "t": "recall",
  "slide": 20,
  "ar": "عنوان كل بايت بيتكتب بأي نظام؟",
  "en": "Each byte's address is represented in which system?",
  "o": [
   "الأرقام الثنائية (binary)|Binary numbers.",
   "الأرقام العشرية|Decimal numbers.",
   "الحروف اللاتينية|Latin letters.",
   "النظام الست عشري فقط|Hexadecimal only."
  ],
  "a": 0,
  "why": "الشريحة 20: «Each byte has its own address represented by binary numbers».|Slide 20: \"Each byte has its own address represented by binary numbers.\""
 },
 {
  "id": "q67",
  "s": "s4",
  "t": "recall",
  "slide": 20,
  "ar": "كام بايت بيكوّنوا memory location لتخزين عدد صحيح أو عشري؟",
  "en": "How many bytes form a memory location for an integer or a floating number?",
  "o": [
   "4 أو 8|4 or 8.",
   "1 أو 2|1 or 2.",
   "16 بس|16 only.",
   "2 أو 4|2 or 4."
  ],
  "a": 0,
  "why": "الشريحة 20: «4 or 8 bytes form a memory location to store integer or floating (Ex 10.2345) numbers».|Slide 20: \"4 or 8 bytes form a memory location to store integer or floating (Ex 10.2345) numbers.\""
 },
 {
  "id": "q68",
  "s": "s4",
  "t": "recall",
  "slide": 21,
  "ar": "إيه تعريف الـ Variable؟",
  "en": "What is a variable?",
  "o": [
   "مساحة ليها اسم لتخزين قيمة|A named space for storing a value.",
   "نوع من أنواع الذاكرة الخارجية|A kind of secondary memory.",
   "دالة جاهزة في Python|A built-in Python function.",
   "عنوان بيتكتب بالثنائي|An address written in binary."
  ],
  "a": 0,
  "why": "الشريحة 21: «Variable: a named space for storing a value».|Slide 21: \"Variable: a named space for storing a value.\""
 },
 {
  "id": "q69",
  "s": "s4",
  "t": "recall",
  "slide": 21,
  "ar": "اسم المتغير لازم يبدأ بـ:",
  "en": "A variable name must start with:",
  "o": [
   "حرف أو _|A letter or _",
   "رقم|A digit",
   "علامة ناقص|A minus sign",
   "أي رمز|Any symbol"
  ],
  "a": 0,
  "why": "الشريحة 21: «Must start with a letter or _».|Slide 21: \"Must start with a letter or _.\""
 },
 {
  "id": "q70",
  "s": "s4",
  "t": "recall",
  "slide": 21,
  "ar": "أنهي اسم من دول غير صالح؟",
  "en": "Which of these names is not valid?",
  "o": [
   "3xyz",
   "ab2cd",
   "a12345",
   "AbCdE1234"
  ],
  "a": 0,
  "why": "3xyz بيبدأ برقم. التلاتة التانيين كلهم بيبدأوا بحرف وفي منهم أرقام في النص، وده مسموح.|3xyz starts with a digit. The other three start with a letter and contain digits later, which is allowed."
 },
 {
  "id": "q71",
  "s": "s4",
  "t": "recall",
  "slide": 21,
  "ar": "في Python، المتغيرين area و Area:",
  "en": "In Python, the variables area and Area are:",
  "o": [
   "مختلفين، لأن اللغة case sensitive|Different, because the language is case sensitive.",
   "نفس المتغير|The same variable.",
   "غلط استخدام واحد منهم|Both invalid.",
   "بيتعاملوا كأرقام|Treated as numbers."
  ],
  "a": 0,
  "why": "الشريحة 21: «Python (as well as most others) is case sensitive (area and Area are different)».|Slide 21: \"Python (as well as most others) is case sensitive (area and Area are different).\""
 },
 {
  "id": "q72",
  "s": "s4",
  "t": "recall",
  "slide": 21,
  "ar": "ليه x-y مش اسم متغير صالح؟",
  "en": "Why is x-y not a valid variable name?",
  "o": [
   "الشرطة مش من الحروف ولا الأرقام ولا _|The hyphen is not a letter, a digit, or _",
   "بيبدأ بحرف|It starts with a letter",
   "طويل جداً|It is too long",
   "فيه حرف كبير|It has an uppercase letter"
  ],
  "a": 0,
  "why": "الشريحة 21 بتسمح بحروف وأرقام و _ بس. x-y شكله طرح، مش اسم واحد.|Slide 21 allows letters, digits and _ only. x-y reads as a subtraction, not a single name."
 },
 {
  "id": "q73",
  "s": "s4",
  "t": "recall",
  "slide": 21,
  "ar": "الشريحة 21 بتقول استخدم أسماء معبّرة وابعد عن إيه؟",
  "en": "Slide 21 says use meaningful names and avoid what?",
  "o": [
   "الـ reserved words|Reserved words.",
   "الحروف الكبيرة|Uppercase letters.",
   "الأرقام|Digits.",
   "الـ _|The _ character."
  ],
  "a": 0,
  "why": "«Use meaningful variable names (avoid reserved words)» — الكلمات المحجوزة للغة نفسها.|\"Use meaningful variable names (avoid reserved words)\" — words the language reserves for itself."
 },
 {
  "id": "q74",
  "s": "s4",
  "t": "trace",
  "slide": 22,
  "ar": "x = 4 و y = x * 2. قيمة y بالتعويض؟",
  "en": "x = 4 and y = x * 2. By substitution, y is?",
  "o": [
   "8",
   "42",
   "x2",
   "4"
  ],
  "a": 0,
  "why": "بتعوّض عن x بقيمتها: y = 4 * 2 = 8.|Substitute x with its value: y = 4 * 2 = 8."
 },
 {
  "id": "q75",
  "s": "s4",
  "t": "trace",
  "slide": 22,
  "ar": "x = 4. ناتج <span class=\"term\">type(x)</span>؟",
  "en": "x = 4. What does type(x) return?",
  "o": [
   "int",
   "float",
   "str",
   "bool"
  ],
  "a": 0,
  "why": "4 عدد صحيح من غير علامة عشرية، فنوعه int.|4 is a whole number with no decimal point, so its type is int."
 },
 {
  "id": "q76",
  "s": "s4",
  "t": "trace",
  "slide": 23,
  "ar": "x = 4.0. ناتج <span class=\"term\">type(x)</span>؟",
  "en": "x = 4.0. What does type(x) return?",
  "o": [
   "float",
   "int",
   "str",
   "double"
  ],
  "a": 0,
  "why": "النقطة العشرية بتخلي القيمة float حتى لو الكسر صفر.|The decimal point makes the value a float even when the fraction is zero."
 },
 {
  "id": "q77",
  "s": "s4",
  "t": "trace",
  "slide": 23,
  "ar": "x = 4.0 و y = x * 2. قيمة y ونوعها؟",
  "en": "x = 4.0 and y = x * 2. What is y and its type?",
  "o": [
   "8.0 ونوعه float|8.0, and its type is float.",
   "8 ونوعه int|8, and its type is int.",
   "8.0 ونوعه int|8.0, and its type is int.",
   "42 ونوعه str|42, and its type is str."
  ],
  "a": 0,
  "why": "الشريحة 23: x = 4.0 و y = x * 2 بتطلع 8.0 — الـ float بيفضل float.|Slide 23: x = 4.0 and y = x * 2 gives 8.0 — the float stays a float."
 },
 {
  "id": "q78",
  "s": "s4",
  "t": "trace",
  "slide": 22,
  "ar": "x = 4. ناتج <span class=\"term\">type(x * 2)</span>؟",
  "en": "x = 4. What does type(x * 2) return?",
  "o": [
   "int",
   "float",
   "str",
   "None"
  ],
  "a": 0,
  "why": "بتعوّض الأول: x*2 = 8، ونوع 8 هو int.|Substitute first: x*2 = 8, and the type of 8 is int."
 },
 {
  "id": "q79",
  "s": "s4",
  "t": "trace",
  "slide": 24,
  "ar": "x = 'A'. ناتج <span class=\"term\">x * 2</span>؟",
  "en": "x = 'A'. What is x * 2?",
  "o": [
   "'AA'",
   "'A2'",
   "2",
   "خطأ|An error"
  ],
  "a": 0,
  "why": "ضرب النص في عدد بيكرره. الشريحة 24 بتعرض x*2 كنص مكرر.|Multiplying a string by a number repeats it. Slide 24 shows x*2 as the repeated string."
 },
 {
  "id": "q80",
  "s": "s4",
  "t": "trace",
  "slide": 24,
  "ar": "x = '4'. ناتج <span class=\"term\">x * 2</span>؟",
  "en": "x = '4'. What is x * 2?",
  "o": [
   "'44'",
   "8",
   "'8'",
   "خطأ|An error"
  ],
  "a": 0,
  "why": "'4' نص، مش رقم — فالتكرار بيدّي '44' مش 8.|'4' is a string, not a number — repetition gives '44', not 8."
 },
 {
  "id": "q81",
  "s": "s4",
  "t": "trace",
  "slide": 24,
  "ar": "x = 'A'. ناتج <span class=\"term\">x + '3'</span>؟",
  "en": "x = 'A'. What is x + '3'?",
  "o": [
   "'A3'",
   "'A 3'",
   "خطأ لأن الأنواع مختلفة|An error, because the types differ",
   "3"
  ],
  "a": 0,
  "why": "نص + نص = دمج (concatenation) من غير مسافة: 'A3'.|String + string is concatenation with no space: 'A3'."
 },
 {
  "id": "q82",
  "s": "s4",
  "t": "error",
  "slide": 24,
  "ar": "x = 'A'. إيه اللي بيحصل في <span class=\"term\">x + 3</span>؟",
  "en": "x = 'A'. What happens with x + 3?",
  "o": [
   "خطأ، لأنك بتجمع نص برقم|An error, because you are adding a string and a number.",
   "بيطبع A3|It prints A3.",
   "بيطبع A|It prints A.",
   "بيطبع 3|It prints 3."
  ],
  "a": 0,
  "why": "الشريحة 24 بتحط x + 3 كسؤال: جمع نص ورقم من غير تحويل مش بيشتغل — لازم str(3) الأول.|Slide 24 poses x + 3 as a question: adding a string and a number without conversion does not work — you need str(3) first."
 },
 {
  "id": "q83",
  "s": "s4",
  "t": "trace",
  "slide": 25,
  "ar": "ناتج <span class=\"term\">int('4')</span>؟",
  "en": "What is int('4')?",
  "o": [
   "4",
   "'4'",
   "4.0",
   "خطأ|An error"
  ],
  "a": 0,
  "why": "الشريحة 25: int('4') بتحوّل النص لعدد صحيح 4.|Slide 25: int('4') converts the string to the integer 4."
 },
 {
  "id": "q84",
  "s": "s4",
  "t": "trace",
  "slide": 25,
  "ar": "ناتج <span class=\"term\">int(4.5)</span>؟",
  "en": "What is int(4.5)?",
  "o": [
   "4",
   "5",
   "4.5",
   "'4.5'"
  ],
  "a": 0,
  "why": "الشريحة 25: int(4.5) = 4 — بيقطع الكسر، مش بيقرّب.|Slide 25: int(4.5) = 4 — it truncates, it does not round."
 },
 {
  "id": "q85",
  "s": "s4",
  "t": "trace",
  "slide": 25,
  "ar": "ناتج <span class=\"term\">float('4.2')</span>؟",
  "en": "What is float('4.2')?",
  "o": [
   "4.2",
   "'4.2'",
   "4",
   "42"
  ],
  "a": 0,
  "why": "الشريحة 25: float('4.2') = 4.2 كعدد عشري.|Slide 25: float('4.2') = 4.2 as a floating number."
 },
 {
  "id": "q86",
  "s": "s4",
  "t": "trace",
  "slide": 25,
  "ar": "ناتج <span class=\"term\">float('4')</span>؟",
  "en": "What is float('4')?",
  "o": [
   "4.0",
   "4",
   "'4'",
   "خطأ|An error"
  ],
  "a": 0,
  "why": "الشريحة 25: float('4') = 4.0 — بيحوّل لعدد عشري، فبيضيف النقطة.|Slide 25: float('4') = 4.0 — it converts to a floating number, so the decimal point appears."
 },
 {
  "id": "q87",
  "s": "s4",
  "t": "trace",
  "slide": 25,
  "ar": "ناتج <span class=\"term\">str(4.2)</span>؟",
  "en": "What is str(4.2)?",
  "o": [
   "'4.2'",
   "4.2",
   "4",
   "خطأ|An error"
  ],
  "a": 0,
  "why": "الشريحة 25: str(4.2) بتحوّل الرقم لنص '4.2'.|Slide 25: str(4.2) turns the number into the string '4.2'."
 },
 {
  "id": "q88",
  "s": "s4",
  "t": "trace",
  "slide": 25,
  "ar": "ناتج <span class=\"term\">'Area=' + str(4.2)</span>؟",
  "en": "What is 'Area=' + str(4.2)?",
  "o": [
   "'Area=4.2'",
   "'Area= 4.2'",
   "خطأ|An error",
   "'Area=4'"
  ],
  "a": 0,
  "why": "الشريحة 25: الناتج 'Area=4.2' — والـ str هي اللي خلت الجمع ممكن.|Slide 25: the result is 'Area=4.2' — str is what made the addition possible."
 },
 {
  "id": "q89",
  "s": "s4",
  "t": "recall",
  "slide": 24,
  "ar": "أنهي قيمة من دول نص (string)؟",
  "en": "Which of these values is a string?",
  "o": [
   "'4'",
   "4",
   "4.0",
   "int(4)"
  ],
  "a": 0,
  "why": "العلامات حوالين الرقم بتخليه نص. 4 لوحدها int و4.0 float.|The quotes around the digit make it a string. Plain 4 is an int and 4.0 is a float."
 },
 {
  "id": "q90",
  "s": "s4",
  "t": "combined",
  "slide": 20,
  "ar": "في رسم الذاكرة (شريحة 20)، إيه علاقة الاسم زي x بالـ memory location؟",
  "en": "In the memory diagram (slide 20), what is the relation between a name like x and the memory location?",
  "o": [
   "الاسم بيدل على المكان اللي فيه القيمة|The name refers to the location that holds the value.",
   "الاسم هو القيمة نفسها|The name is the value itself.",
   "الاسم هو عنوان البايت بالثنائي|The name is the byte address in binary.",
   "الاسم بيتخزن في الـ ALU|The name is stored in the ALU."
  ],
  "a": 0,
  "why": "الشريحة 20: «Software programs use letters and numbers to name the memory location» — الاسم عنوان مقروء، والقيمة جوه المكان.|Slide 20: \"Software programs use letters and numbers to name the memory location\" — the name is a readable address; the value sits inside the location."
 },
 {
  "id": "q91",
  "s": "s5",
  "t": "recall",
  "slide": 26,
  "ar": "لو المستخدم كتب 5 في <span class=\"term\">input()</span>، إيه نوع القيمة اللي بترجع؟",
  "en": "If the user types 5 into input(), what type does it return?",
  "o": [
   "نص (string)|A string.",
   "عدد صحيح (int)|An integer.",
   "عدد عشري (float)|A float.",
   "حسب اللي كتبه|Whatever they typed."
  ],
  "a": 0,
  "why": "الشريحة 26: «Note: the default input is string data type».|Slide 26: \"Note: the default input is string data type.\""
 },
 {
  "id": "q92",
  "s": "s5",
  "t": "recall",
  "slide": 26,
  "ar": "إيه دور <span class=\"term\">'Enter height: '</span> جوه <span class=\"term\">input()</span>؟",
  "en": "What is the role of 'Enter height: ' inside input()?",
  "o": [
   "الرسالة اللي بتظهر للمستخدم|The message shown to the user.",
   "اسم مكان الذاكرة|The name of the memory location.",
   "الكلمة اللي بتوقف البرنامج|The keyword that pauses the program.",
   "القيمة الافتراضية للإدخال|The default value of the input."
  ],
  "a": 0,
  "why": "الشريحة 26 بتسميها «Message to the user».|Slide 26 labels it \"Message to the user\"."
 },
 {
  "id": "q93",
  "s": "s5",
  "t": "recall",
  "slide": 26,
  "ar": "كلمة <span class=\"term\">input</span> بتعمل إيه في تنفيذ البرنامج؟",
  "en": "What does the keyword input do to program execution?",
  "o": [
   "بتوقف التنفيذ لحد ما تاخد إدخال من الكيبورد|It holds execution to get input from the keyboard.",
   "بتطبع الناتج على الشاشة|It prints output to the screen.",
   "بتحوّل النص لرقم|It converts the text to a number.",
   "بتستورد مكتبة|It imports a library."
  ],
  "a": 0,
  "why": "الشريحة 26: «Keyword to hold the program execution to get input from the keyboard».|Slide 26: \"Keyword to hold the program execution to get input from the keyboard.\""
 },
 {
  "id": "q94",
  "s": "s5",
  "t": "recall",
  "slide": 27,
  "ar": "<span class=\"term\">int(input('Enter height: '))</span> بتعمل إيه زيادة عن <span class=\"term\">input()</span>؟",
  "en": "What does int(input('Enter height: ')) do that input() alone does not?",
  "o": [
   "بتحوّل النص اللي رجع لعدد صحيح|It converts the returned string to an integer.",
   "بتطبع الرسالة مرتين|It prints the message twice.",
   "بتخزن النص في int|It stores the string inside int.",
   "بتمنع المستخدم يكتب نص|It stops the user typing text."
  ],
  "a": 0,
  "why": "الشريحة 27: int('5') = 5 — الـ int بتحوّل النص اللي رجع من الـ input.|Slide 27: int('5') = 5 — int converts the string that input returned."
 },
 {
  "id": "q95",
  "s": "s5",
  "t": "trace",
  "slide": 27,
  "ar": "h = int(input('Enter height: ')) والمستخدم كتب 5. نوع h؟",
  "en": "h = int(input('Enter height: ')) and the user types 5. What is the type of h?",
  "o": [
   "int",
   "str",
   "float",
   "'5'"
  ],
  "a": 0,
  "why": "الـ int حوّلت النص، فـ h بقت عدد صحيح 5.|int converted the string, so h now holds the integer 5."
 },
 {
  "id": "q96",
  "s": "s5",
  "t": "recall",
  "slide": 27,
  "ar": "تمرين الشريحة 27: جملة تاخد نصف القطر من المستخدم وتخزنه في R؟",
  "en": "Slide 27 exercise: a statement that takes the radius from the user and stores it in R?",
  "o": [
   "R = int(input('Enter radius: '))",
   "R = input('Enter radius: ')",
   "input('Enter radius: ')",
   "R = print('Enter radius: ')"
  ],
  "a": 0,
  "why": "زي نمط الشريحة 27 بالظبط: تخزين في مكان اسمه R وتحويل بـ int. الاختيار التاني بيخزن نص.|Exactly the slide 27 pattern: store in R and convert with int. The second choice stores a string."
 },
 {
  "id": "q97",
  "s": "s5",
  "t": "trace",
  "slide": 28,
  "ar": "h = 5. ناتج <span class=\"term\">print(h)</span>؟",
  "en": "h = 5. What does print(h) output?",
  "o": [
   "5",
   "h",
   "'5'",
   "خطأ|An error"
  ],
  "a": 0,
  "why": "الشريحة 28: print(h) بتطبع قيمة h اللي في الذاكرة، يعني 5.|Slide 28: print(h) prints the value of h in memory, which is 5."
 },
 {
  "id": "q98",
  "s": "s5",
  "t": "trace",
  "slide": 29,
  "ar": "h = 5. ناتج <span class=\"term\">print('Height = ' + str(h))</span>؟",
  "en": "h = 5. What does print('Height = ' + str(h)) output?",
  "o": [
   "Height = 5",
   "Height =5",
   "Height = '5'",
   "خطأ|An error"
  ],
  "a": 0,
  "why": "الشريحة 29: الناتج «Height = 5» — المسافة جاية من النص نفسه.|Slide 29: the output is \"Height = 5\" — the space comes from the string itself."
 },
 {
  "id": "q99",
  "s": "s5",
  "t": "recall",
  "slide": 29,
  "ar": "ليه محتاجين <span class=\"term\">str(h)</span> في الصيغة اللي بالـ +؟",
  "en": "Why is str(h) needed in the + form?",
  "o": [
   "لأن الـ + بيدمج نصوص بس، مش نص مع رقم|Because + joins strings only, not a string with a number.",
   "لأن h نص أصلاً|Because h is already a string.",
   "عشان يطبع h في سطر جديد|To print h on a new line.",
   "عشان يقرّب الرقم|To round the number."
  ],
  "a": 0,
  "why": "الـ + بين نص ورقم بيدي خطأ، فبنحوّل الرقم لنص الأول.|+ between a string and a number raises an error, so the number is converted to a string first."
 },
 {
  "id": "q100",
  "s": "s5",
  "t": "recall",
  "slide": 29,
  "ar": "في <span class=\"term\">print('Height =', h)</span>، إيه اللي مش محتاجينه؟",
  "en": "In print('Height =', h), what is not needed?",
  "o": [
   "تحويل النوع بـ str|A type conversion with str.",
   "الفاصلة|The comma.",
   "الرسالة النصية|The text message.",
   "اسم المتغير|The variable name."
  ],
  "a": 0,
  "why": "الشريحة 29: «No type conversion needed» مع الفاصلة.|Slide 29: \"No type conversion needed\" with the comma."
 },
 {
  "id": "q101",
  "s": "s5",
  "t": "recall",
  "slide": 29,
  "ar": "الفاصلة في <span class=\"term\">print</span> بتضيف إيه أوتوماتيك بين العناصر؟",
  "en": "The comma inside print automatically adds what between the elements?",
  "o": [
   "مسافة|A space.",
   "سطر جديد|A new line.",
   "فاصلة|A comma.",
   "لا حاجة|Nothing."
  ],
  "a": 0,
  "why": "الشريحة 29: «Automatically inserts space between the elements».|Slide 29: \"Automatically inserts space between the elements.\""
 },
 {
  "id": "q102",
  "s": "s5",
  "t": "trace",
  "slide": 29,
  "ar": "h = 5 و a = 102. ناتج <span class=\"term\">print('Height =', h, 'and area =', a)</span>؟",
  "en": "h = 5 and a = 102. What does print('Height =', h, 'and area =', a) output?",
  "o": [
   "Height = 5 and area = 102",
   "Height =5 and area =102",
   "Height = 5 and area = 102 مع فاصلات|Height = 5 and area = 102 with commas between them",
   "خطأ|An error"
  ],
  "a": 0,
  "why": "ده ناتج الشريحة 29 بالحرف.|That is slide 29's output exactly."
 },
 {
  "id": "q103",
  "s": "s5",
  "t": "error",
  "slide": 29,
  "ar": "h = 5. إيه اللي بيحصل في <span class=\"term\">print('Height = ' + h)</span>؟",
  "en": "h = 5. What happens with print('Height = ' + h)?",
  "o": [
   "خطأ، لأن الـ + بين نص ورقم مش مسموح|An error, because + between a string and a number is not allowed.",
   "بيطبع Height = 5|It prints Height = 5.",
   "بيطبع Height =|It prints Height =.",
   "بيطبع 5|It prints 5."
  ],
  "a": 0,
  "why": "نفس سبب الحاجة لـ str في الشريحة 29: الجمع بين نص ورقم مش بيشتغل.|Same reason slide 29 needs str: adding a string and a number does not work."
 },
 {
  "id": "q104",
  "s": "s5",
  "t": "trace",
  "slide": 26,
  "ar": "h = input('Enter height: ') والمستخدم كتب 5. ناتج <span class=\"term\">h * 2</span>؟",
  "en": "h = input('Enter height: ') and the user types 5. What is h * 2?",
  "o": [
   "'55'",
   "10",
   "7",
   "خطأ|An error"
  ],
  "a": 0,
  "why": "h نص، وضرب النص في عدد بيكرره: '5' * 2 = '55' — مش 10.|h is a string, and multiplying a string by a number repeats it: '5' * 2 = '55', not 10."
 },
 {
  "id": "q105",
  "s": "s5",
  "t": "trace",
  "slide": 24,
  "ar": "ناتج <span class=\"term\">print('5' * 2)</span>؟",
  "en": "What does print('5' * 2) output?",
  "o": [
   "55",
   "10",
   "'5' * 2",
   "خطأ|An error"
  ],
  "a": 0,
  "why": "نفس قاعدة الشريحة 24: نص × عدد = تكرار النص.|Same rule as slide 24: string × number repeats the string."
 },
 {
  "id": "q106",
  "s": "s5",
  "t": "recall",
  "slide": 26,
  "ar": "h = input('Enter height: ') والمستخدم كتب 5. القيمة اللي في h؟",
  "en": "h = input('Enter height: ') and the user types 5. What does h hold?",
  "o": [
   "النص '5'|The string '5'",
   "العدد 5|The number 5",
   "العدد 5.0|The number 5.0",
   "لا شيء|Nothing"
  ],
  "a": 0,
  "why": "الشريحة 26 بتوضّح إن h بياخد '5' كنص.|Slide 26 shows h taking '5' as a string."
 },
 {
  "id": "q107",
  "s": "s5",
  "t": "combined",
  "slide": 27,
  "ar": "لو عايز تقرأ نصف القطر كعدد عشري (زي 2.5) بدل صحيح، تكتب إيه؟",
  "en": "To read the radius as a decimal number (like 2.5) instead of a whole number, you write:",
  "o": [
   "r = float(input('Enter radius: '))",
   "r = int(input('Enter radius: '))",
   "r = input('Enter radius: ')",
   "r = str(input('Enter radius: '))"
  ],
  "a": 0,
  "why": "نفس نمط الشريحة 27 بس بـ float بدل int، عشان تقبل الكسر العشري.|The slide 27 pattern with float instead of int, so a decimal fraction is accepted."
 },
 {
  "id": "q108",
  "s": "s5",
  "t": "combined",
  "slide": 29,
  "ar": "<span class=\"term\">print('Height = ' + str(h))</span> و <span class=\"term\">print('Height =', h)</span> — إيه الصح؟",
  "en": "print('Height = ' + str(h)) versus print('Height =', h) — which is true?",
  "o": [
   "الاتنين بيطبعوا نفس الشكل «Height = 5»|Both print the same thing: \"Height = 5\".",
   "الأولى بس اللي شغالة|Only the first works.",
   "التانية بس اللي شغالة|Only the second works.",
   "الاتنين بيطبعوا من غير مسافة|Both print with no space."
  ],
  "a": 0,
  "why": "الشريحة 29 بتعرض الاتنين بنفس الناتج: المسافة مرة جاية من النص، ومرة من الفاصلة.|Slide 29 shows both with the same output: the space comes from the string in one case and from the comma in the other."
 },
 {
  "id": "q109",
  "s": "s6",
  "t": "recall",
  "slide": 30,
  "ar": "<span class=\"term\">**</span> في Python معناها إيه؟",
  "en": "What does ** mean in Python?",
  "o": [
   "الأس (exponentiation)|Exponentiation.",
   "الضرب|Multiplication.",
   "القسمة|Division.",
   "الباقي|Remainder."
  ],
  "a": 0,
  "why": "الشريحة 30: «** Exponentiation (5**2 is 25)».|Slide 30: \"** Exponentiation (5**2 is 25).\""
 },
 {
  "id": "q110",
  "s": "s6",
  "t": "recall",
  "slide": 30,
  "ar": "<span class=\"term\">//</span> معناها إيه؟",
  "en": "What does // mean?",
  "o": [
   "القسمة اللي بترمي الكسر (floor division)|Floor division.",
   "القسمة العادية|Ordinary division.",
   "الأس|Exponentiation.",
   "الباقي|Remainder."
  ],
  "a": 0,
  "why": "الشريحة 30: «*, /, // Multiplication, division, and floor division» — والتالتة floor division.|Slide 30: \"*, /, // Multiplication, division, and floor division\" — the third is floor division."
 },
 {
  "id": "q111",
  "s": "s6",
  "t": "trace",
  "slide": 30,
  "ar": "ناتج <span class=\"term\">5 / 2</span>؟",
  "en": "What is 5 / 2?",
  "o": [
   "2.5",
   "2",
   "3",
   "25"
  ],
  "a": 0,
  "why": "الـ / قسمة عادية بترجع الناتج بالكسر، يعني float.|/ is ordinary division and keeps the fraction, so the result is a float."
 },
 {
  "id": "q112",
  "s": "s6",
  "t": "trace",
  "slide": 30,
  "ar": "x = 4; y = 3.5; z = 2. ناتج <span class=\"term\">a = x + y - 5 / (3+z)</span>؟",
  "en": "x = 4; y = 3.5; z = 2. What is a = x + y - 5 / (3+z)?",
  "o": [
   "6.5",
   "7.5",
   "4.5",
   "8.5"
  ],
  "a": 0,
  "why": "(3+z) = 5، و5/5 = 1، يبقى 4 + 3.5 - 1 = 6.5 — وده اللي في ذاكرة الشريحة.|(3+z) = 5, and 5/5 = 1, so 4 + 3.5 - 1 = 6.5 — the value the slide's memory shows."
 },
 {
  "id": "q113",
  "s": "s6",
  "t": "trace",
  "slide": 30,
  "ar": "وبعدين <span class=\"term\">b = a + x / 2</span> لما a = 6.5 و x = 4؟",
  "en": "Then b = a + x / 2 with a = 6.5 and x = 4?",
  "o": [
   "8.5",
   "10.5",
   "6.5",
   "4.5"
  ],
  "a": 0,
  "why": "x/2 = 2، يبقى 6.5 + 2 = 8.5 — زي ذاكرة الشريحة.|x/2 = 2, so 6.5 + 2 = 8.5 — matching the slide's memory."
 },
 {
  "id": "q114",
  "s": "s6",
  "t": "recall",
  "slide": 30,
  "ar": "في <span class=\"term\">x + y - 5 / (3+z)</span>، إيه أول حاجة بتتحسب؟",
  "en": "In x + y - 5 / (3+z), what is computed first?",
  "o": [
   "(3+z)",
   "5 / (3+z)",
   "x + y",
   "y - 5"
  ],
  "a": 0,
  "why": "الأقواس الأول، وبعدها القسمة، وبعدها الجمع والطرح.|Parentheses first, then the division, then addition and subtraction."
 },
 {
  "id": "q115",
  "s": "s6",
  "t": "recall",
  "slide": 30,
  "ar": "الفاصلة المنقوطة <span class=\"term\">;</span> بتعمل إيه؟",
  "en": "What does the semicolon ; do?",
  "o": [
   "بتفصل أكتر من جملة في سطر واحد|It separates multiple statements on one line.",
   "بتنهي البرنامج|It ends the program.",
   "بتطبع الناتج|It prints the result.",
   "بتعرّف متغير|It declares a variable."
  ],
  "a": 0,
  "why": "الشريحة 30: «(semicolon can be used to separate multiple lines)» — زي x=4; y=3.5; z=2.|Slide 30: \"(semicolon can be used to separate multiple lines)\" — as in x=4; y=3.5; z=2."
 },
 {
  "id": "q116",
  "s": "s6",
  "t": "recall",
  "slide": 30,
  "ar": "حسب الشريحة 30، العمليات بتتنفذ إزاي؟",
  "en": "According to slide 30, how are operations executed?",
  "o": [
   "واحدة في المرة حسب الـ precedence|One at a time, according to precedence.",
   "كلها مع بعض|All at once.",
   "من اليمين للشمال دايماً|Always right to left.",
   "بترتيب كتابتها بس|In the order written only."
  ],
  "a": 0,
  "why": "الشريحة: «Operations are executed only one at a time according to their precedence (priority)» — وبترجع للـ precedence في محاضرة جاية.|The slide: \"Operations are executed only one at a time according to their precedence (priority)\" — and defers precedence to a future lecture."
 },
 {
  "id": "q117",
  "s": "s6",
  "t": "arith",
  "slide": 30,
  "ar": "ناتج <span class=\"term\">17 // 5</span>؟",
  "en": "What is 17 // 5?",
  "o": [
   "3",
   "3.4",
   "4",
   "2"
  ],
  "a": 0,
  "why": "الـ // بترمي الكسر: 17/5 = 3.4، والقسمة الصحيحة 3.|// drops the fraction: 17/5 = 3.4, and the whole part is 3."
 },
 {
  "id": "q118",
  "s": "s6",
  "t": "arith",
  "slide": 30,
  "ar": "ناتج <span class=\"term\">2 + 3 * 4</span>؟",
  "en": "What is 2 + 3 * 4?",
  "o": [
   "14",
   "20",
   "24",
   "9"
  ],
  "a": 0,
  "why": "الضرب بيتحسب قبل الجمع: 3*4 = 12، يبقى 2 + 12 = 14.|Multiplication is computed before addition: 3*4 = 12, so 2 + 12 = 14."
 },
 {
  "id": "q119",
  "s": "s6",
  "t": "trace",
  "slide": 30,
  "ar": "x = 4. ناتج <span class=\"term\">x ** 2</span>؟",
  "en": "x = 4. What is x ** 2?",
  "o": [
   "16",
   "8",
   "2",
   "4"
  ],
  "a": 0,
  "why": "الأس: 4² = 16. الشريحة بتدي 5**2 = 25 كتأكيد.|Exponentiation: 4² = 16. The slide gives 5**2 = 25 as its example."
 },
 {
  "id": "q120",
  "s": "s6",
  "t": "recall",
  "slide": 30,
  "ar": "في مثال الشريحة 30، أنهي قيمة float؟",
  "en": "In slide 30's example, which value is a float?",
  "o": [
   "y = 3.5",
   "x = 4",
   "z = 2",
   "a = 6.5 بس مش b|a = 6.5 but not b"
  ],
  "a": 0,
  "why": "y = 3.5 هي الوحيدة اللي فيها نقطة عشرية في التخصيص. (a و b بيطلعوا float نتيجة الحساب.)|y = 3.5 is the only one with a decimal point in its assignment. (a and b come out as floats from the arithmetic.)"
 },
 {
  "id": "q121",
  "s": "s6",
  "t": "trace",
  "slide": 30,
  "ar": "في المثال، نوع <span class=\"term\">a</span> إيه؟",
  "en": "In the example, what is the type of a?",
  "o": [
   "float",
   "int",
   "str",
   "bool"
  ],
  "a": 0,
  "why": "a فيها 3.5 (float)، فالناتج 6.5 وهو float كمان.|a involves 3.5 (a float), so the result 6.5 is a float too."
 },
 {
  "id": "q122",
  "s": "s6",
  "t": "arith",
  "slide": 30,
  "ar": "لما z = 2، قيمة <span class=\"term\">5 / (3+z)</span>؟",
  "en": "With z = 2, what is 5 / (3+z)?",
  "o": [
   "1.0",
   "5",
   "5/5 كنص|5/5 as text",
   "0"
  ],
  "a": 0,
  "why": "3+2 = 5، و5/5 = 1.0 (والـ / بترجع float).|3+2 = 5, and 5/5 = 1.0 (and / returns a float)."
 },
 {
  "id": "q123",
  "s": "s7",
  "t": "recall",
  "slide": 32,
  "ar": "في خوارزمية مساحة المستطيل، إيه ترتيب الخطوات؟",
  "en": "In the rectangle-area algorithm, what is the order of the steps?",
  "o": [
   "خد الطول، خد العرض، احسب area = h*w، اطبع area|Get height, get width, calculate area = h*w, print area.",
   "خد الطول، احسب area، خد العرض، اطبع|Get height, calculate area, get width, print.",
   "احسب area، اطبع، خد الطول، خد العرض|Calculate area, print, get height, get width.",
   "اطبع، خد الطول، خد العرض، احسب|Print, get height, get width, calculate."
  ],
  "a": 0,
  "why": "الشريحة 32: Get height as h ← Get width as w ← Calculate area = h*w ← Print area.|Slide 32: Get height as h → Get width as w → Calculate area = h*w → Print area."
 },
 {
  "id": "q124",
  "s": "s7",
  "t": "recall",
  "slide": 33,
  "ar": "أنهي سطر في البرنامج بيحسب المساحة؟",
  "en": "Which line of the program computes the area?",
  "o": [
   "area = h * w",
   "h = int(input('Enter height: '))",
   "print(area)",
   "w = int(input('Enter width: '))"
  ],
  "a": 0,
  "why": "السطر اللي بيحسب العلاقة بين المدخلات والمخرجات. الـ print بتعرض بس.|The line that computes the relationship between input and output. print only displays."
 },
 {
  "id": "q125",
  "s": "s7",
  "t": "trace",
  "slide": 34,
  "ar": "لو المستخدم دخل height = 5 و width = 4، البرنامج بيطبع إيه؟",
  "en": "If the user enters height = 5 and width = 4, what does the program print?",
  "o": [
   "20",
   "9",
   "54",
   "5 4"
  ],
  "a": 0,
  "why": "5 * 4 = 20 — وده اللي في ذاكرة الشريحة 34 (area = 20).|5 * 4 = 20 — the value in slide 34's memory picture (area = 20)."
 },
 {
  "id": "q126",
  "s": "s7",
  "t": "trace",
  "slide": 34,
  "ar": "نفس البرنامج بـ height = 7 و width = 6، الناتج؟",
  "en": "The same program with height = 7 and width = 6 outputs?",
  "o": [
   "42",
   "13",
   "76",
   "1"
  ],
  "a": 0,
  "why": "7 * 6 = 42، ونفس خطوات الشريحة 34 بالظبط.|7 * 6 = 42, following slide 34's steps exactly."
 },
 {
  "id": "q127",
  "s": "s7",
  "t": "recall",
  "slide": 34,
  "ar": "بعد تشغيل البرنامج بـ 5 و4، ذاكرة الشريحة 34 فيها إيه؟",
  "en": "After running with 5 and 4, what does slide 34's memory hold?",
  "o": [
   "h = 5 و w = 4 و area = 20|h = 5, w = 4, area = 20.",
   "h = 20 و w = 4|h = 20 and w = 4.",
   "area = 5 بس|area = 5 only.",
   "المتغيرات بتتمسح بعد الطباعة|The variables are erased after printing."
  ],
  "a": 0,
  "why": "الشريحة بترسم h و w و area والقيم 5 و4 و20.|The slide draws h, w and area holding 5, 4 and 20."
 },
 {
  "id": "q128",
  "s": "s7",
  "t": "error",
  "slide": 33,
  "ar": "لو كتبنا h = input(...) و w = input(...) من غير int، إيه اللي يحصل في <span class=\"term\">area = h * w</span>؟",
  "en": "If we write h = input(...) and w = input(...) without int, what happens at area = h * w?",
  "o": [
   "النصين بيتكرروا بدل ما يتضربوا|The two strings get repeated instead of multiplied.",
   "بيطلع خطأ فورًا|It raises an error immediately.",
   "بيطبع 20 زي العادي|It prints 20 as usual.",
   "بيطبع 0|It prints 0."
  ],
  "a": 0,
  "why": "بالنص، * معناها تكرار: '5'*'' مش حساب. عشان كده الشريحة بتستخدم int().|With strings, * means repetition, not arithmetic. That is why the slide uses int()."
 },
 {
  "id": "q129",
  "s": "s7",
  "t": "recall",
  "slide": 35,
  "ar": "ليه برنامج مساحة الدايرة بيبدأ بـ <span class=\"term\">import math</span>؟",
  "en": "Why does the circle-area program start with import math?",
  "o": [
   "عشان يستخدم math.pi|To use math.pi.",
   "عشان يطبع الأرقام|To print numbers.",
   "عشان ياخد إدخال|To read input.",
   "عشان يحوّل الأنواع|To convert types."
  ],
  "a": 0,
  "why": "الشريحة 35: area = math.pi*r**2 — الـ pi جاية من المكتبة.|Slide 35: area = math.pi*r**2 — pi comes from the library."
 },
 {
  "id": "q130",
  "s": "s7",
  "t": "trace",
  "slide": 35,
  "ar": "برنامج الدايرة بـ radius = 5 بيطبع إيه؟",
  "en": "The circle program with radius = 5 prints what?",
  "o": [
   "78.5398",
   "31.4",
   "25",
   "15.7"
  ],
  "a": 0,
  "why": "π × 5² = π × 25 ≈ 78.5398 — ناتج الشريحة 35.|π × 5² = π × 25 ≈ 78.5398 — slide 35's output."
 },
 {
  "id": "q131",
  "s": "s7",
  "t": "trace",
  "slide": 35,
  "ar": "نفس البرنامج بـ radius = 10، الناتج حوالي كام؟",
  "en": "The same program with radius = 10 gives approximately?",
  "o": [
   "314.16",
   "31.42",
   "100",
   "62.83"
  ],
  "a": 0,
  "why": "π × 100 ≈ 314.1593 — بنفس علاقة الشريحة area = math.pi*r**2.|π × 100 ≈ 314.1593 — the same relationship as the slide, area = math.pi*r**2."
 },
 {
  "id": "q132",
  "s": "s7",
  "t": "trace",
  "slide": 35,
  "ar": "في برنامج الدايرة، نوع <span class=\"term\">area</span> إيه؟",
  "en": "In the circle program, what is the type of area?",
  "o": [
   "float",
   "int",
   "str",
   "حسب الإدخال|It depends on the input"
  ],
  "a": 0,
  "why": "math.pi عدد عشري، فضربها في r**2 بيطلع float دايمًا — حتى لو r عدد صحيح.|math.pi is a float, so multiplying it by r**2 always gives a float — even when r is an integer."
 },
 {
  "id": "q133",
  "s": "s7",
  "t": "recall",
  "slide": 35,
  "ar": "الخطوة 2 في خوارزمية الدايرة بتقول إيه؟",
  "en": "What does step 2 of the circle algorithm say?",
  "o": [
   "احسب area = pi*r**2|Calculate area = pi*r**2.",
   "خد نصف القطر r|Get radius r.",
   "اطبع area|Print area.",
   "استورد math|Import math."
  ],
  "a": 0,
  "why": "الشريحة 35: 1) Get radius r، 2) Calculate area = pi*r**2، 3) Print area.|Slide 35: 1) Get radius r, 2) Calculate area = pi*r**2, 3) Print area."
 },
 {
  "id": "q134",
  "s": "s7",
  "t": "recall",
  "slide": 35,
  "ar": "في <span class=\"term\">r = int(input('Enter radius:'))</span>، معنى int إيه هنا؟",
  "en": "In r = int(input('Enter radius:')), what does int mean here?",
  "o": [
   "نصف القطر لازم يكون عدد صحيح|The radius must be a whole number.",
   "نصف القطر هيتطبع كعدد صحيح|The radius will be printed as a whole number.",
   "البرنامج بيشتغل عدد صحيح من المرات|The program runs a whole number of times.",
   "المساحة هتتقرب لعدد صحيح|The area will be rounded to a whole number."
  ],
  "a": 0,
  "why": "الـ int بتحوّل الإدخال لعدد صحيح، فالكسر العشري مش مقبول. ده قيد في الشريحة نفسها.|int converts the input to a whole number, so a decimal is not accepted. That is a limit of the slide's own program."
 },
 {
  "id": "q135",
  "s": "s7",
  "t": "error",
  "slide": 34,
  "ar": "لو حطينا <span class=\"term\">print(area)</span> قبل سطر <span class=\"term\">area = h * w</span>، إيه اللي يحصل؟",
  "en": "If print(area) comes before area = h * w, what happens?",
  "o": [
   "خطأ، لأن area لسه مش معرّفة|An error, because area is not defined yet.",
   "بيطبع 0|It prints 0.",
   "بيطبع 20|It prints 20.",
   "بيطبع None|It prints None."
  ],
  "a": 0,
  "why": "الترتيب في الشريحة 34 مقصود: الحساب قبل الطباعة. لو عكست، الاسم لسه مش موجود.|The order in slide 34 is deliberate: compute, then print. Reversed, the name does not exist yet."
 },
 {
  "id": "q136",
  "s": "s7",
  "t": "recall",
  "slide": 33,
  "ar": "ليه بنلف الـ input بـ int في برنامج المستطيل؟",
  "en": "Why wrap input in int in the rectangle program?",
  "o": [
   "عشان h و w يبقوا أرقام ويتضربوا حسابيًا|So h and w are numbers and multiply arithmetically.",
   "عشان الرسالة تظهر بالعربي|So the message shows in Arabic.",
   "عشان البرنامج يشتغل أسرع|So the program runs faster.",
   "عشان نطبع عدد صحيح|So the output is a whole number."
  ],
  "a": 0,
  "why": "من غير التحويل القيم بتفضل نصوص، والضرب هيبقى تكرار نص.|Without the conversion the values stay strings, and * would repeat text."
 },
 {
  "id": "q137",
  "s": "s7",
  "t": "recall",
  "slide": 34,
  "ar": "الـ Testing في مثال المستطيل كان إيه؟",
  "en": "What was the Testing in the rectangle example?",
  "o": [
   "ندخل 5 و4 ونتأكد إن الناتج 20|Enter 5 and 4 and check the output is 20.",
   "نتأكد إن الكود مافيهوش أخطاء إملائية|Check the code has no typos.",
   "نشغّل البرنامج مرتين|Run the program twice.",
   "نطبع الكود|Print the code."
  ],
  "a": 0,
  "why": "الشريحة 34 بتعرض المدخلات 5 و4 والناتج 20 — مقارنة بنتيجة بشر متوقعة.|Slide 34 shows inputs 5 and 4 and output 20 — compared against the expected human result."
 },
 {
  "id": "q138",
  "s": "s7",
  "t": "trace",
  "slide": 35,
  "ar": "برنامج الدايرة بـ radius = 1 بيطبع إيه؟",
  "en": "The circle program with radius = 1 prints what?",
  "o": [
   "3.14159...",
   "1.0",
   "6.28318...",
   "0"
  ],
  "a": 0,
  "why": "π × 1² = π ≈ 3.14159 — نفس العلاقة area = math.pi*r**2.|π × 1² = π ≈ 3.14159 — the same relationship, area = math.pi*r**2."
 },
 {
  "id": "q139",
  "s": "s8",
  "t": "recall",
  "slide": 36,
  "ar": "خوارزمية عدد الأتوبيسات بتبدأ إزاي؟",
  "en": "How does the buses algorithm start?",
  "o": [
   "خد عدد الطلبة numS|Get number of students as numS.",
   "خد سعة الأتوبيس busC|Get the bus capacity as busC.",
   "احسب numB|Calculate numB.",
   "اطبع numB|Print numB."
  ],
  "a": 0,
  "why": "الشريحة 36: 1) Get number of students as numS، 2) Get bus capacity as busC، 3) احسب numB، 4) اطبع.|Slide 36: 1) Get number of students as numS, 2) Get the bus capacity as busC, 3) calculate numB, 4) print."
 },
 {
  "id": "q140",
  "s": "s8",
  "t": "trace",
  "slide": 37,
  "ar": "numS = 60 و busC = 50. قيمة <span class=\"term\">numS/busC</span> قبل أي تقريب؟",
  "en": "numS = 60 and busC = 50. What is numS/busC before any rounding?",
  "o": [
   "1.2",
   "2",
   "1",
   "0.83"
  ],
  "a": 0,
  "why": "60/50 = 1.2 — وده اللي الشريحة بتقول عليه «??? But it should be 2».|60/50 = 1.2 — the value the slide flags with \"??? But it should be 2\"."
 },
 {
  "id": "q141",
  "s": "s8",
  "t": "trace",
  "slide": 37,
  "ar": "<span class=\"term\">math.ceil(1.2)</span> = ؟",
  "en": "math.ceil(1.2) = ?",
  "o": [
   "2",
   "1",
   "1.2",
   "0"
  ],
  "a": 0,
  "why": "الشريحة 37: «math.ceil(1.2) = 2 — ceil rounds up to nearest integer».|Slide 37: \"math.ceil(1.2) = 2 — ceil rounds up to nearest integer.\""
 },
 {
  "id": "q142",
  "s": "s8",
  "t": "trace",
  "slide": 37,
  "ar": "<span class=\"term\">math.floor(1.2)</span> = ؟",
  "en": "math.floor(1.2) = ?",
  "o": [
   "1",
   "2",
   "1.2",
   "0"
  ],
  "a": 0,
  "why": "الشريحة 37: «math.floor(1.2) = 1 — floor rounds down to nearest integer».|Slide 37: \"math.floor(1.2) = 1 — floor rounds down to nearest integer.\""
 },
 {
  "id": "q143",
  "s": "s8",
  "t": "trace",
  "slide": 37,
  "ar": "numS = 101 و busC = 50. البرنامج بيطبع كام أتوبيس؟",
  "en": "numS = 101 and busC = 50. How many buses does the program print?",
  "o": [
   "3",
   "2",
   "2.02",
   "101"
  ],
  "a": 0,
  "why": "101/50 = 2.02، والـ ceil بتطلع 3 — لأن 2 مش كفاية لـ 101.|101/50 = 2.02, and ceil gives 3 — because 2 buses are not enough for 101 students."
 },
 {
  "id": "q144",
  "s": "s8",
  "t": "trace",
  "slide": 37,
  "ar": "numS = 100 و busC = 50. الناتج؟",
  "en": "numS = 100 and busC = 50. The output?",
  "o": [
   "2",
   "3",
   "2.0",
   "50"
  ],
  "a": 0,
  "why": "100/50 = 2.0 بالظبط، والـ ceil مبتغيّرش العدد الصحيح: 2.|100/50 = 2.0 exactly, and ceil leaves a whole number unchanged: 2."
 },
 {
  "id": "q145",
  "s": "s8",
  "t": "trace",
  "slide": 37,
  "ar": "numS = 30 و busC = 50. الناتج؟",
  "en": "numS = 30 and busC = 50. The output?",
  "o": [
   "1",
   "0",
   "0.6",
   "2"
  ],
  "a": 0,
  "why": "30/50 = 0.6، والـ ceil بتطلع 1 — لازم أتوبيس واحد على الأقل.|30/50 = 0.6, and ceil gives 1 — you still need at least one bus."
 },
 {
  "id": "q146",
  "s": "s8",
  "t": "trace",
  "slide": 39,
  "ar": "N = 100 في برنامج الدرزن. القيمتين اللي بيطبعهم؟",
  "en": "N = 100 in the dozens program. What two values does it print?",
  "o": [
   "dozen = 8 و r = 4|dozen = 8 and r = 4",
   "dozen = 8.33 و r = 4|dozen = 8.33 and r = 4",
   "dozen = 4 و r = 8|dozen = 4 and r = 8",
   "dozen = 12 و r = 4|dozen = 12 and r = 4"
  ],
  "a": 0,
  "why": "100 // 12 = 8 (٨ درازن كاملة)، و100 % 12 = 4 (الباقي).|100 // 12 = 8 (eight whole dozens), and 100 % 12 = 4 (the remainder)."
 },
 {
  "id": "q147",
  "s": "s8",
  "t": "trace",
  "slide": 39,
  "ar": "N = 25. القيمتين؟",
  "en": "N = 25. The two values?",
  "o": [
   "dozen = 2 و r = 1|dozen = 2 and r = 1",
   "dozen = 2.08 و r = 1|dozen = 2.08 and r = 1",
   "dozen = 1 و r = 2|dozen = 1 and r = 2",
   "dozen = 2 و r = 0|dozen = 2 and r = 0"
  ],
  "a": 0,
  "why": "25 // 12 = 2، و25 % 12 = 1.|25 // 12 = 2, and 25 % 12 = 1."
 },
 {
  "id": "q148",
  "s": "s8",
  "t": "recall",
  "slide": 39,
  "ar": "حسب الشريحة 39، <span class=\"term\">N // 12</span> بتساوي إيه؟",
  "en": "According to slide 39, N // 12 is the same as:",
  "o": [
   "math.floor(N / 12)",
   "math.ceil(N / 12)",
   "N / 12",
   "N % 12"
  ],
  "a": 0,
  "why": "الشريحة 39: «N // 12 is the same as math.floor(N / 12)».|Slide 39: \"N // 12 is the same as math.floor(N / 12).\""
 },
 {
  "id": "q149",
  "s": "s8",
  "t": "recall",
  "slide": 39,
  "ar": "<span class=\"term\">%</span> بترجع إيه؟",
  "en": "What does % return?",
  "o": [
   "باقي القسمة|The remainder of the division.",
   "نسبة مئوية|A percentage.",
   "القسمة الصحيحة|The whole-number division.",
   "الأس|The exponent."
  ],
  "a": 0,
  "why": "الشريحة 38 بتطلب «the remainder (r) of dividing N by 12»، والشريحة 39 بتحلها بـ N % 12.|Slide 38 asks for \"the remainder (r) of dividing N by 12\", and slide 39 solves it with N % 12."
 },
 {
  "id": "q150",
  "s": "s8",
  "t": "error",
  "slide": 39,
  "ar": "لو كتبنا <span class=\"term\">dozen = N / 12</span> بـ / واحدة بس، إيه الغلط؟",
  "en": "If we write dozen = N / 12 with a single /, what is wrong?",
  "o": [
   "الناتج هيطلع كسر، والخطوة طالبة من غير كسر|The result comes out as a fraction, and the step asks for no fraction.",
   "هيطبع عدد صحيح عادي|It prints a whole number anyway.",
   "هيحصل خطأ فورًا|It raises an error immediately.",
   "هيطلع باقي القسمة|It gives the remainder instead."
  ],
  "a": 0,
  "why": "الشريحة 38 بتقول «(no fraction)»، والشريحة 39 بتحلها بـ // اللي هي floor division.|Slide 38 says \"(no fraction)\", and slide 39 solves it with //, which is floor division."
 }
];
</script>
