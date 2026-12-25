import { WARDROBE } from './wardrobe-data.js?v=fitt2';

const words = {
  'Wardrobe':'الخزانة', 'Switch theme':'تبديل الثيم', 'Gear theme':'ثيم العجلتين', 'Studio theme':'ثيم الاستوديو',
  '+ Add clothes':'+ إضافة ملابس', 'Laundry done':'تم الغسيل', 'Sound on':'الصوت مفعّل', 'Sound off':'الصوت مغلق',
  'Spin':'لفّ', 'Space bar':'مسافة', 'Spin, or drag a wheel · space bar spins':'لفّ العجلتين أو اسحب واحدة · المسافة للّف',
  'Spin, or swipe a wheel':'لفّ أو اسحب العجلة', 'clean fits':'إطلالات نظيفة', 'Clean fits':'إطلالات نظيفة',
  'Today':'اليوم', 'Last seven days':'آخر سبعة أيام', 'How it lands':'طريقة الاختيار',
  'stops each wheel on a clean piece picked at random. Nothing is matched for you, so every top can meet every bottom.':'تختار كل عجلة قطعة نظيفة عشوائيًا. يمكنك تنسيق أي قطعة علوية مع أي بنطلون.',
  'Hold':'تثبيت', 'a wheel to keep its piece and spin only the other. Dirty pieces sit out until':'عجلة للاحتفاظ بقطعتها ولف الأخرى فقط. تُستبعد القطع المتسخة حتى',
  'Laundry done (0)':'تم الغسيل (0)', 'Wear map':'خريطة التنسيقات', 'Closet':'الخزانة', 'fits worn':'إطلالات تم ارتداؤها',
  'Rows are tops, columns are bottoms. Each chip shows the two colours together; press one to bring it to the wheels.':'الصفوف للقطع العلوية والأعمدة للبنطلونات. اضغط على مربع الألوان لعرض التنسيق على العجلتين.',
  'worn':'تم ارتداؤه', 'today':'اليوم', 'on the wheels':'على العجلتين', '+ Add a piece from a photo':'+ إضافة قطعة من صورة',
  'Your pieces and your log are saved in this browser.':'تُحفظ قطعك وسجلك في هذا المتصفح.',
  'Your pieces and your log are saved in this browser. They stay on this device.':'تُحفظ قطعك وسجلك في هذا المتصفح على هذا الجهاز.',
  'Your pieces and your log are saved privately to your account and follow you to other devices.':'تُحفظ قطعك وسجلك في حسابك.',
  'This browser is not keeping added photos, so pieces you add will be gone after a reload.':'هذا المتصفح لا يحفظ الصور المضافة بعد إعادة التحميل.',
  'Install on iPhone':'التثبيت على آيفون',
  'Open this page in Safari, tap Share, then Add to Home Screen. Open the app once while online to enable offline use.':'افتح الصفحة في سفاري، ثم اضغط مشاركة واختر إضافة إلى الشاشة الرئيسية. افتح التطبيق مرة أثناء الاتصال لتفعيل الاستخدام دون إنترنت.',
  '3D':'ثلاثي الأبعاد', 'Wear today':'ارتديته اليوم', 'Worn today ✓':'تم ارتداؤه اليوم ✓',
  'Mark dirty':'تحديد كمتسخ', 'Dirty':'متسخ', 'Log':'السجل', 'Drag to turn':'اسحب للتدوير',
  'Mark both dirty':'تحديد القطعتين كمتسختين', 'Both dirty ✓':'القطعتان متسختان ✓',
  'Take off today':'إلغاء تسجيل اليوم', 'Take off':'إلغاء التسجيل', 'Done':'تم',
  'Add a piece':'إضافة قطعة', 'Choose photos, or drop them here':'اختر الصور أو اسحبها هنا',
  'Lay it flat on a plain floor, bed or wall and take the photo from above. The background is cut away here in your browser. A PNG that is already cut out comes in as it is.':'افرد القطعة على خلفية بسيطة وصوّرها من الأعلى. يزيل المتصفح الخلفية تلقائيًا. صور PNG المفرغة تُستخدم كما هي.',
  'Goes on':'نوع القطعة', 'Upper wheel · top':'العجلة العلوية · قطعة علوية', 'Lower wheel · bottom':'العجلة السفلية · بنطلون',
  'Background':'الخلفية', 'Cut it out':'إزالة الخلفية', 'Keep the photo':'الاحتفاظ بالصورة',
  'How much to cut away':'مقدار إزالة الخلفية', 'Less':'أقل', 'More':'أكثر', 'Name':'الاسم', 'Code':'الرمز',
  'Grey hoodie':'هودي رمادي', 'Add to closet':'إضافة للخزانة', 'Skip this photo':'تخطي الصورة', 'Close':'إغلاق',
  'Choose photos':'اختر الصور', 'Press to change the photo':'اضغط لتغيير الصورة', 'Reading the photo…':'جارٍ قراءة الصورة…',
  'Already cut out, so it comes in as it is.':'الصورة مفرغة بالفعل.',
  'That file could not be read as a photo. JPG, PNG and WebP work.':'تعذر قراءة الصورة. جرّب JPG أو PNG أو WebP.',
  'Those are not photos.':'الملفات ليست صورًا.', 'That piece could not be saved. Try a smaller photo.':'تعذر الحفظ. جرّب صورة أصغر.',
  'No tops yet · add one':'لا توجد قطع علوية · أضف واحدة', 'No bottoms yet · add one':'لا توجد بناطيل · أضف واحدًا',
  'Add a top and a bottom first':'أضف قطعة علوية وبنطلونًا أولًا', 'Both wheels are held. Release one to spin.':'العجلتان مثبتتان. ألغِ تثبيت واحدة للّف.',
  'Add a top and a bottom to start':'أضف قطعة علوية وبنطلونًا للبدء', 'Spinning…':'جارٍ اللف…',
  'Nothing logged yet. Spin, then press Wear today.':'لم تسجل إطلالة بعد. لفّ العجلتين ثم اضغط ارتديته اليوم.',
  'Add at least one top and one bottom and the map fills in.':'أضف قطعة علوية وبنطلونًا لعرض الخريطة.',
  "Today's fit":'إطلالة اليوم', 'Preview · not logged':'معاينة · غير مسجلة', 'Remove?':'حذف؟',
  'Remove from the closet':'حذف من الخزانة', 'Removed from today':'تم إلغاء تسجيل اليوم',
  'Cleared. Add your own from a photo.':'تم الإفراغ. أضف قطعك من الصور.',
  'All dark':'داكن بالكامل', 'Light over dark':'فاتح فوق داكن', 'Dark over light':'داكن فوق فاتح',
  'Tonal':'درجات متقاربة', 'Low contrast':'تباين منخفض', 'earth on earth':'ألوان ترابية', 'colour leads':'ألوان بارزة', 'denim':'دنيم',
  'Studio':'الاستوديو', 'Outfit studio':'استوديو الإطلالات', 'Your wardrobe':'خزانتك',
  'Build an outfit from your wardrobe.':'نسّق إطلالتك من خزانة ملابسك.',
  'Current outfit':'الإطلالة الحالية', 'Random outfit':'إطلالة عشوائية', 'All pieces':'كل القطع',
  'Tops':'القطع العلوية', 'Bottoms':'البناطيل', 'Shoes':'الأحذية', 'Accessories':'الإكسسوارات',
  'Hoodies':'الهوديز', 'Jackets':'الجاكيتات', 'Undershirts':'القطع الداخلية', 'Select':'اختيار',
  'Selected':'محدد', 'Clear selection':'إلغاء الاختيار', 'No pieces in this category.':'لا توجد قطع في هذه الفئة.',
  'Outfit preview':'معاينة الإطلالة', 'Today’s log':'سجل اليوم', 'No outfit logged today.':'لم تسجل إطلالة اليوم.',
  'View outfit':'عرض الإطلالة', 'Hold top':'تثبيت العلوي', 'Hold bottom':'تثبيت البنطلون', 'Laundry':'الغسيل',
  'Remove':'حذف', 'Mark clean':'تحديد كنظيف', 'Pieces':'القطع', 'Search clothes':'ابحث في الملابس',
  'Shoes and accessories':'الأحذية والإكسسوارات', 'Details':'التفاصيل',
  'Remove this piece from the closet?':'هل تريد حذف هذه القطعة من الخزانة؟',
  "Remove what isn't yours with ×, or":'احذف القطع غير الخاصة بك بعلامة ×، أو',
  'Both pieces marked dirty':'تم تحديد القطعتين كمتسختين',
  'Removed from today':'تم إلغاء تسجيل اليوم'
};
for (const g of WARDROBE) words[g.n] = g.nAr;
const patterns = [
  [/^Laundry done \((\d+)\)$/, m => 'تم الغسيل ('+m[1]+')'],
  [/^Closet · (\d+)$/, m => 'الخزانة · '+m[1]],
  [/^Upper wheel · (\d+) tops?$/, m => 'العجلة العلوية · '+m[1]],
  [/^Lower wheel · (\d+) bottoms?$/, m => 'العجلة السفلية · '+m[1]],
  [/^(\d+) fits worn$/, m => m[1]+' إطلالة تم ارتداؤها'],
  [/^(\d+) fits worn so far$/, m => m[1]+' إطلالة تم ارتداؤها حتى الآن'],
  [/^(\d+) fit worn so far$/, m => m[1]+' إطلالة تم ارتداؤها حتى الآن'],
  [/^(\d+) pieces? dirty$/, m => m[1]+' قطعة متسخة'],
  [/^of (\d+) fits worn$/, m => 'من '+m[1]+' إطلالة تم ارتداؤها'],
  [/^ · (held|dirty)$/, m => m[1]==='held'?' · مثبت':' · متسخ'],
  [/^Remove (.+) from the closet$/, m => 'حذف '+m[1]+' من الخزانة'],
  [/^Logged for (.+)$/, m => 'تم تسجيل '+m[1]],
  [/^(.+) removed from the closet$/, m => 'تم حذف '+m[1]+' من الخزانة'],
  [/^(.+) added to the (upper|lower) wheel$/, m => 'تمت إضافة '+m[1]+' للعجلة '+(m[2]==='upper'?'العلوية':'السفلية')],
  [/^clear the (\d+) pieces this closet came with$/, m => 'إخفاء '+m[1]+' قطعة'],
  [/^Bring back the (\d+) removed$/, m => 'إعادة '+m[1]+' قطعة'],
  [/^The fit in 3D$/, () => 'الإطلالة ثلاثية الأبعاد'],
  [/^(\d+) tops? × (\d+) bottoms? = (\d+) fits? ·$/, m => m[1]+' قطعة علوية × '+m[2]+' بنطلون = '+m[3]+' إطلالة ·'],
  [/^(Sun|Mon|Tue|Wed|Thu|Fri|Sat) (\d+)(?: (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)(?: (\d{4}))?)?$/, m => {
    const days={Sun:'الأحد',Mon:'الاثنين',Tue:'الثلاثاء',Wed:'الأربعاء',Thu:'الخميس',Fri:'الجمعة',Sat:'السبت'};
    const months={Jan:'يناير',Feb:'فبراير',Mar:'مارس',Apr:'أبريل',May:'مايو',Jun:'يونيو',Jul:'يوليو',Aug:'أغسطس',Sep:'سبتمبر',Oct:'أكتوبر',Nov:'نوفمبر',Dec:'ديسمبر'};
    return [days[m[1]],m[2],months[m[3]],m[4]].filter(Boolean).join(' ');
  }],
  [/^(\d+) pieces? clean and back in the spin$/, m => 'تم تنظيف '+m[1]+' قطعة وإعادتها للّف'],
  [/^Only one (top|bottom) in the closet$/, m => 'توجد قطعة واحدة فقط في هذه العجلة'],
  [/^Only one clean (top|bottom)$/, m => 'توجد قطعة نظيفة واحدة فقط'],
  [/^Every (top|bottom) is dirty$/, m => 'كل قطع هذه العجلة متسخة'],
  [/^(\d+) more photos? waiting after this one\.$/, m => 'تبقى '+m[1]+' صورة بعد هذه الصورة.'],
  [/^(\d+) pieces? added\. Choose more, or close\.$/, m => 'تمت إضافة '+m[1]+' قطعة. اختر المزيد أو أغلق.']
];
let language = 'ar';
try { language = localStorage.getItem('fitt-language') || 'ar'; } catch {}
export const getLanguage = () => language;
export function tr(s) {
  if (language !== 'ar' || typeof s !== 'string') return s;
  const trimmed = s.trim();
  let out = words[trimmed];
  if (!out) for (const [re,fn] of patterns) { const m=trimmed.match(re); if(m){out=fn(m);break;} }
  if (!out && trimmed.includes(' · ')) {
    const parts=trimmed.split(' · '), translated=parts.map(p=>words[p] || p);
    if (translated.some((p,i)=>p!==parts[i])) out=translated.join(' · ');
  }
  return out ? s.replace(trimmed,out) : s;
}
const originals = new WeakMap();
const attrOriginals = new WeakMap();
function translateNode(node) {
  if (node.nodeType===3) {
    if (node.parentElement?.closest('script,style,[data-no-i18n]')) return;
    let rec=originals.get(node);
    if (!rec || node.data!==rec.last) rec={source:node.data,last:node.data};
    const next=tr(rec.source); rec.last=next; originals.set(node,rec);
    if(node.data!==next) node.data=next;
  } else if(node.nodeType===1) {
    if(node.matches('script,style,[data-no-i18n]')) return;
    let rec=attrOriginals.get(node) || {};
    for(const a of ['placeholder','title','aria-label']) if(node.hasAttribute(a)) {
      const v=node.getAttribute(a), old=rec[a];
      const source=old && v===old.last ? old.source : v, next=tr(source);
      rec[a]={source,last:next}; if(v!==next) node.setAttribute(a,next);
    }
    attrOriginals.set(node,rec);
    for(const c of node.childNodes) translateNode(c);
  }
}
export function setLanguage(lang) {
  language=lang==='en'?'en':'ar';
  try { localStorage.setItem('fitt-language',language); } catch {}
  document.documentElement.lang=language;
  document.documentElement.dir=language==='ar'?'rtl':'ltr';
  translateNode(document.body);
}
setLanguage(language);
new MutationObserver(records=>{
  for(const r of records) {
    if(r.type==='childList') for(const n of r.addedNodes) translateNode(n);
    else translateNode(r.target);
  }
}).observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['placeholder','title','aria-label']});
