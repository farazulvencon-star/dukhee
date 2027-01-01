/*
 * অনুরোধ-ভিত্তিক সেবা (সিরিয়াল, ল্যাব টেস্ট, মা ও শিশু, ফিজিওথেরাপি, মেডিকেল ক্যাম্প) — এক জায়গায় সব লেখা আর বাছাই।
 * একই নকশার পাতা (ServicePage) আর একই ৪ ধাপের ফর্ম (ServiceRequestForm); অনুরোধ যায় service_requests টেবিলে।
 * ডাটাবেস ছাড়া — ক্লায়েন্ট আর সার্ভার দুদিকেই চলে। টাকা নেওয়া নয়; কোনো দাম, ডাক্তার বা ক্যাম্প বানানো নয়।
 * অনলাইন পরামর্শ আর ওষুধ: ইউজার আইনি অনুমতি নিশ্চিত করেছেন (২০২৭-০১-০১)। তবু অনলাইন পেমেন্ট নেই — শুধু অনুরোধ, টিম ফোন করে।
 * ওষুধ: প্রেসক্রিপশনের ওষুধ/অ্যান্টিবায়োটিক শুধু প্রেসক্রিপশন দেখে; টেলিমেডিসিন: শুধু BMDC নিবন্ধিত ডাক্তার।
 */
import type { Lang } from "./i18n";

export const SERVICE_KEYS = ["serial", "lab", "mother_child", "physio", "camp", "consult", "medicine"] as const;
export type ServiceKey = (typeof SERVICE_KEYS)[number];
export const isServiceKey = (v: unknown): v is ServiceKey => SERVICE_KEYS.includes(v as ServiceKey);

type Item = { t: string; d: string };
export type ServiceText = {
  metaTitle: string; metaDesc: string; eyebrow: string; title: string; sub: string; ask: string; second: string;
  facts: [string, string, string];
  listT: string; listS: string;
  choices: Record<string, Item>;           // ধাপ ১-এর বাছাই = "কী কী" গ্রিড
  steps: [Item, Item, Item];
  formT: string; formS: string;
  q: [string, string, string, string];     // ফর্মের ৪ ধাপের প্রশ্ন
  stepNames: [string, string, string, string];
  timingL: string; timings: Record<string, string>;
  placeL: string; placePh: string; infoL: string; infoPh: string; noteL: string; notePh: string;
  forT: string; forList: [Item, Item, Item, Item];
  infoT: string; info: { t: string; list: string[] }[];
  faqT: string; faq: { q: string; a: string }[];
  joinT: string; joinS: string; join: string;
  okT: string; ok: string;
};

export const SERVICE_PATH: Record<ServiceKey, string> = {
  serial: "/serial", lab: "/lab-tests", mother_child: "/mother-child", physio: "/physiotherapy", camp: "/medical-camps", consult: "/online-consultation", medicine: "/medicine",
};

// সার্ভারের যাচাইয়ের জন্য বাছাইয়ের কী (লেখা থেকে আলাদা রাখা)
export const SERVICE_CHOICES: Record<ServiceKey, string[]> = {
  serial: ["medicine", "child", "gyne", "heart", "bone", "other"],
  lab: ["blood", "sugar", "urine", "ecg", "checkup", "other"],
  mother_child: ["pregnancy", "delivery", "newborn", "vaccine", "feeding", "child_ill"],
  physio: ["back", "stroke", "fracture", "joint", "elderly", "other"],
  camp: ["general", "eye", "dental", "diabetes", "mother_child", "other"],
  consult: ["general", "child", "gyne", "skin", "mental", "report"],
  medicine: ["prescription", "regular", "common", "baby", "device", "other"],
};
export const SERVICE_TIMINGS: Record<ServiceKey, string[]> = {
  serial: ["today", "tomorrow", "week"],
  lab: ["today", "tomorrow", "week"],
  mother_child: ["today", "tomorrow", "week"],
  physio: ["today", "tomorrow", "week"],
  camp: ["month", "next_month", "flexible"],
  consult: ["today", "tomorrow", "week"],
  medicine: ["today", "tomorrow", "week"],
};

const common = {
  en: { stepNames: ["Need", "When", "Details", "Contact"] as [string, string, string, string], timingsDay: { today: "Today", tomorrow: "Tomorrow", week: "This week" } },
  bn: { stepNames: ["কী লাগবে", "কবে", "বিস্তারিত", "যোগাযোগ"] as [string, string, string, string], timingsDay: { today: "আজ", tomorrow: "আগামীকাল", week: "এই সপ্তাহে" } },
};

export const SERVICE_TEXT: Record<ServiceKey, Record<Lang, ServiceText>> = {
  serial: {
    en: {
      metaTitle: "Doctor Serial", metaDesc: "Tell us which doctor you need — the Dukhee team calls you and helps book the serial.",
      eyebrow: "Dukhee Serial", title: "Doctor’s serial without the queue", sub: "No need to stand in line from early morning. Tell us what kind of doctor you need — our team calls you and helps book the serial.",
      ask: "Ask for a serial", second: "Find a doctor near you",
      facts: ["Sending a request is free", "Our team calls to confirm", "Doctor’s fee is paid at the chamber"],
      listT: "Don’t know the doctor? Choose the type", listS: "Tap one to choose it in the form",
      choices: {
        medicine: { t: "Medicine", d: "Fever, pressure, sugar, gastric and general problems" },
        child: { t: "Child specialist", d: "Babies and children up to 18 years" },
        gyne: { t: "Gynae and pregnancy", d: "Women’s health and pregnancy check-up" },
        heart: { t: "Heart", d: "Chest pain, high pressure, heart check-up" },
        bone: { t: "Bone and joint", d: "Back pain, knee pain, fractures" },
        other: { t: "Other / not sure", d: "Tell us the problem — we will find the right doctor" },
      },
      steps: [{ t: "Send a request", d: "Type of doctor, day and problem" }, { t: "We call you", d: "We confirm the doctor, place and time" }, { t: "Go at your time", d: "You get the serial number — no long queue" }],
      formT: "Tell our team about the serial", formS: "Four short steps. Takes about a minute.",
      q: ["What kind of doctor?", "Which day?", "About the patient", "How can we reach you?"], stepNames: common.en.stepNames,
      timingL: "Which day?", timings: common.en.timingsDay,
      placeL: "Doctor or hospital (if you know)", placePh: "Name, or write “any”", infoL: "Patient’s age", infoPh: "e.g. 45", noteL: "What is the problem?", notePh: "e.g. fever for 3 days",
      forT: "Who it helps", forList: [{ t: "Elderly patients", d: "Who cannot wait long in a queue" }, { t: "People from villages", d: "Who don’t know the city chambers" }, { t: "Working people", d: "Who can’t lose a whole day" }, { t: "Families abroad", d: "Booking for parents at home" }],
      infoT: "Good to know", info: [
        { t: "Before you go", list: ["Keep old prescriptions and reports together", "Reach 15 minutes before your time", "Write down your questions for the doctor"] },
        { t: "About the fee", list: ["Sending a request is free", "The doctor’s fee is paid at the chamber", "Ask the fee when we call you"] },
        { t: "If it is urgent", list: ["Severe chest pain or breathing trouble — call 999", "Go to the nearest hospital emergency", "Don’t wait for a serial"] },
      ],
      faqT: "Questions", faq: [
        { q: "Is the serial confirmed as soon as I send?", a: "No. Our team calls you first and confirms the doctor, place and time. Only then is the serial booked." },
        { q: "Can I choose a specific doctor?", a: "Yes. Write the doctor’s name in the form. You can also find verified doctors on the Doctors page." },
        { q: "Does it cost money?", a: "Sending a request is free and no payment is taken on this site. You pay the doctor’s fee at the chamber." },
      ],
      joinT: "Doctor or chamber? Receive patients through Dukhee", joinS: "Join Dukhee and make serials easier for your patients.", join: "Join as a provider",
      okT: "Request received", ok: "Our team will call you to confirm the doctor and time. Keep your phone close.",
    },
    bn: {
      metaTitle: "ডাক্তারের সিরিয়াল", metaDesc: "কেমন ডাক্তার লাগবে জানান — দূঃখি টিম ফোন করে সিরিয়াল নিতে সাহায্য করবে।",
      eyebrow: "দূঃখি সিরিয়াল", title: "লাইনে না দাঁড়িয়ে ডাক্তারের সিরিয়াল", sub: "ভোর থেকে লাইনে দাঁড়ানোর দরকার নেই। কেমন ডাক্তার লাগবে জানান — আমাদের টিম ফোন করে সিরিয়াল নিতে সাহায্য করবে।",
      ask: "সিরিয়াল চাই", second: "কাছের ডাক্তার খুঁজুন",
      facts: ["অনুরোধ পাঠানো ফ্রি", "টিম ফোন করে নিশ্চিত করে", "ডাক্তারের ফি চেম্বারে দিতে হয়"],
      listT: "ডাক্তার চেনেন না? ধরন বাছুন", listS: "যেকোনোটায় চাপলে ফর্মে বাছাই হয়ে যাবে",
      choices: {
        medicine: { t: "মেডিসিন", d: "জ্বর, প্রেসার, ডায়াবেটিস, গ্যাস্ট্রিক আর সাধারণ সমস্যা" },
        child: { t: "শিশু বিশেষজ্ঞ", d: "নবজাতক থেকে ১৮ বছর পর্যন্ত" },
        gyne: { t: "গাইনি ও গর্ভকালীন", d: "মেয়েদের স্বাস্থ্য আর গর্ভকালীন চেকআপ" },
        heart: { t: "হৃদরোগ", d: "বুকে ব্যথা, উচ্চ রক্তচাপ, হার্টের চেকআপ" },
        bone: { t: "হাড় ও জোড়া", d: "কোমর ব্যথা, হাঁটু ব্যথা, হাড় ভাঙা" },
        other: { t: "অন্য / বুঝতে পারছি না", d: "সমস্যাটা লিখুন — আমরা ঠিক ডাক্তার খুঁজে দেব" },
      },
      steps: [{ t: "অনুরোধ পাঠান", d: "কেমন ডাক্তার, কোন দিন, কী সমস্যা" }, { t: "আমরা ফোন করি", d: "ডাক্তার, জায়গা আর সময় নিশ্চিত করি" }, { t: "সময়মতো যান", d: "সিরিয়াল নম্বর পাবেন — লম্বা লাইন নয়" }],
      formT: "টিমকে সিরিয়ালের কথা জানান", formS: "চারটা ছোট ধাপ, এক মিনিটের মতো লাগবে।",
      q: ["কেমন ডাক্তার লাগবে?", "কোন দিন?", "রোগীর কথা", "আপনার সাথে কীভাবে যোগাযোগ করব?"], stepNames: common.bn.stepNames,
      timingL: "কোন দিন?", timings: common.bn.timingsDay,
      placeL: "ডাক্তার বা হাসপাতাল (জানা থাকলে)", placePh: "নাম লিখুন, না জানলে লিখুন “যেকোনো”", infoL: "রোগীর বয়স", infoPh: "যেমন: ৪৫", noteL: "কী সমস্যা?", notePh: "যেমন: ৩ দিন ধরে জ্বর",
      forT: "কাদের কাজে লাগবে", forList: [{ t: "বয়স্ক রোগী", d: "যারা লম্বা লাইনে দাঁড়াতে পারেন না" }, { t: "গ্রামের মানুষ", d: "যারা শহরের চেম্বার চেনেন না" }, { t: "কর্মজীবী মানুষ", d: "যাদের পুরো দিন নষ্ট করার উপায় নেই" }, { t: "প্রবাসী পরিবার", d: "দেশে থাকা বাবা-মায়ের জন্য" }],
      infoT: "জেনে রাখুন", info: [
        { t: "যাওয়ার আগে", list: ["পুরনো প্রেসক্রিপশন আর রিপোর্ট একসাথে রাখুন", "সময়ের ১৫ মিনিট আগে পৌঁছান", "ডাক্তারকে কী জিজ্ঞেস করবেন, লিখে রাখুন"] },
        { t: "খরচ নিয়ে", list: ["অনুরোধ পাঠানো ফ্রি", "ডাক্তারের ফি চেম্বারে দিতে হয়", "ফোন করলে ফি কত জেনে নিন"] },
        { t: "জরুরি হলে", list: ["বুকে তীব্র ব্যথা বা শ্বাসকষ্ট হলে ৯৯৯-এ ফোন করুন", "কাছের হাসপাতালের ইমার্জেন্সিতে যান", "সিরিয়ালের অপেক্ষা করবেন না"] },
      ],
      faqT: "প্রশ্ন ও উত্তর", faq: [
        { q: "পাঠালেই কি সিরিয়াল হয়ে যায়?", a: "না। আমাদের টিম আগে ফোন করে ডাক্তার, জায়গা আর সময় নিশ্চিত করবে। তারপরই সিরিয়াল হবে।" },
        { q: "নির্দিষ্ট ডাক্তার বাছতে পারি?", a: "হ্যাঁ। ফর্মে ডাক্তারের নাম লিখুন। ‘ডাক্তার’ পাতায় যাচাই করা ডাক্তারও খুঁজতে পারেন।" },
        { q: "কি টাকা লাগে?", a: "অনুরোধ পাঠানো ফ্রি, এই সাইটে কোনো টাকা নেওয়া হয় না। ডাক্তারের ফি চেম্বারে দিতে হয়।" },
      ],
      joinT: "ডাক্তার বা চেম্বার? দূঃখির মাধ্যমে রোগী নিন", joinS: "দূঃখিতে যোগ দিয়ে আপনার রোগীদের সিরিয়াল সহজ করুন।", join: "সেবাদাতা হিসেবে যোগ দিন",
      okT: "অনুরোধ পেয়েছি", ok: "আমাদের টিম ফোন করে ডাক্তার আর সময় নিশ্চিত করবে। ফোনটা কাছে রাখুন।",
    },
  },
  lab: {
    en: {
      metaTitle: "Lab Tests", metaDesc: "Blood, sugar, urine tests and more — the Dukhee team helps arrange the test and sample collection from home where possible.",
      eyebrow: "Dukhee Lab Tests", title: "Tests without running around", sub: "Tell us which test you need. Our team finds a lab near you and, where possible, arranges someone to collect the sample from your home.",
      ask: "Ask for a test", second: "Which tests",
      facts: ["Sample from home where possible", "Report from a registered lab", "Price told before the test"],
      listT: "Which test?", listS: "Tap one to choose it in the form",
      choices: {
        blood: { t: "Blood test", d: "CBC, blood group, typhoid, dengue and others" },
        sugar: { t: "Sugar and diabetes", d: "Fasting sugar, HbA1c" },
        urine: { t: "Urine and stool", d: "Routine urine and stool tests" },
        ecg: { t: "ECG", d: "Heart tracing — at the lab or at home" },
        checkup: { t: "Full check-up", d: "A set of tests for yearly health check" },
        other: { t: "Other / as prescribed", d: "Write what the doctor wrote" },
      },
      steps: [{ t: "Send a request", d: "Which test, which day, where" }, { t: "We call you", d: "We tell you the lab, price and time" }, { t: "Sample and report", d: "Sample is taken; you get the report" }],
      formT: "Tell our team about the test", formS: "Four short steps. Takes about a minute.",
      q: ["Which test?", "Which day?", "Where and for whom?", "How can we reach you?"], stepNames: common.en.stepNames,
      timingL: "Which day?", timings: common.en.timingsDay,
      placeL: "Address for sample collection", placePh: "House, road, area", infoL: "Patient’s age", infoPh: "e.g. 60", noteL: "Test name or doctor’s advice", notePh: "e.g. CBC, fasting sugar",
      forT: "Who it helps", forList: [{ t: "Elderly at home", d: "Who find it hard to travel" }, { t: "Bedridden patients", d: "Who cannot go to a lab" }, { t: "Regular tests", d: "Diabetes or kidney patients" }, { t: "Busy families", d: "No time to queue at the lab" }],
      infoT: "Good to know", info: [
        { t: "Before the test", list: ["Some tests need fasting — we will tell you", "Keep the doctor’s prescription ready", "Drink water unless told not to"] },
        { t: "About the price", list: ["Price depends on the test and the lab", "Home collection may cost a little extra", "We tell you the price before the test"] },
        { t: "Not possible at home", list: ["X-ray, ultrasound, CT and MRI", "For these we help book a time at the lab", "In an emergency go to hospital or call 999"] },
      ],
      faqT: "Questions", faq: [
        { q: "Is home collection available everywhere?", a: "Not yet. It depends on the labs in your area. When we call, we will tell you if home collection is possible." },
        { q: "Which lab does the test?", a: "A registered lab or diagnostic centre. We tell you the name before the test." },
        { q: "Do I pay on this site?", a: "No. No payment is taken on this site. You pay the lab directly." },
      ],
      joinT: "Lab or diagnostic centre? Work with Dukhee", joinS: "Join Dukhee and reach patients who need tests at home.", join: "Join as a provider",
      okT: "Request received", ok: "Our team will call you with the lab, price and time. Keep your phone close.",
    },
    bn: {
      metaTitle: "ল্যাব টেস্ট", metaDesc: "রক্ত, সুগার, প্রস্রাবসহ নানা টেস্ট — দূঃখি টিম টেস্ট আর সম্ভব হলে বাসা থেকে নমুনা নেওয়ার ব্যবস্থা করে।",
      eyebrow: "দূঃখি ল্যাব টেস্ট", title: "দৌড়াদৌড়ি ছাড়াই টেস্ট", sub: "কোন টেস্ট লাগবে জানান। আমাদের টিম কাছের ল্যাব খুঁজে দেবে, আর সম্ভব হলে বাসায় এসে নমুনা নেওয়ার ব্যবস্থা করবে।",
      ask: "টেস্ট করাতে চাই", second: "কোন কোন টেস্ট",
      facts: ["সম্ভব হলে বাসা থেকে নমুনা", "রেজিস্টার্ড ল্যাবের রিপোর্ট", "টেস্টের আগেই দাম জানাই"],
      listT: "কোন টেস্ট?", listS: "যেকোনোটায় চাপলে ফর্মে বাছাই হয়ে যাবে",
      choices: {
        blood: { t: "রক্ত পরীক্ষা", d: "সিবিসি, রক্তের গ্রুপ, টাইফয়েড, ডেঙ্গু ইত্যাদি" },
        sugar: { t: "সুগার ও ডায়াবেটিস", d: "খালি পেটে সুগার, HbA1c" },
        urine: { t: "প্রস্রাব ও পায়খানা", d: "রুটিন প্রস্রাব আর পায়খানা পরীক্ষা" },
        ecg: { t: "ইসিজি", d: "হার্টের পরীক্ষা — ল্যাবে বা বাসায়" },
        checkup: { t: "পুরো চেকআপ", d: "বছরে একবার শরীর দেখার কয়েকটা টেস্ট" },
        other: { t: "অন্য / ডাক্তার যা লিখেছেন", d: "প্রেসক্রিপশনে যা লেখা, তা লিখুন" },
      },
      steps: [{ t: "অনুরোধ পাঠান", d: "কোন টেস্ট, কোন দিন, কোথায়" }, { t: "আমরা ফোন করি", d: "ল্যাব, দাম আর সময় জানাই" }, { t: "নমুনা আর রিপোর্ট", d: "নমুনা নেওয়া হয়, রিপোর্ট পান" }],
      formT: "টিমকে টেস্টের কথা জানান", formS: "চারটা ছোট ধাপ, এক মিনিটের মতো লাগবে।",
      q: ["কোন টেস্ট?", "কোন দিন?", "কোথায়, কার জন্য?", "আপনার সাথে কীভাবে যোগাযোগ করব?"], stepNames: common.bn.stepNames,
      timingL: "কোন দিন?", timings: common.bn.timingsDay,
      placeL: "নমুনা নেওয়ার ঠিকানা", placePh: "বাসা, রাস্তা, এলাকা", infoL: "রোগীর বয়স", infoPh: "যেমন: ৬০", noteL: "টেস্টের নাম বা ডাক্তারের পরামর্শ", notePh: "যেমন: সিবিসি, খালি পেটে সুগার",
      forT: "কাদের কাজে লাগবে", forList: [{ t: "বাসায় থাকা বয়স্ক", d: "যাদের বাইরে যেতে কষ্ট হয়" }, { t: "শয্যাশায়ী রোগী", d: "যারা ল্যাবে যেতে পারেন না" }, { t: "নিয়মিত টেস্ট", d: "ডায়াবেটিস বা কিডনির রোগী" }, { t: "ব্যস্ত পরিবার", d: "ল্যাবে লাইনে দাঁড়ানোর সময় নেই" }],
      infoT: "জেনে রাখুন", info: [
        { t: "টেস্টের আগে", list: ["কিছু টেস্টে খালি পেটে থাকতে হয় — আমরা বলে দেব", "ডাক্তারের প্রেসক্রিপশন হাতের কাছে রাখুন", "নিষেধ না থাকলে পানি খান"] },
        { t: "দাম নিয়ে", list: ["দাম টেস্ট আর ল্যাবের উপর নির্ভর করে", "বাসা থেকে নমুনা নিলে একটু বেশি লাগতে পারে", "টেস্টের আগেই দাম জানাই"] },
        { t: "বাসায় হয় না", list: ["এক্স-রে, আলট্রাসাউন্ড, সিটি আর এমআরআই", "এগুলোর জন্য ল্যাবে সময় ঠিক করে দিই", "জরুরি হলে হাসপাতালে যান বা ৯৯৯-এ ফোন করুন"] },
      ],
      faqT: "প্রশ্ন ও উত্তর", faq: [
        { q: "সব জায়গায় কি বাসা থেকে নমুনা নেওয়া যায়?", a: "এখনো না। আপনার এলাকার ল্যাবের উপর নির্ভর করে। ফোন করলে জানিয়ে দেব বাসা থেকে নেওয়া যাবে কি না।" },
        { q: "কোন ল্যাবে টেস্ট হবে?", a: "রেজিস্টার্ড ল্যাব বা ডায়াগনস্টিক সেন্টারে। টেস্টের আগেই নাম জানিয়ে দেব।" },
        { q: "এই সাইটে কি টাকা দিতে হয়?", a: "না। এই সাইটে কোনো টাকা নেওয়া হয় না। ল্যাবকে সরাসরি দেবেন।" },
      ],
      joinT: "ল্যাব বা ডায়াগনস্টিক সেন্টার? দূঃখির সাথে কাজ করুন", joinS: "দূঃখিতে যোগ দিয়ে বাসায় টেস্ট দরকার এমন রোগীদের কাছে পৌঁছান।", join: "সেবাদাতা হিসেবে যোগ দিন",
      okT: "অনুরোধ পেয়েছি", ok: "আমাদের টিম ফোন করে ল্যাব, দাম আর সময় জানাবে। ফোনটা কাছে রাখুন।",
    },
  },
  mother_child: {
    en: {
      metaTitle: "Mother & Child", metaDesc: "Pregnancy check-ups, newborn care, vaccination and feeding help — the Dukhee team connects mothers with the right care.",
      eyebrow: "Dukhee Mother & Child", title: "Care for mother and baby", sub: "From pregnancy to the first years of your child — tell us what you need. Our team connects you with a doctor, nurse or health worker.",
      ask: "Ask for help", second: "What we help with",
      facts: ["From pregnancy to childhood", "Female carer if you want", "Sending a request is free"],
      listT: "What we help with", listS: "Tap one to choose it in the form",
      choices: {
        pregnancy: { t: "Pregnancy check-up", d: "Regular check-ups during pregnancy" },
        delivery: { t: "Planning the delivery", d: "Which hospital, what to prepare" },
        newborn: { t: "Newborn care at home", d: "Care for mother and baby after birth" },
        vaccine: { t: "Vaccination guidance", d: "Which vaccine, when and where" },
        feeding: { t: "Breastfeeding help", d: "Help with feeding the baby" },
        child_ill: { t: "Child is unwell", d: "Fever, cough, diarrhoea in children" },
      },
      steps: [{ t: "Send a request", d: "What help, which day" }, { t: "We call you", d: "We understand and find the right person" }, { t: "Care begins", d: "Doctor, nurse or health worker helps you" }],
      formT: "Tell our team what you need", formS: "Four short steps. Takes about a minute.",
      q: ["What help is needed?", "Which day?", "About the mother or child", "How can we reach you?"], stepNames: common.en.stepNames,
      timingL: "Which day?", timings: common.en.timingsDay,
      placeL: "Village / area", placePh: "Village, union or area", infoL: "Age (mother or child)", infoPh: "e.g. 7 months pregnant / baby 2 months", noteL: "What is happening?", notePh: "e.g. first pregnancy, no check-up yet",
      forT: "Who it helps", forList: [{ t: "First-time mothers", d: "Who have many questions" }, { t: "Mothers in villages", d: "Far from a good hospital" }, { t: "Working parents", d: "Who need help at home" }, { t: "Families abroad", d: "Caring for a wife or daughter at home" }],
      infoT: "Good to know", info: [
        { t: "During pregnancy", list: ["At least 4 check-ups during pregnancy", "Eat iron-rich food and rest", "Keep the pregnancy card with you"] },
        { t: "Danger signs — go now", list: ["Bleeding or severe stomach pain", "Fits, severe headache or blurred vision", "Baby stops moving — call 999 or go to hospital"] },
        { t: "For the baby", list: ["Only breast milk for the first 6 months", "Follow the government vaccine schedule (EPI)", "Fever in a newborn is always urgent"] },
      ],
      faqT: "Questions", faq: [
        { q: "Can I ask for a female doctor or nurse?", a: "Yes. Write it in the form and we will try our best to arrange a female carer." },
        { q: "Do you give vaccines?", a: "We guide you to the nearest government or approved vaccine centre. Government EPI vaccines are free." },
        { q: "Does it cost money?", a: "Sending a request is free. If a service has a fee, we tell you before it starts." },
      ],
      joinT: "Midwife, gynae doctor or child specialist?", joinS: "Join Dukhee and help mothers and babies near you.", join: "Join as a provider",
      okT: "Request received", ok: "Our team will call you soon to understand what you need. Keep your phone close.",
    },
    bn: {
      metaTitle: "মা ও শিশু", metaDesc: "গর্ভকালীন চেকআপ, নবজাতকের যত্ন, টিকা আর বুকের দুধ খাওয়ানোয় সাহায্য — দূঃখি টিম মা ও শিশুকে ঠিক সেবার সাথে যুক্ত করে।",
      eyebrow: "দূঃখি মা ও শিশু", title: "মা আর শিশুর যত্ন", sub: "গর্ভের সময় থেকে শিশুর প্রথম বছরগুলো পর্যন্ত — কী লাগবে জানান। আমাদের টিম ডাক্তার, নার্স বা স্বাস্থ্যকর্মীর সাথে যুক্ত করে দেবে।",
      ask: "সাহায্য চাই", second: "কী কী সাহায্য",
      facts: ["গর্ভকাল থেকে শৈশব পর্যন্ত", "চাইলে মহিলা সেবাদাতা", "অনুরোধ পাঠানো ফ্রি"],
      listT: "কী কী সাহায্য করি", listS: "যেকোনোটায় চাপলে ফর্মে বাছাই হয়ে যাবে",
      choices: {
        pregnancy: { t: "গর্ভকালীন চেকআপ", d: "গর্ভের সময় নিয়মিত চেকআপ" },
        delivery: { t: "প্রসবের প্রস্তুতি", d: "কোন হাসপাতাল, কী কী লাগবে" },
        newborn: { t: "বাসায় নবজাতকের যত্ন", d: "জন্মের পর মা আর শিশুর যত্ন" },
        vaccine: { t: "টিকার পরামর্শ", d: "কোন টিকা, কবে, কোথায়" },
        feeding: { t: "বুকের দুধ খাওয়ানো", d: "শিশুকে খাওয়াতে সাহায্য" },
        child_ill: { t: "শিশু অসুস্থ", d: "শিশুর জ্বর, কাশি, ডায়রিয়া" },
      },
      steps: [{ t: "অনুরোধ পাঠান", d: "কী সাহায্য, কোন দিন" }, { t: "আমরা ফোন করি", d: "বুঝে নিয়ে ঠিক মানুষ খুঁজি" }, { t: "যত্ন শুরু", d: "ডাক্তার, নার্স বা স্বাস্থ্যকর্মী সাহায্য করেন" }],
      formT: "টিমকে কী লাগবে জানান", formS: "চারটা ছোট ধাপ, এক মিনিটের মতো লাগবে।",
      q: ["কী সাহায্য লাগবে?", "কোন দিন?", "মা বা শিশুর কথা", "আপনার সাথে কীভাবে যোগাযোগ করব?"], stepNames: common.bn.stepNames,
      timingL: "কোন দিন?", timings: common.bn.timingsDay,
      placeL: "গ্রাম / এলাকা", placePh: "গ্রাম, ইউনিয়ন বা এলাকা", infoL: "বয়স (মা বা শিশুর)", infoPh: "যেমন: ৭ মাসের গর্ভবতী / শিশু ২ মাস", noteL: "কী হচ্ছে লিখুন", notePh: "যেমন: প্রথমবার মা হচ্ছি, এখনো চেকআপ হয়নি",
      forT: "কাদের কাজে লাগবে", forList: [{ t: "প্রথমবার মা", d: "যাদের মনে অনেক প্রশ্ন" }, { t: "গ্রামের মা", d: "ভালো হাসপাতাল থেকে দূরে" }, { t: "কর্মজীবী বাবা-মা", d: "যাদের বাসায় সাহায্য দরকার" }, { t: "প্রবাসী পরিবার", d: "দেশে থাকা স্ত্রী বা মেয়ের জন্য" }],
      infoT: "জেনে রাখুন", info: [
        { t: "গর্ভের সময়", list: ["গর্ভকালে অন্তত ৪ বার চেকআপ করান", "আয়রনযুক্ত খাবার খান, বিশ্রাম নিন", "গর্ভকালীন কার্ড সাথে রাখুন"] },
        { t: "বিপদের লক্ষণ — এখনই যান", list: ["রক্ত যাওয়া বা পেটে তীব্র ব্যথা", "খিঁচুনি, তীব্র মাথাব্যথা বা চোখে ঝাপসা দেখা", "বাচ্চার নড়াচড়া বন্ধ — ৯৯৯-এ ফোন করুন বা হাসপাতালে যান"] },
        { t: "শিশুর জন্য", list: ["প্রথম ৬ মাস শুধু মায়ের দুধ", "সরকারি টিকার তালিকা (ইপিআই) মেনে টিকা দিন", "নবজাতকের জ্বর সবসময় জরুরি"] },
      ],
      faqT: "প্রশ্ন ও উত্তর", faq: [
        { q: "মহিলা ডাক্তার বা নার্স চাইতে পারি?", a: "হ্যাঁ। ফর্মে লিখে দিন, আমরা যথাসাধ্য চেষ্টা করব মহিলা সেবাদাতা দিতে।" },
        { q: "আপনারা কি টিকা দেন?", a: "কাছের সরকারি বা অনুমোদিত টিকাকেন্দ্রের খোঁজ দিই। সরকারি ইপিআই টিকা বিনামূল্যে।" },
        { q: "কি টাকা লাগে?", a: "অনুরোধ পাঠানো ফ্রি। কোনো সেবায় খরচ থাকলে শুরুর আগেই জানিয়ে দেব।" },
      ],
      joinT: "ধাত্রী, গাইনি ডাক্তার বা শিশু বিশেষজ্ঞ?", joinS: "দূঃখিতে যোগ দিয়ে আপনার এলাকার মা আর শিশুদের পাশে দাঁড়ান।", join: "সেবাদাতা হিসেবে যোগ দিন",
      okT: "অনুরোধ পেয়েছি", ok: "আমাদের টিম শীঘ্রই ফোন করে কী লাগবে বুঝে নেবে। ফোনটা কাছে রাখুন।",
    },
  },
  physio: {
    en: {
      metaTitle: "Physiotherapy", metaDesc: "Physiotherapy at home for back pain, after stroke, after fracture and for the elderly — the Dukhee team helps arrange a therapist.",
      eyebrow: "Dukhee Physiotherapy", title: "Physiotherapy at home", sub: "Back pain, after a stroke or a fracture, or an elderly parent who finds walking hard — tell us. Our team helps arrange a physiotherapist.",
      ask: "Ask for a therapist", second: "What we help with",
      facts: ["Therapy at home", "Qualified physiotherapists", "Fee told before starting"],
      listT: "What we help with", listS: "Tap one to choose it in the form",
      choices: {
        back: { t: "Back and neck pain", d: "Long-term pain, slipped disc" },
        stroke: { t: "After a stroke", d: "Help to move hands and legs again" },
        fracture: { t: "After fracture or surgery", d: "Getting back to walking and work" },
        joint: { t: "Knee and joint pain", d: "Arthritis, frozen shoulder" },
        elderly: { t: "Elderly mobility", d: "Balance, walking, fewer falls" },
        other: { t: "Other", d: "Tell us the problem" },
      },
      steps: [{ t: "Send a request", d: "Problem, day and place" }, { t: "We call you", d: "We fix the therapist, time and fee" }, { t: "Therapy begins", d: "Sessions at home, step by step" }],
      formT: "Tell our team about the therapy", formS: "Four short steps. Takes about a minute.",
      q: ["What is the problem?", "When to start?", "About the patient", "How can we reach you?"], stepNames: common.en.stepNames,
      timingL: "When to start?", timings: common.en.timingsDay,
      placeL: "Home address", placePh: "House, road, area", infoL: "Patient’s age", infoPh: "e.g. 68", noteL: "More about the problem", notePh: "e.g. stroke 2 months ago, right hand weak",
      forT: "Who it helps", forList: [{ t: "Stroke patients", d: "Who need regular therapy" }, { t: "After surgery", d: "Who can’t travel to a centre" }, { t: "Elderly parents", d: "Who find walking hard" }, { t: "Office workers", d: "With long-term back or neck pain" }],
      infoT: "Good to know", info: [
        { t: "Before the first session", list: ["Keep the doctor’s advice and X-ray reports ready", "Wear loose, comfortable clothes", "Keep a little space free in the room"] },
        { t: "About the fee", list: ["Fee depends on sessions and the problem", "Often several sessions are needed", "Agree on the fee before starting"] },
        { t: "See a doctor first if", list: ["Pain after a fresh injury or fall", "Sudden weakness of face, arm or leg — call 999", "Fever with back pain"] },
      ],
      faqT: "Questions", faq: [
        { q: "How many sessions are needed?", a: "It depends on the problem. The physiotherapist will tell you after the first session." },
        { q: "Can I ask for a female therapist?", a: "Yes. Write it in the form and we will try our best." },
        { q: "Do I pay on this site?", a: "No. No payment is taken on this site. The fee is agreed before therapy starts." },
      ],
      joinT: "Physiotherapist? Work with Dukhee", joinS: "Join Dukhee and help patients at home in your area.", join: "Join as a provider",
      okT: "Request received", ok: "Our team will call you to fix the therapist and time. Keep your phone close.",
    },
    bn: {
      metaTitle: "ফিজিওথেরাপি", metaDesc: "কোমর ব্যথা, স্ট্রোক বা হাড় ভাঙার পরে আর বয়স্কদের জন্য বাসায় ফিজিওথেরাপি — দূঃখি টিম থেরাপিস্ট খুঁজে দিতে সাহায্য করে।",
      eyebrow: "দূঃখি ফিজিওথেরাপি", title: "বাসায় ফিজিওথেরাপি", sub: "কোমর ব্যথা, স্ট্রোক বা হাড় ভাঙার পর, কিংবা বাবা-মায়ের হাঁটতে কষ্ট — জানান। আমাদের টিম ফিজিওথেরাপিস্ট খুঁজে দিতে সাহায্য করবে।",
      ask: "থেরাপিস্ট চাই", second: "কী কী সমস্যায়",
      facts: ["বাসায় এসে থেরাপি", "প্রশিক্ষিত ফিজিওথেরাপিস্ট", "শুরুর আগেই খরচ জানাই"],
      listT: "কী কী সমস্যায় সাহায্য করি", listS: "যেকোনোটায় চাপলে ফর্মে বাছাই হয়ে যাবে",
      choices: {
        back: { t: "কোমর আর ঘাড় ব্যথা", d: "অনেক দিনের ব্যথা, ডিস্কের সমস্যা" },
        stroke: { t: "স্ট্রোকের পর", d: "হাত-পা আবার নাড়াতে সাহায্য" },
        fracture: { t: "হাড় ভাঙা বা অপারেশনের পর", d: "আবার হাঁটা আর কাজে ফেরা" },
        joint: { t: "হাঁটু আর জোড়ার ব্যথা", d: "বাত, কাঁধ জমে যাওয়া" },
        elderly: { t: "বয়স্কদের চলাফেরা", d: "ভারসাম্য, হাঁটা, পড়ে যাওয়া কমানো" },
        other: { t: "অন্য", d: "সমস্যাটা লিখুন" },
      },
      steps: [{ t: "অনুরোধ পাঠান", d: "কী সমস্যা, কোন দিন, কোথায়" }, { t: "আমরা ফোন করি", d: "থেরাপিস্ট, সময় আর খরচ ঠিক করি" }, { t: "থেরাপি শুরু", d: "বাসায়, ধাপে ধাপে সেশন" }],
      formT: "টিমকে থেরাপির কথা জানান", formS: "চারটা ছোট ধাপ, এক মিনিটের মতো লাগবে।",
      q: ["কী সমস্যা?", "কবে শুরু করবেন?", "রোগীর কথা", "আপনার সাথে কীভাবে যোগাযোগ করব?"], stepNames: common.bn.stepNames,
      timingL: "কবে শুরু?", timings: common.bn.timingsDay,
      placeL: "বাসার ঠিকানা", placePh: "বাসা, রাস্তা, এলাকা", infoL: "রোগীর বয়স", infoPh: "যেমন: ৬৮", noteL: "সমস্যা আরেকটু লিখুন", notePh: "যেমন: ২ মাস আগে স্ট্রোক, ডান হাত দুর্বল",
      forT: "কাদের কাজে লাগবে", forList: [{ t: "স্ট্রোকের রোগী", d: "যাদের নিয়মিত থেরাপি লাগে" }, { t: "অপারেশনের পর", d: "যারা সেন্টারে যেতে পারেন না" }, { t: "বয়স্ক বাবা-মা", d: "যাদের হাঁটতে কষ্ট হয়" }, { t: "অফিসের কাজের মানুষ", d: "অনেক দিনের কোমর বা ঘাড় ব্যথা" }],
      infoT: "জেনে রাখুন", info: [
        { t: "প্রথম সেশনের আগে", list: ["ডাক্তারের পরামর্শ আর এক্স-রে রিপোর্ট হাতের কাছে রাখুন", "ঢিলেঢালা আরামের কাপড় পরুন", "ঘরে একটু জায়গা ফাঁকা রাখুন"] },
        { t: "খরচ নিয়ে", list: ["খরচ সেশন আর সমস্যার উপর নির্ভর করে", "প্রায়ই কয়েকটা সেশন লাগে", "শুরুর আগেই খরচ ঠিক করে নিন"] },
        { t: "আগে ডাক্তার দেখান যদি", list: ["নতুন আঘাত বা পড়ে যাওয়ার পর ব্যথা", "হঠাৎ মুখ, হাত বা পা অবশ — ৯৯৯-এ ফোন করুন", "কোমর ব্যথার সাথে জ্বর"] },
      ],
      faqT: "প্রশ্ন ও উত্তর", faq: [
        { q: "কয়টা সেশন লাগবে?", a: "সমস্যার উপর নির্ভর করে। প্রথম সেশনের পর থেরাপিস্ট বলে দেবেন।" },
        { q: "মহিলা থেরাপিস্ট চাইতে পারি?", a: "হ্যাঁ। ফর্মে লিখে দিন, আমরা যথাসাধ্য চেষ্টা করব।" },
        { q: "এই সাইটে কি টাকা দিতে হয়?", a: "না। এই সাইটে কোনো টাকা নেওয়া হয় না। থেরাপি শুরুর আগে খরচ ঠিক হয়।" },
      ],
      joinT: "ফিজিওথেরাপিস্ট? দূঃখির সাথে কাজ করুন", joinS: "দূঃখিতে যোগ দিয়ে আপনার এলাকার রোগীদের বাসায় সেবা দিন।", join: "সেবাদাতা হিসেবে যোগ দিন",
      okT: "অনুরোধ পেয়েছি", ok: "আমাদের টিম ফোন করে থেরাপিস্ট আর সময় ঠিক করবে। ফোনটা কাছে রাখুন।",
    },
  },
  camp: {
    en: {
      metaTitle: "Medical Camps", metaDesc: "Free health camps in villages and towns — ask for a camp in your area, or join as a volunteer doctor.",
      eyebrow: "Dukhee Medical Camps", title: "Free health camps, near you", sub: "Dukhee holds free health camps with volunteer doctors in villages and towns. Ask for a camp in your area — schools, mosques, clubs and unions can apply.",
      ask: "Ask for a camp", second: "See our camps",
      facts: ["Free check-up for everyone", "Volunteer doctors", "Health Card holders go first"],
      listT: "What kind of camp do you want?", listS: "Tap one to choose it in the form",
      choices: {
        general: { t: "General health camp", d: "Pressure, sugar, general check-up" },
        eye: { t: "Eye camp", d: "Eye check-up and advice" },
        dental: { t: "Dental camp", d: "Teeth and gum check-up" },
        diabetes: { t: "Diabetes and pressure", d: "Sugar and blood pressure screening" },
        mother_child: { t: "Mother and child", d: "Check-up for mothers and children" },
        other: { t: "Other", d: "Tell us what your area needs" },
      },
      steps: [{ t: "Send a request", d: "Where, what kind, how many people" }, { t: "We plan with you", d: "We fix the date, place and doctors" }, { t: "Camp day", d: "People get free check-ups and advice" }],
      formT: "Ask for a camp in your area", formS: "Four short steps. Takes about a minute.",
      q: ["What kind of camp?", "When?", "Where and how many people?", "How can we reach you?"], stepNames: ["Camp", "When", "Place", "Contact"],
      timingL: "When?", timings: { month: "This month", next_month: "Next month", flexible: "Any time" },
      placeL: "Place (school, village, union)", placePh: "e.g. Ghatail High School ground", infoL: "About how many people?", infoPh: "e.g. 200", noteL: "Who is organising and more details", notePh: "e.g. union council, local club",
      forT: "Who can apply", forList: [{ t: "Schools and colleges", d: "For students and families" }, { t: "Mosques and clubs", d: "For the local community" }, { t: "Union councils", d: "For whole villages" }, { t: "Factories", d: "For workers" }],
      infoT: "Good to know", info: [
        { t: "What the organiser gives", list: ["A clean place with some shade", "Tables, chairs and drinking water", "Telling people in the area beforehand"] },
        { t: "What Dukhee gives", list: ["Volunteer doctors and health workers", "Free check-up and advice", "A list of who needs more care"] },
        { t: "Not at a camp", list: ["Operations or emergency treatment", "Selling medicine", "In an emergency call 999"] },
      ],
      faqT: "Questions", faq: [
        { q: "How will I know about a camp near me?", a: "Every camp is listed on this page with the date, place and map. Check the list for your district." },
        { q: "Is the camp really free?", a: "Yes. Check-up and advice at a Dukhee camp are free. No payment is taken." },
        { q: "I am a doctor. Can I volunteer?", a: "Yes. Join as a provider and tell us you want to volunteer at camps." },
      ],
      joinT: "Doctor or health worker? Volunteer at our camps", joinS: "A few hours of your time can help hundreds of people.", join: "Join as a volunteer",
      okT: "Request received", ok: "Our team will call you to plan the camp. Keep your phone close.",
    },
    bn: {
      metaTitle: "মেডিকেল ক্যাম্প", metaDesc: "গ্রাম আর শহরে ফ্রি স্বাস্থ্য ক্যাম্প — আপনার এলাকায় ক্যাম্প চান, অথবা স্বেচ্ছাসেবী ডাক্তার হিসেবে যোগ দিন।",
      eyebrow: "দূঃখি মেডিকেল ক্যাম্প", title: "আপনার কাছেই ফ্রি স্বাস্থ্য ক্যাম্প", sub: "দূঃখি স্বেচ্ছাসেবী ডাক্তারদের নিয়ে গ্রাম আর শহরে ফ্রি স্বাস্থ্য ক্যাম্প করে। আপনার এলাকায় ক্যাম্প চান — স্কুল, মসজিদ, ক্লাব বা ইউনিয়ন আবেদন করতে পারে।",
      ask: "ক্যাম্প চাই", second: "ক্যাম্পের তালিকা",
      facts: ["সবার জন্য ফ্রি চেকআপ", "স্বেচ্ছাসেবী ডাক্তার", "হেলথ কার্ডধারীরা আগে সুযোগ পান"],
      listT: "কেমন ক্যাম্প চান?", listS: "যেকোনোটায় চাপলে ফর্মে বাছাই হয়ে যাবে",
      choices: {
        general: { t: "সাধারণ স্বাস্থ্য ক্যাম্প", d: "প্রেসার, সুগার, সাধারণ চেকআপ" },
        eye: { t: "চোখের ক্যাম্প", d: "চোখ পরীক্ষা আর পরামর্শ" },
        dental: { t: "দাঁতের ক্যাম্প", d: "দাঁত আর মাড়ির পরীক্ষা" },
        diabetes: { t: "ডায়াবেটিস ও প্রেসার", d: "সুগার আর রক্তচাপ মাপা" },
        mother_child: { t: "মা ও শিশু", d: "মা আর শিশুদের চেকআপ" },
        other: { t: "অন্য", d: "আপনার এলাকায় কী দরকার লিখুন" },
      },
      steps: [{ t: "অনুরোধ পাঠান", d: "কোথায়, কেমন, কতজন" }, { t: "একসাথে পরিকল্পনা", d: "তারিখ, জায়গা আর ডাক্তার ঠিক করি" }, { t: "ক্যাম্পের দিন", d: "মানুষ ফ্রি চেকআপ আর পরামর্শ পান" }],
      formT: "আপনার এলাকায় ক্যাম্প চান", formS: "চারটা ছোট ধাপ, এক মিনিটের মতো লাগবে।",
      q: ["কেমন ক্যাম্প?", "কবে?", "কোথায়, কতজন?", "আপনার সাথে কীভাবে যোগাযোগ করব?"], stepNames: ["ক্যাম্প", "কবে", "জায়গা", "যোগাযোগ"],
      timingL: "কবে?", timings: { month: "এই মাসে", next_month: "আগামী মাসে", flexible: "যেকোনো সময়" },
      placeL: "জায়গা (স্কুল, গ্রাম, ইউনিয়ন)", placePh: "যেমন: ঘাটাইল হাই স্কুল মাঠ", infoL: "আনুমানিক কতজন আসবেন?", infoPh: "যেমন: ২০০", noteL: "কে আয়োজন করছেন, আরো কিছু", notePh: "যেমন: ইউনিয়ন পরিষদ, এলাকার ক্লাব",
      forT: "কারা আবেদন করতে পারেন", forList: [{ t: "স্কুল ও কলেজ", d: "ছাত্রছাত্রী আর পরিবারের জন্য" }, { t: "মসজিদ ও ক্লাব", d: "এলাকার মানুষের জন্য" }, { t: "ইউনিয়ন পরিষদ", d: "পুরো গ্রামের জন্য" }, { t: "কারখানা", d: "শ্রমিকদের জন্য" }],
      infoT: "জেনে রাখুন", info: [
        { t: "আয়োজক যা দেবেন", list: ["ছায়া আছে এমন পরিষ্কার জায়গা", "টেবিল, চেয়ার আর খাবার পানি", "আগে থেকে এলাকার মানুষকে জানানো"] },
        { t: "দূঃখি যা দেবে", list: ["স্বেচ্ছাসেবী ডাক্তার আর স্বাস্থ্যকর্মী", "ফ্রি চেকআপ আর পরামর্শ", "কার আরো চিকিৎসা দরকার, তার তালিকা"] },
        { t: "ক্যাম্পে যা হয় না", list: ["অপারেশন বা জরুরি চিকিৎসা", "ওষুধ বিক্রি", "জরুরি হলে ৯৯৯-এ ফোন করুন"] },
      ],
      faqT: "প্রশ্ন ও উত্তর", faq: [
        { q: "কাছের ক্যাম্পের খবর কীভাবে পাব?", a: "প্রতিটি ক্যাম্প তারিখ, জায়গা আর ম্যাপসহ এই পাতার তালিকায় থাকে। আপনার জেলা বেছে দেখে নিন।" },
        { q: "ক্যাম্প কি সত্যিই ফ্রি?", a: "হ্যাঁ। দূঃখির ক্যাম্পে চেকআপ আর পরামর্শ বিনামূল্যে। কোনো টাকা নেওয়া হয় না।" },
        { q: "আমি ডাক্তার। স্বেচ্ছাসেবী হতে পারি?", a: "হ্যাঁ। সেবাদাতা হিসেবে যোগ দিন, আর জানান যে ক্যাম্পে স্বেচ্ছাসেবী হতে চান।" },
      ],
      joinT: "ডাক্তার বা স্বাস্থ্যকর্মী? ক্যাম্পে স্বেচ্ছাসেবী হোন", joinS: "আপনার কয়েক ঘণ্টা শত মানুষের উপকারে আসতে পারে।", join: "স্বেচ্ছাসেবী হিসেবে যোগ দিন",
      okT: "অনুরোধ পেয়েছি", ok: "আমাদের টিম ফোন করে ক্যাম্পের পরিকল্পনা করবে। ফোনটা কাছে রাখুন।",
    },
  },
  consult: {
    en: {
      metaTitle: "Online Consultation", metaDesc: "See a registered doctor by video call from home — the Dukhee team fixes the doctor and the time.",
      eyebrow: "Dukhee Online Consultation", title: "See a doctor from home", sub: "No need to travel far for every problem. Tell us the problem — our team fixes a registered doctor and a time, and the doctor talks to you by video call.",
      ask: "Ask for a video consult", second: "Find a verified doctor",
      facts: ["Registered (BMDC) doctors", "Video call on your phone", "Fee told before the call"],
      listT: "Which doctor do you need?", listS: "Tap one to choose it in the form",
      choices: {
        general: { t: "General doctor", d: "Fever, cold, gastric, pressure and sugar" },
        child: { t: "Child specialist", d: "Babies and children" },
        gyne: { t: "Gynae", d: "Women’s health and pregnancy questions" },
        skin: { t: "Skin", d: "Rash, itching, allergy" },
        mental: { t: "Mental health", d: "Worry, sadness, sleep problems" },
        report: { t: "Show a report", d: "Ask a doctor about test reports or old prescriptions" },
      },
      steps: [{ t: "Send a request", d: "Problem, doctor and day" }, { t: "We fix the time", d: "We call to confirm the doctor, fee and time" }, { t: "Video call", d: "The doctor talks to you and gives advice" }],
      formT: "Ask for a video consultation", formS: "Four short steps. Takes about a minute.",
      q: ["Which doctor?", "Which day?", "About the patient", "How can we reach you?"], stepNames: common.en.stepNames,
      timingL: "Which day?", timings: common.en.timingsDay,
      placeL: "Which app for the video call?", placePh: "e.g. WhatsApp, IMO or Messenger", infoL: "Patient’s age", infoPh: "e.g. 35", noteL: "What is the problem?", notePh: "e.g. skin rash for a week",
      forT: "Who it helps", forList: [{ t: "People far from town", d: "No good doctor nearby" }, { t: "Elderly and sick", d: "Who can’t travel easily" }, { t: "Follow-up visits", d: "Showing reports after treatment" }, { t: "Families abroad", d: "Joining the call for parents at home" }],
      infoT: "Good to know", info: [
        { t: "Before the call", list: ["Keep old prescriptions and reports near you", "Sit in a quiet place with good light", "Charge the phone and check the internet"] },
        { t: "About the fee", list: ["The doctor’s fee is told before the call", "No payment is taken on this site", "We tell you how to pay the doctor when we call"] },
        { t: "Not for emergencies", list: ["Chest pain, breathing trouble, heavy bleeding — call 999", "Fits or unconsciousness — go to hospital now", "Some problems need an in-person check; the doctor will say so"] },
      ],
      faqT: "Questions", faq: [
        { q: "Are the doctors real and registered?", a: "Yes. Only doctors with a BMDC registration consult through Dukhee. We tell you the doctor’s name before the call." },
        { q: "Will I get a prescription?", a: "If the doctor thinks it is right, they give advice and a prescription after the call. Some medicines need an in-person check." },
        { q: "Do I need a smartphone?", a: "A phone with video call (WhatsApp, IMO or Messenger) is best. If you don’t have one, write it in the form and we will find a way." },
      ],
      joinT: "Doctor? Give consultations through Dukhee", joinS: "Join Dukhee and reach patients in villages from your chamber or home.", join: "Join as a provider",
      okT: "Request received", ok: "Our team will call you to fix the doctor, fee and time. Keep your phone close.",
    },
    bn: {
      metaTitle: "অনলাইন পরামর্শ", metaDesc: "বাসায় বসে ভিডিও কলে নিবন্ধিত ডাক্তার দেখান — দূঃখি টিম ডাক্তার আর সময় ঠিক করে দেয়।",
      eyebrow: "দূঃখি অনলাইন পরামর্শ", title: "বাসায় বসে ডাক্তার দেখান", sub: "সব সমস্যায় দূরে যাওয়ার দরকার নেই। সমস্যাটা জানান — আমাদের টিম নিবন্ধিত ডাক্তার আর সময় ঠিক করে দেবে, ডাক্তার ভিডিও কলে আপনার সাথে কথা বলবেন।",
      ask: "ভিডিওতে ডাক্তার চাই", second: "যাচাই করা ডাক্তার খুঁজুন",
      facts: ["নিবন্ধিত (BMDC) ডাক্তার", "মোবাইলেই ভিডিও কল", "কলের আগেই ফি জানাই"],
      listT: "কেমন ডাক্তার লাগবে?", listS: "যেকোনোটায় চাপলে ফর্মে বাছাই হয়ে যাবে",
      choices: {
        general: { t: "সাধারণ ডাক্তার", d: "জ্বর, সর্দি, গ্যাস্ট্রিক, প্রেসার আর সুগার" },
        child: { t: "শিশু বিশেষজ্ঞ", d: "নবজাতক আর শিশুদের জন্য" },
        gyne: { t: "গাইনি", d: "মেয়েদের স্বাস্থ্য আর গর্ভকালীন প্রশ্ন" },
        skin: { t: "চর্মরোগ", d: "চুলকানি, দাগ, অ্যালার্জি" },
        mental: { t: "মনের স্বাস্থ্য", d: "দুশ্চিন্তা, মন খারাপ, ঘুমের সমস্যা" },
        report: { t: "রিপোর্ট দেখানো", d: "টেস্টের রিপোর্ট বা পুরনো প্রেসক্রিপশন নিয়ে প্রশ্ন" },
      },
      steps: [{ t: "অনুরোধ পাঠান", d: "কী সমস্যা, কেমন ডাক্তার, কোন দিন" }, { t: "সময় ঠিক করি", d: "ফোন করে ডাক্তার, ফি আর সময় নিশ্চিত করি" }, { t: "ভিডিও কল", d: "ডাক্তার কথা বলে পরামর্শ দেন" }],
      formT: "ভিডিওতে ডাক্তার দেখানোর অনুরোধ", formS: "চারটা ছোট ধাপ, এক মিনিটের মতো লাগবে।",
      q: ["কেমন ডাক্তার লাগবে?", "কোন দিন?", "রোগীর কথা", "আপনার সাথে কীভাবে যোগাযোগ করব?"], stepNames: common.bn.stepNames,
      timingL: "কোন দিন?", timings: common.bn.timingsDay,
      placeL: "কোন অ্যাপে ভিডিও কল?", placePh: "যেমন: WhatsApp, IMO বা Messenger", infoL: "রোগীর বয়স", infoPh: "যেমন: ৩৫", noteL: "কী সমস্যা?", notePh: "যেমন: এক সপ্তাহ ধরে গায়ে চুলকানি",
      forT: "কাদের কাজে লাগবে", forList: [{ t: "শহর থেকে দূরের মানুষ", d: "কাছে ভালো ডাক্তার নেই" }, { t: "বয়স্ক ও অসুস্থ", d: "যাদের যাতায়াতে কষ্ট" }, { t: "ফলো-আপ", d: "চিকিৎসার পর রিপোর্ট দেখানো" }, { t: "প্রবাসী পরিবার", d: "দেশে বাবা-মায়ের কলে যোগ দিন" }],
      infoT: "জেনে রাখুন", info: [
        { t: "কলের আগে", list: ["পুরনো প্রেসক্রিপশন আর রিপোর্ট হাতের কাছে রাখুন", "চুপচাপ, আলো আছে এমন জায়গায় বসুন", "ফোনে চার্জ আর ইন্টারনেট দেখে নিন"] },
        { t: "ফি নিয়ে", list: ["কলের আগেই ডাক্তারের ফি জানাই", "এই সাইটে কোনো টাকা নেওয়া হয় না", "ফোন করার সময় ফি কীভাবে দেবেন বলে দেব"] },
        { t: "জরুরি হলে নয়", list: ["বুকে ব্যথা, শ্বাসকষ্ট, বেশি রক্ত যাওয়া — ৯৯৯-এ ফোন করুন", "খিঁচুনি বা অজ্ঞান হলে এখনই হাসপাতালে যান", "কিছু সমস্যায় সামনাসামনি দেখাতে হয়, ডাক্তার বলে দেবেন"] },
      ],
      faqT: "প্রশ্ন ও উত্তর", faq: [
        { q: "ডাক্তাররা কি আসল ও নিবন্ধিত?", a: "হ্যাঁ। শুধু BMDC নিবন্ধন আছে এমন ডাক্তার দূঃখির মাধ্যমে পরামর্শ দেন। কলের আগেই ডাক্তারের নাম জানিয়ে দেব।" },
        { q: "প্রেসক্রিপশন পাব?", a: "ডাক্তার ঠিক মনে করলে কলের পরে পরামর্শ আর প্রেসক্রিপশন দেবেন। কিছু ওষুধের জন্য সামনাসামনি দেখাতে হয়।" },
        { q: "স্মার্টফোন লাগবে?", a: "ভিডিও কল করা যায় এমন ফোন (WhatsApp, IMO বা Messenger) হলে ভালো। না থাকলে ফর্মে লিখে দিন, আমরা উপায় বের করব।" },
      ],
      joinT: "ডাক্তার? দূঃখির মাধ্যমে পরামর্শ দিন", joinS: "দূঃখিতে যোগ দিয়ে চেম্বার বা বাসা থেকেই গ্রামের রোগীদের কাছে পৌঁছান।", join: "সেবাদাতা হিসেবে যোগ দিন",
      okT: "অনুরোধ পেয়েছি", ok: "আমাদের টিম ফোন করে ডাক্তার, ফি আর সময় ঠিক করবে। ফোনটা কাছে রাখুন।",
    },
  },
  medicine: {
    en: {
      metaTitle: "Medicine", metaDesc: "Medicine from a registered pharmacy, brought to your home — prescription medicines only with a prescription.",
      eyebrow: "Dukhee Medicine", title: "Medicine at your door", sub: "Find your medicine, add it to the cart, and order with your name, number and address. Our team confirms by phone and brings it from a registered pharmacy to your home.",
      ask: "See medicines", second: "Send a list instead",
      facts: ["From a registered pharmacy", "Prescription medicine only with a prescription", "Price told first, pay when you receive"],
      listT: "What we bring", listS: "Tap one to choose it in the form",
      choices: {
        prescription: { t: "Prescription medicine", d: "Medicines a doctor wrote for you" },
        regular: { t: "Regular medicine", d: "Monthly diabetes, pressure or heart medicine" },
        common: { t: "Common medicine", d: "Paracetamol, saline, antacid" },
        baby: { t: "Mother and baby", d: "Baby medicine, ORS, iron and vitamins" },
        device: { t: "Health devices", d: "Sugar meter, pressure machine, strips" },
        other: { t: "Other", d: "Write what you need" },
      },
      steps: [{ t: "Add to cart", d: "Find medicines and choose the quantity" }, { t: "Order", d: "Name, number, address — and the prescription if needed" }, { t: "Delivered home", d: "We call to confirm; check the medicine, then pay" }],
      formT: "Didn’t find your medicine? Write the names", formS: "Four short steps. Our team will arrange it.",
      q: ["What kind of medicine?", "When do you need it?", "Medicine and address", "How can we reach you?"], stepNames: common.en.stepNames,
      timingL: "When do you need it?", timings: common.en.timingsDay,
      placeL: "Delivery address", placePh: "House, road, village, area", infoL: "For how long?", infoPh: "e.g. 1 month", noteL: "Medicine names (as in the prescription)", notePh: "e.g. Napa 500 – 10 tablets",
      forT: "Who it helps", forList: [{ t: "Elderly patients", d: "Monthly medicine without going out" }, { t: "Villages", d: "Where the pharmacy is far" }, { t: "Long-term patients", d: "Diabetes, pressure, heart" }, { t: "Families abroad", d: "Sending medicine to parents at home" }],
      infoT: "Good to know", info: [
        { t: "Prescription", list: ["Prescription medicines are given only with a valid prescription", "Add a photo of the prescription when you order", "Antibiotics are never given without a prescription"] },
        { t: "Price and payment", list: ["We tell you the price before buying", "No payment is taken on this site", "Check the medicine and expiry date, then pay"] },
        { t: "Safety", list: ["Don’t change the dose without a doctor", "Check the medicine name matches the prescription", "In an emergency call 999 — don’t wait for delivery"] },
      ],
      faqT: "Questions", faq: [
        { q: "Can I get medicine without a prescription?", a: "Only common medicines that can be sold without one. Prescription medicines and antibiotics need a valid prescription." },
        { q: "Where does the medicine come from?", a: "From a registered (DGDA licensed) pharmacy. We tell you the pharmacy name." },
        { q: "How long does delivery take?", a: "It depends on your area. When we call, we tell you when it will reach you." },
      ],
      joinT: "Pharmacy owner? Work with Dukhee", joinS: "Join Dukhee and deliver medicine to patients near you.", join: "Join as a provider",
      okT: "Request received", ok: "Our team will call you to check the prescription and tell the price. Keep your phone close.",
    },
    bn: {
      metaTitle: "ওষুধ", metaDesc: "নিবন্ধিত ফার্মেসির ওষুধ বাসায় পৌঁছে দেওয়া — প্রেসক্রিপশনের ওষুধ শুধু প্রেসক্রিপশন দেখে।",
      eyebrow: "দূঃখি ওষুধ", title: "ঘরে বসেই ওষুধ", sub: "ওষুধ খুঁজুন, কার্টে যোগ করুন, তারপর নাম, নম্বর আর ঠিকানা দিয়ে অর্ডার করুন। টিম ফোনে নিশ্চিত করে নিবন্ধিত ফার্মেসি থেকে বাসায় পৌঁছে দেবে।",
      ask: "ওষুধ দেখুন", second: "তালিকা লিখে পাঠান",
      facts: ["নিবন্ধিত ফার্মেসি থেকে", "প্রেসক্রিপশনের ওষুধ শুধু প্রেসক্রিপশন দেখে", "আগে দাম জানাই, হাতে পেয়ে টাকা"],
      listT: "কী কী আনি", listS: "যেকোনোটায় চাপলে ফর্মে বাছাই হয়ে যাবে",
      choices: {
        prescription: { t: "প্রেসক্রিপশনের ওষুধ", d: "ডাক্তার যা লিখে দিয়েছেন" },
        regular: { t: "নিয়মিত ওষুধ", d: "প্রতি মাসের ডায়াবেটিস, প্রেসার বা হার্টের ওষুধ" },
        common: { t: "সাধারণ ওষুধ", d: "প্যারাসিটামল, স্যালাইন, গ্যাসের ওষুধ" },
        baby: { t: "মা ও শিশু", d: "শিশুর ওষুধ, ওআরএস, আয়রন আর ভিটামিন" },
        device: { t: "স্বাস্থ্য যন্ত্র", d: "সুগার মাপার যন্ত্র, প্রেসার মেশিন, স্ট্রিপ" },
        other: { t: "অন্য", d: "কী লাগবে লিখুন" },
      },
      steps: [{ t: "কার্টে যোগ করুন", d: "ওষুধ খুঁজে পরিমাণ বাছুন" }, { t: "অর্ডার করুন", d: "নাম, নম্বর, ঠিকানা — দরকার হলে প্রেসক্রিপশন" }, { t: "বাসায় পৌঁছায়", d: "ফোনে নিশ্চিত করি; ওষুধ দেখে তারপর টাকা দিন" }],
      formT: "তালিকায় ওষুধ পাননি? নাম লিখে পাঠান", formS: "চারটা ছোট ধাপ, আমাদের টিম ব্যবস্থা করবে।",
      q: ["কেমন ওষুধ?", "কবে লাগবে?", "ওষুধ আর ঠিকানা", "আপনার সাথে কীভাবে যোগাযোগ করব?"], stepNames: common.bn.stepNames,
      timingL: "কবে লাগবে?", timings: common.bn.timingsDay,
      placeL: "কোথায় পৌঁছাব", placePh: "বাসা, রাস্তা, গ্রাম, এলাকা", infoL: "কত দিনের জন্য?", infoPh: "যেমন: ১ মাস", noteL: "ওষুধের নাম (প্রেসক্রিপশনে যেমন লেখা)", notePh: "যেমন: নাপা ৫০০ – ১০টা",
      forT: "কাদের কাজে লাগবে", forList: [{ t: "বয়স্ক রোগী", d: "বাইরে না গিয়েই মাসের ওষুধ" }, { t: "গ্রামের মানুষ", d: "যেখানে ফার্মেসি দূরে" }, { t: "দীর্ঘদিনের রোগী", d: "ডায়াবেটিস, প্রেসার, হার্ট" }, { t: "প্রবাসী পরিবার", d: "দেশে বাবা-মায়ের কাছে ওষুধ পাঠানো" }],
      infoT: "জেনে রাখুন", info: [
        { t: "প্রেসক্রিপশন", list: ["প্রেসক্রিপশনের ওষুধ শুধু সঠিক প্রেসক্রিপশন দেখে দেওয়া হয়", "অর্ডারের সময় প্রেসক্রিপশনের ছবি দিন", "প্রেসক্রিপশন ছাড়া অ্যান্টিবায়োটিক কখনো নয়"] },
        { t: "দাম ও টাকা", list: ["কেনার আগেই দাম জানাই", "এই সাইটে কোনো টাকা নেওয়া হয় না", "ওষুধ আর মেয়াদ দেখে তারপর টাকা দিন"] },
        { t: "সাবধান", list: ["ডাক্তার ছাড়া ওষুধের মাত্রা বদলাবেন না", "ওষুধের নাম প্রেসক্রিপশনের সাথে মিলিয়ে নিন", "জরুরি হলে ৯৯৯-এ ফোন করুন — ওষুধের অপেক্ষা নয়"] },
      ],
      faqT: "প্রশ্ন ও উত্তর", faq: [
        { q: "প্রেসক্রিপশন ছাড়া ওষুধ পাব?", a: "শুধু সাধারণ ওষুধ, যা প্রেসক্রিপশন ছাড়া বিক্রি করা যায়। প্রেসক্রিপশনের ওষুধ আর অ্যান্টিবায়োটিকের জন্য সঠিক প্রেসক্রিপশন লাগবে।" },
        { q: "ওষুধ কোথা থেকে আসে?", a: "নিবন্ধিত (ঔষধ প্রশাসনের লাইসেন্স আছে এমন) ফার্মেসি থেকে। ফার্মেসির নাম জানিয়ে দেব।" },
        { q: "পৌঁছাতে কত সময় লাগে?", a: "আপনার এলাকার উপর নির্ভর করে। ফোন করার সময় জানিয়ে দেব কবে পৌঁছাবে।" },
      ],
      joinT: "ফার্মেসির মালিক? দূঃখির সাথে কাজ করুন", joinS: "দূঃখিতে যোগ দিয়ে আপনার এলাকার রোগীদের কাছে ওষুধ পৌঁছে দিন।", join: "সেবাদাতা হিসেবে যোগ দিন",
      okT: "অনুরোধ পেয়েছি", ok: "আমাদের টিম ফোন করে প্রেসক্রিপশন দেখবে আর দাম জানাবে। ফোনটা কাছে রাখুন।",
    },
  },
};
