<script>
const SECTIONS = [
  {id:'s0', n:1, ar:'خطة المحاضرة', en:'The lecture plan', slides:'1–2'},
  {id:'s1', n:2, ar:'الهاردوير والسوفتوير', en:'Hardware & software', slides:'3–5'},
  {id:'s2', n:3, ar:'الخوارزميات وإزاي تكتب برنامج', en:'Algorithms: how to write a program', slides:'6–16'},
  {id:'s3', n:4, ar:'التعويض', en:'Substitution', slides:'17–19'},
  {id:'s4', n:5, ar:'الذاكرة والمتغيرات والأنواع', en:'Memory, variables, types', slides:'20–25'},
  {id:'s5', n:6, ar:'الإدخال والإخراج', en:'Input and output', slides:'26–29'},
  {id:'s6', n:7, ar:'التعابير الحسابية', en:'Arithmetic expressions', slides:'30'},
  {id:'s7', n:8, ar:'أول برنامج', en:'First program', slides:'31–35'},
  {id:'s8', n:9, ar:'برامج نموذجية', en:'Sample programs', slides:'36–39'}
];

const Q1 = [
{id:'q1',s:'s1',t:'recall',slide:4,
 ar:'إيه الوحدة اللي بتنسّق عمل كل الوحدات التانية، وتبعت إشارات التحكم، وتحس بحالتها؟',
 en:'Which unit coordinates the operation of all the other units, sends control signals to them, and senses their status?',
 o:['Control Unit','Arithmetic and Logic Unit (ALU)','Memory Unit','Input Unit'],a:0,
 why:'الشريحة 4 بتسمي الـ Control Unit «nerve center»: بيبعت إشارات التحكم لكل الوحدات ويحس بحالتها.|Slide 4 calls the Control Unit the nerve center that sends control signals to all units and senses their status.'},

{id:'q2',s:'s1',t:'recall',slide:4,
 ar:'إيه اللي بتعمله الـ Arithmetic and Logic Unit؟',
 en:'What does the Arithmetic and Logic Unit do?',
 o:['بتقرأ المعاملات من الذاكرة، وتعمل العملية، وتخزّن الناتج في الذاكرة|It reads the operands from memory, performs the operation, and stores the resultant value in memory.','بتنسّق عمل الوحدات التانية|It coordinates the other units.','بتستقبل الإدخال من المستخدم وتترجمه|It accepts input from the user and translates it.','بتعرض المعلومات للعالم الخارجي|It displays processed information to the outside world.'],a:0,
 why:'ده نص تعريف الشريحة 4 للـ ALU بالحرف.|This is slide 4\'s definition of the ALU word for word.'},

{id:'q3',s:'s1',t:'recall',slide:4,
 ar:'الكيبورد والـ joystick والـ microphone والـ mouse أمثلة على إيه؟',
 en:'A keyboard, a joystick, a microphone and a mouse are examples of what?',
 o:['Input Unit','Output Unit','Memory Unit','Control Unit'],a:0,
 why:'الشريحة 4 بتديهم كأمثلة على الـ Input Unit، اللي بيستقبل الإدخال ويترجمه ويبعته للمعالج.|Slide 4 gives them as examples of the Input Unit, which accepts input, translates it, and transmits it to the processor.'},

{id:'q4',s:'s1',t:'recall',slide:4,
 ar:'الشاشات والطابعات (2D و3D) والسماعات والبروجكتور أمثلة على إيه؟',
 en:'Monitors, printers (2D and 3D), speakers and projectors are examples of what?',
 o:['Output Unit','Input Unit','ALU','Memory Unit'],a:0,
 why:'دي أمثلة الشريحة 4 على الـ Output Unit اللي بيعرض المعلومات للعالم برّه.|These are slide 4\'s examples of the Output Unit, which displays processed information to the outside world.'},

{id:'q5',s:'s1',t:'recall',slide:4,
 ar:'وظيفة الـ Memory Unit إيه بالظبط؟',
 en:'What exactly is the job of the Memory Unit?',
 o:['بتخزّن البرامج والبيانات|It stores programs and data.','بتخزّن البيانات بس|It stores data only.','بتنفّذ العمليات الحسابية|It performs arithmetic operations.','بتترجم الإدخال للمعالج|It translates input for the processor.'],a:0,
 why:'الشريحة 4: «Memory Unit: stores programs and data». البرامج نفسها بتتخزن، مش البيانات بس.|Slide 4: "Memory Unit: stores programs and data." The programs themselves are stored, not just data.'},

{id:'q6',s:'s1',t:'recall',slide:4,
 ar:'الذاكرة بتتقسم لكام فئة حسب الشريحة 4، وإيه هما؟',
 en:'According to slide 4, memory has how many classes, and what are they?',
 o:['فئتين: primary و secondary|Two classes: primary and secondary.','فئتين: input و output|Two classes: input and output.','تلاتة: cache و RAM و disk|Three: cache, RAM and disk.','فئة واحدة بس|One class only.'],a:0,
 why:'الشريحة بتقول «two classes primary and secondary» — وبس، من غير تفاصيل زيادة.|The slide says "two classes primary and secondary" — and nothing more about them.'},

{id:'q7',s:'s1',t:'recall',slide:3,
 ar:'في رسم الشريحة 3، إيه اللي جوه الـ Processor؟',
 en:'In the slide 3 diagram, what is inside the Processor?',
 o:['Control Unit و Arithmetic Logic Unit|The Control Unit and the Arithmetic Logic Unit.','Memory Unit و Bus|The Memory Unit and the Bus.','Input Unit و Output Unit|The Input Unit and the Output Unit.','Memory Unit بس|The Memory Unit only.'],a:0,
 why:'الرسم بيحط الـ Control Unit والـ ALU جوه صندوق اسمه Processor.|The diagram places the Control Unit and the ALU inside a box labelled Processor.'},

{id:'q8',s:'s1',t:'recall',slide:3,
 ar:'في رسم الشريحة 3، كل الوحدات متوصلة بإيه؟',
 en:'In the slide 3 diagram, what are all the units connected to?',
 o:['الـ Bus','الـ ALU','الـ Input Unit','الـ Memory Unit'],a:0,
 why:'الرسم بيرسم شريط أفقي اسمه Bus، وكل الوحدات ليها سهم عليه. الشريحة 4 مابتعرّفش الـ Bus في النص، الرسم هو اللي بيوضّحه.|The diagram draws a horizontal bar labelled Bus with an arrow to it from every unit. Slide 4 does not define the Bus in text; the diagram is what shows it.'},

{id:'q9',s:'s1',t:'recall',slide:5,
 ar:'إيه تعريف الـ software program في الشريحة 5؟',
 en:'How does slide 5 define a software program?',
 o:['سلسلة من التعليمات|A sequence of instructions.','مجموعة أجهزة متوصلة ببعض|A set of connected devices.','مكان في الذاكرة بيتخزن فيه رقم|A memory location that holds a number.','برنامج بلغة Python بس|A program written only in Python.'],a:0,
 why:'«A software program is a sequence of such instructions» — التعليمات دي هي القدرات اللي الكمبيوتر بينفذها.|"A software program is a sequence of such instructions" — those instructions being the capabilities the computer performs.'},

{id:'q10',s:'s1',t:'recall',slide:5,
 ar:'الكمبيوتر بينفّذ كام تعليمة في المرة الواحدة؟',
 en:'How many instructions does a computer perform at a time?',
 o:['واحدة|One.','اتنين|Two.','حسب سرعة المعالج|As many as the processor speed allows.','كل التعليمات مع بعض|All of them together.'],a:0,
 why:'الشريحة 5: «A computer can perform a specific set of instructions, one at a time».|Slide 5: "A computer can perform a specific set of instructions, one at a time."'},

{id:'q11',s:'s1',t:'recall',slide:5,
 ar:'إيه اللي مش من القدرات الخمسة اللي عدّدتها الشريحة 5؟',
 en:'Which of these is NOT one of the five capabilities listed on slide 5?',
 o:['تحميل فيديو من الإنترنت|Downloading a video from the internet.','Get input','Display output','Repeat instructions'],a:0,
 why:'القايمة في الشريحة 5: get input، display output، compute an arithmetic expression، compute a logical expression and branch، repeat instructions. مفيش تحميل من الإنترنت.|Slide 5\'s list is: get input, display output, compute an arithmetic expression, compute a logical expression and branch, repeat instructions. Downloading is not on it.'},

{id:'q12',s:'s1',t:'recall',slide:5,
 ar:'أنهي قدرة من الخمسة بتخلي البرنامج يختار مسار بدل ما يمشي في سطر واحد؟',
 en:'Which of the five capabilities lets a program choose a path instead of following one straight line?',
 o:['Compute a logical expression and branch|Compute a logical expression and branch.','Get input|Get input.','Display output|Display output.','Compute an arithmetic expression|Compute an arithmetic expression.'],a:0,
 why:'الـ branch هو التفرّع، وبيتبني على تقييم تعبير منطقي.|Branching is the fork in the path, and it is built on evaluating a logical expression.'},

{id:'q13',s:'s1',t:'recall',slide:4,
 ar:'الوحدة اللي بتستقبل الإدخال من المستخدم وتترجمه وتبعته للمعالج هي:',
 en:'The unit that accepts input from users, translates it and transmits it to the processor is:',
 o:['Input Unit','Output Unit','Control Unit','Memory Unit'],a:0,
 why:'ده نص تعريف الشريحة 4 للـ Input Unit.|That is slide 4\'s definition of the Input Unit.'},

{id:'q14',s:'s1',t:'recall',slide:4,
 ar:'الوحدة اللي بتعرض المعلومات بعد ما اتشغّلت للعالم برّه هي:',
 en:'The unit that displays processed information to the outside world is:',
 o:['Output Unit','Input Unit','ALU','Memory Unit'],a:0,
 why:'الشريحة 4: «Output Unit: display processed information to the outside world».|Slide 4: "Output Unit: display processed information to the outside world."'},

{id:'q15',s:'s1',t:'combined',slide:5,
 ar:'برنامج بياخد ٣ أرقام من المستخدم ويطبع أكبرهم — محتاج أنهي قدرات من قايمة الشريحة 5؟',
 en:'A program that reads three numbers from the user and prints the largest needs which capabilities from slide 5\'s list?',
 o:['Get input، و compute a logical expression and branch، و display output|Get input, compute a logical expression and branch, and display output.','Compute an arithmetic expression بس|Compute an arithmetic expression only.','Repeat instructions بس|Repeat instructions only.','Get input بس|Get input only.'],a:0,
 why:'لازم تاخد إدخال، وتقارن (تعبير منطقي وتفرّع) عشان تعرف الأكبر، وتطبع الناتج.|You need input, a comparison (logical expression and branch) to find the largest, and output to show it.'},

{id:'q16',s:'s1',t:'recall',slide:4,
 ar:'أنهي جملة صح عن الذاكرة؟',
 en:'Which statement about memory is correct?',
 o:['بتخزّن البرامج والبيانات مع بعض|It stores programs and data.','بتخزّن البيانات بس|It stores data only.','بتخزّن البرامج بس|It stores programs only.','هي جزء من الـ ALU|It is part of the ALU.'],a:0,
 why:'الشريحة 4 بتقول «stores programs and data». والذاكرة وحدة مستقلة، مش جزء من الـ ALU.|Slide 4 says "stores programs and data". Memory is its own unit, not part of the ALU.'}
];
</script>
