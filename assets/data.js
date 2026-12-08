// Mock data shared by all pages. All names/figures are FAKE, for the prototype only.
window.MIHAK = {
  specialties: [
    { id: 'clinical',  name: 'علم النفس العيادي' },
    { id: 'school',    name: 'علم النفس المدرسي' },
    { id: 'work',      name: 'علم نفس العمل والتنظيم' },
    { id: 'ortho',     name: 'الأرطوفونيا' },
    { id: 'education', name: 'علوم التربية' },
    { id: 'neuro',     name: 'علم النفس العصبي' },
  ],
  scales: [
    { id:'mq-01', title:'مقياس محك للقلق الاجتماعي', specialty:'clinical', age:'راشدون', items:32, minutes:15, price:45000, alpha:.91, retest:.86, sample:1240, status:'published', version:'1.2', sales:86, desc:'يقيس مستويات القلق في المواقف الاجتماعية عبر أربعة أبعاد: التقييم السلبي، التجنب، الأعراض الجسدية، والخوف من الأداء.' },
    { id:'mq-02', title:'مقياس محك للاكتئاب لدى المراهقين', specialty:'clinical', age:'مراهقون (13-18)', items:28, minutes:12, price:50000, alpha:.89, retest:.82, sample:980, status:'published', version:'1.0', sales:64, desc:'أداة تقنين جزائرية للكشف المبكر عن الأعراض الاكتئابية لدى المراهقين، مع معايير حسب الجنس والسن.' },
    { id:'mq-03', title:'مقياس الصحة النفسية للطفل', specialty:'clinical', age:'أطفال (6-12)', items:36, minutes:20, price:60000, alpha:.88, retest:.80, sample:1510, status:'published', version:'1.1', sales:41, desc:'يُجاب من طرف الوالدين، ويغطي السلوك الانفعالي والعلاقات الاجتماعية والانتباه.' },
    { id:'mq-04', title:'مقياس التوافق المدرسي', specialty:'school', age:'تلاميذ المتوسط', items:40, minutes:25, price:30000, alpha:.90, retest:.84, sample:2100, status:'published', version:'2.0', sales:132, desc:'يقيس التوافق الأكاديمي والاجتماعي والانفعالي داخل المؤسسة التعليمية.' },
    { id:'mq-05', title:'مقياس قلق الامتحان', specialty:'school', age:'تلاميذ الثانوي', items:24, minutes:10, price:20000, alpha:.87, retest:.79, sample:1760, status:'published', version:'1.3', sales:158, desc:'يحدد مستوى قلق الامتحان ومصادره المعرفية والانفعالية، مناسب للتوجيه المدرسي.' },
    { id:'mq-06', title:'مقياس الاحتراق الوظيفي', specialty:'work', age:'موظفون', items:22, minutes:10, price:40000, alpha:.92, retest:.85, sample:890, status:'published', version:'1.0', sales:57, desc:'يقيس الإجهاد الانفعالي وتبلّد المشاعر ونقص الإنجاز الشخصي في بيئة العمل.' },
    { id:'mq-07', title:'مقياس الالتزام التنظيمي', specialty:'work', age:'موظفون', items:18, minutes:8, price:35000, alpha:.88, retest:.81, sample:720, status:'published', version:'1.1', sales:33, desc:'يقيس الالتزام العاطفي والاستمراري والمعياري تجاه المنظمة.' },
    { id:'mq-08', title:'اختبار الوعي الصوتي', specialty:'ortho', age:'أطفال (5-8)', items:30, minutes:20, price:80000, alpha:.90, retest:.88, sample:640, status:'published', version:'1.0', sales:29, desc:'يقيّم مهارات الوعي الفونولوجي المرتبطة باكتساب القراءة عند الطفل الناطق بالعربية.' },
    { id:'mq-09', title:'مقياس الدافعية للتعلم', specialty:'education', age:'تلاميذ وطلبة', items:35, minutes:15, price:25000, alpha:.89, retest:.83, sample:1980, status:'published', version:'1.2', sales:101, desc:'يقيس الدافعية الداخلية والخارجية وأسلوب العزو لدى المتعلمين.' },
    { id:'mq-10', title:'مقياس الانتباه والتركيز', specialty:'neuro', age:'راشدون', items:26, minutes:18, price:70000, alpha:.91, retest:.87, sample:560, status:'published', version:'1.0', sales:22, desc:'يقيس الانتباه المستمر والانتقائي والتحكم التنفيذي عبر بنود معرفية.' },
    { id:'mq-11', title:'مقياس جودة الحياة', specialty:'clinical', age:'راشدون', items:30, minutes:12, price:45000, alpha:.90, retest:.84, sample:1320, status:'draft', version:'0.9', sales:0, desc:'قيد التقنين: أربعة أبعاد (جسدي، نفسي، اجتماعي، بيئي).' },
    { id:'mq-12', title:'مقياس الذكاء الانفعالي', specialty:'education', age:'مراهقون وراشدون', items:33, minutes:15, price:40000, alpha:.88, retest:.80, sample:1100, status:'draft', version:'0.8', sales:0, desc:'قيد المراجعة من لجنة التحكيم.' },
  ],
  users: [
    { id:1, name:'أ. سارة بن علي', email:'sara@example.dz', specialty:'clinical', wilaya:'الجزائر', joined:'2026-11-02', status:'verified', orders:5 },
    { id:2, name:'د. كريم مزياني', email:'karim@example.dz', specialty:'school', wilaya:'وهران', joined:'2026-11-09', status:'verified', orders:3 },
    { id:3, name:'أ. نور الهدى حمدي', email:'nour@example.dz', specialty:'ortho', wilaya:'قسنطينة', joined:'2026-11-15', status:'pending', orders:0 },
    { id:4, name:'أ. ياسين عمراني', email:'yacine@example.dz', specialty:'work', wilaya:'البليدة', joined:'2026-11-21', status:'verified', orders:2 },
    { id:5, name:'مركز الأمل للإرشاد', email:'amal@example.dz', specialty:'clinical', wilaya:'سطيف', joined:'2026-11-27', status:'pending', orders:1 },
    { id:6, name:'د. ليلى بوعزة', email:'leila@example.dz', specialty:'neuro', wilaya:'عنابة', joined:'2026-12-01', status:'verified', orders:4 },
  ],
  orders: [
    { id:'MH-1042', userId:1, items:['mq-01','mq-02'], total:95000, method:'ccp', status:'confirmed', date:'2026-12-07' },
    { id:'MH-1041', userId:2, items:['mq-05'], total:20000, method:'baridimob', status:'pending', date:'2026-12-07' },
    { id:'MH-1040', userId:6, items:['mq-10'], total:70000, method:'ccp', status:'confirmed', date:'2026-12-06' },
    { id:'MH-1039', userId:4, items:['mq-06','mq-07'], total:75000, method:'baridimob', status:'confirmed', date:'2026-12-05' },
    { id:'MH-1038', userId:5, items:['mq-03'], total:60000, method:'ccp', status:'rejected', date:'2026-12-04' },
    { id:'MH-1037', userId:1, items:['mq-04'], total:30000, method:'ccp', status:'confirmed', date:'2026-12-03' },
  ],
  stats: {
    revenueByMonth: [ ['جويلية',546000],['أوت',663000],['سبتمبر',819000],['أكتوبر',754000],['نوفمبر',1027000],['ديسمبر',448500] ],
    salesBySpecialty: [ ['clinical',191],['school',290],['work',90],['ortho',29],['education',101],['neuro',22] ],
  },
  paymentMethods: { ccp:'CCP (تحويل)', baridimob:'بريدي موب' },
  orderStatus: { pending:'بانتظار التأكيد', confirmed:'مؤكد', rejected:'مرفوض' },
};
MIHAK.byId = (id) => MIHAK.scales.find(s => s.id === id);
MIHAK.spec = (id) => MIHAK.specialties.find(s => s.id === id);
MIHAK.user = (id) => MIHAK.users.find(u => u.id === id);
MIHAK.fmt = (n) => n.toLocaleString('en-US').replace(/,/g, ' ') + ' دج';
