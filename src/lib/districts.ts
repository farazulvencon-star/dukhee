// All 64 districts of Bangladesh, by division
export const divisions: Record<string, string[]> = {
  Dhaka: ["Dhaka", "Gazipur", "Narayanganj", "Narsingdi", "Manikganj", "Munshiganj", "Tangail", "Kishoreganj", "Faridpur", "Gopalganj", "Madaripur", "Rajbari", "Shariatpur"],
  Chattogram: ["Chattogram", "Cox's Bazar", "Cumilla", "Brahmanbaria", "Chandpur", "Feni", "Lakshmipur", "Noakhali", "Khagrachhari", "Rangamati", "Bandarban"],
  Rajshahi: ["Rajshahi", "Bogura", "Joypurhat", "Naogaon", "Natore", "Chapainawabganj", "Pabna", "Sirajganj"],
  Khulna: ["Khulna", "Bagerhat", "Satkhira", "Jashore", "Jhenaidah", "Magura", "Narail", "Kushtia", "Chuadanga", "Meherpur"],
  Barishal: ["Barishal", "Bhola", "Patuakhali", "Pirojpur", "Jhalokati", "Barguna"],
  Sylhet: ["Sylhet", "Moulvibazar", "Habiganj", "Sunamganj"],
  Rangpur: ["Rangpur", "Dinajpur", "Thakurgaon", "Panchagarh", "Nilphamari", "Lalmonirhat", "Kurigram", "Gaibandha"],
  Mymensingh: ["Mymensingh", "Jamalpur", "Sherpur", "Netrokona"],
};

export const districts = Object.values(divisions).flat();

// জেলার বাংলা নাম (ডাটাবেসে ইংরেজি নামই থাকে, দেখানোর সময় বাংলা)
export const districtBn: Record<string, string> = {
  Dhaka: "ঢাকা", Gazipur: "গাজীপুর", Narayanganj: "নারায়ণগঞ্জ", Narsingdi: "নরসিংদী", Manikganj: "মানিকগঞ্জ", Munshiganj: "মুন্সীগঞ্জ", Tangail: "টাঙ্গাইল", Kishoreganj: "কিশোরগঞ্জ", Faridpur: "ফরিদপুর", Gopalganj: "গোপালগঞ্জ", Madaripur: "মাদারীপুর", Rajbari: "রাজবাড়ী", Shariatpur: "শরীয়তপুর",
  Chattogram: "চট্টগ্রাম", "Cox's Bazar": "কক্সবাজার", Cumilla: "কুমিল্লা", Brahmanbaria: "ব্রাহ্মণবাড়িয়া", Chandpur: "চাঁদপুর", Feni: "ফেনী", Lakshmipur: "লক্ষ্মীপুর", Noakhali: "নোয়াখালী", Khagrachhari: "খাগড়াছড়ি", Rangamati: "রাঙ্গামাটি", Bandarban: "বান্দরবান",
  Rajshahi: "রাজশাহী", Bogura: "বগুড়া", Joypurhat: "জয়পুরহাট", Naogaon: "নওগাঁ", Natore: "নাটোর", Chapainawabganj: "চাঁপাইনবাবগঞ্জ", Pabna: "পাবনা", Sirajganj: "সিরাজগঞ্জ",
  Khulna: "খুলনা", Bagerhat: "বাগেরহাট", Satkhira: "সাতক্ষীরা", Jashore: "যশোর", Jhenaidah: "ঝিনাইদহ", Magura: "মাগুরা", Narail: "নড়াইল", Kushtia: "কুষ্টিয়া", Chuadanga: "চুয়াডাঙ্গা", Meherpur: "মেহেরপুর",
  Barishal: "বরিশাল", Bhola: "ভোলা", Patuakhali: "পটুয়াখালী", Pirojpur: "পিরোজপুর", Jhalokati: "ঝালকাঠি", Barguna: "বরগুনা",
  Sylhet: "সিলেট", Moulvibazar: "মৌলভীবাজার", Habiganj: "হবিগঞ্জ", Sunamganj: "সুনামগঞ্জ",
  Rangpur: "রংপুর", Dinajpur: "দিনাজপুর", Thakurgaon: "ঠাকুরগাঁও", Panchagarh: "পঞ্চগড়", Nilphamari: "নীলফামারী", Lalmonirhat: "লালমনিরহাট", Kurigram: "কুড়িগ্রাম", Gaibandha: "গাইবান্ধা",
  Mymensingh: "ময়মনসিংহ", Jamalpur: "জামালপুর", Sherpur: "শেরপুর", Netrokona: "নেত্রকোনা",
};
export const divisionBn: Record<string, string> = { Dhaka: "ঢাকা", Chattogram: "চট্টগ্রাম", Rajshahi: "রাজশাহী", Khulna: "খুলনা", Barishal: "বরিশাল", Sylhet: "সিলেট", Rangpur: "রংপুর", Mymensingh: "ময়মনসিংহ" };
export const districtLabel = (d: string, lang: "en" | "bn") => (lang === "bn" ? districtBn[d] ?? d : d);
export const isDistrict = (d: unknown): d is string => typeof d === "string" && districts.includes(d);
export const LOCATION_COOKIE = "district";
