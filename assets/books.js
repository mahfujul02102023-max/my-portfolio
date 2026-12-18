/* Reading shelf. Titles only (no book text). Covers are drawn by the page, not copied. */
window.BOOKS = [
 // Rabindranath Tagore
 ...[["গীতাঞ্জলি","Gitanjali"],["গোরা","Gora"],["ঘরে বাইরে","Ghare Baire"],["চোখের বালি","Chokher Bali"],["শেষের কবিতা","Shesher Kobita"],["নৌকাডুবি","Noukadubi"],["চতুরঙ্গ","Chaturanga"],["যোগাযোগ","Jogajog"],["গল্পগুচ্ছ","Galpaguchchha"],["ডাকঘর","Dakghar"],["রক্তকরবী","Raktakarabi"],["সোনার তরী","Sonar Tori"],["জীবনস্মৃতি","Jibansmriti"]].map(b=>({bn:b[0],t:b[1],a:"Rabindranath Tagore",abn:"রবীন্দ্রনাথ ঠাকুর",k:"tagore",lang:"bn"})),
 // Humayun Ahmed
 ...[["নন্দিত নরকে","Nondito Noroke"],["শঙ্খনীল কারাগার","Shankhanil Karagar"],["জোছনা ও জননীর গল্প","Jochona O Jononir Golpo"],["মধ্যাহ্ন","Moddhanho"],["বাদশাহ নামদার","Badshah Namdar"],["দেয়াল","Deyal"],["ময়ূরাক্ষী","Mayurakkhi"],["দরজার ওপাশে","Dorjar Opashe"],["হিমুর হাতে কয়েকটি নীলপদ্ম","Himur Hate Koyekti Nilpoddo"],["দেবী","Debi"],["নিশীথিনী","Nishithini"],["কোথাও কেউ নেই","Kothao Keu Nei"],["এইসব দিনরাত্রি","Eisob Dinratri"],["আগুনের পরশমণি","Aguner Poroshmoni"],["শ্যামল ছায়া","Shyamol Chhaya"],["অপেক্ষা","Opekkha"],["কবি","Kobi"],["গৌরীপুর জংশন","Gouripur Junction"],["মেঘ বলেছে যাব যাব","Megh Boleche Jabo Jabo"],["লীলাবতী","Lilaboti"]].map(b=>({bn:b[0],t:b[1],a:"Humayun Ahmed",abn:"হুমায়ূন আহমেদ",k:"humayun",lang:"bn"})),
 // Sarat Chandra
 ...[["দেবদাস","Devdas"],["শ্রীকান্ত","Srikanta"],["পরিণীতা","Parineeta"],["গৃহদাহ","Grihadaha"],["চরিত্রহীন","Charitraheen"],["পথের দাবী","Pather Dabi"],["দেনা-পাওনা","Dena-Paona"],["বড়দিদি","Bardidi"],["পল্লীসমাজ","Pallisamaj"],["দত্তা","Datta"],["শেষ প্রশ্ন","Shesh Prashna"],["বিন্দুর ছেলে","Bindur Chhele"]].map(b=>({bn:b[0],t:b[1],a:"Sarat Chandra Chattopadhyay",abn:"শরৎচন্দ্র চট্টোপাধ্যায়",k:"sarat",lang:"bn"})),
 // Jibanananda Das
 ...[["রূপসী বাংলা","Rupasi Bangla"],["বনলতা সেন","Banalata Sen"],["ঝরা পালক","Jhara Palok"],["ধূসর পাণ্ডুলিপি","Dhusar Pandulipi"],["মহাপৃথিবী","Mahaprithibi"],["সাতটি তারার তিমির","Satti Tarar Timir"],["মাল্যবান","Malyaban"]].map(b=>({bn:b[0],t:b[1],a:"Jibanananda Das",abn:"জীবনানন্দ দাশ",k:"jibanananda",lang:"bn"})),
 // Ahmed Sofa
 ...[["গাভী বিত্তান্ত","Gabhi Bittanto"],["অর্ধেক নারী অর্ধেক ঈশ্বরী","Ordhek Nari Ordhek Ishwari"],["পুষ্প বৃক্ষ এবং বিহঙ্গ পুরাণ","Pushpo Brikkho Ebong Bihongo Puran"],["ওঙ্কার","Onkar"],["যদ্যপি আমার গুরু","Jodyapi Amar Guru"],["বাঙালি মুসলমানের মন","Bangali Musalmaner Mon"],["সূর্য তুমি সাথী","Surjo Tumi Sathi"],["একজন আলী কেনানের উত্থান পতন","Ekjon Ali Kenaner Utthan Poton"]].map(b=>({bn:b[0],t:b[1],a:"Ahmed Sofa",abn:"আহমদ ছফা",k:"sofa",lang:"bn"})),
 // Sunil Gangopadhyay
 ...[["সেই সময়","Sei Somoy"],["প্রথম আলো","Prothom Alo"],["পূর্ব-পশ্চিম","Purbo-Paschim"],["অরণ্যের দিনরাত্রি","Aranyer Dinratri"],["প্রতিদ্বন্দ্বী","Pratidwandi"],["একা এবং কয়েকজন","Eka Ebong Koyekjon"],["মনের মানুষ","Moner Manush"],["ভয়ংকর সুন্দর","Bhayankar Sundar"]].map(b=>({bn:b[0],t:b[1],a:"Sunil Gangopadhyay",abn:"সুনীল গঙ্গোপাধ্যায়",k:"sunil",lang:"bn"})),
 // Kazi Nazrul Islam
 ...[["অগ্নিবীণা","Agnibina"],["সঞ্চিতা","Sanchita"]].map(b=>({bn:b[0],t:b[1],a:"Kazi Nazrul Islam",abn:"কাজী নজরুল ইসলাম",k:"nazrul",lang:"bn"})),
 // Other Bangla classics
 ...[
  ["কপালকুণ্ডলা","Kapalkundala","Bankim Chandra Chattopadhyay","বঙ্কিমচন্দ্র চট্টোপাধ্যায়"],
  ["পথের পাঁচালী","Pather Panchali","Bibhutibhushan Bandyopadhyay","বিভূতিভূষণ বন্দ্যোপাধ্যায়"],
  ["পদ্মানদীর মাঝি","Padma Nadir Majhi","Manik Bandopadhyay","মানিক বন্দ্যোপাধ্যায়"],
  ["কবি","Kobi","Tarashankar Bandyopadhyay","তারাশঙ্কর বন্দ্যোপাধ্যায়"],
  ["লালসালু","Lalsalu","Syed Waliullah","সৈয়দ ওয়ালীউল্লাহ"],
  ["চিলেকোঠার সেপাই","Chilekothar Sepai","Akhteruzzaman Elias","আখতারুজ্জামান ইলিয়াস"],
  ["হাজার বছর ধরে","Hajar Bochor Dhore","Zahir Raihan","জহির রায়হান"],
  ["কালবেলা","Kalbela","Samaresh Majumdar","সমরেশ মজুমদার"]
 ].map(b=>({bn:b[0],t:b[1],a:b[2],abn:b[3],k:"other",lang:"bn"})),
 // Sherlock Holmes by Arthur Conan Doyle: the four novels and five story collections
 ...["A Study in Scarlet","The Sign of the Four","The Adventures of Sherlock Holmes","The Memoirs of Sherlock Holmes","The Hound of the Baskervilles","The Return of Sherlock Holmes","The Valley of Fear","His Last Bow","The Case-Book of Sherlock Holmes"].map(t=>({t,a:"Arthur Conan Doyle",k:"english",lang:"en"}))
];

/* Humayun Ahmed series. Lists checked against Wikipedia (Misir Ali) and Goodreads (Himu), Dec 2026.
   Books already on the shelf get a series tag; the rest are added. */
(function(){
  const H = [["ময়ূরাক্ষী", "Mayurakkhi"], ["দরজার ওপাশে", "Dorjar Opashe"], ["হিমু", "Himu"], ["পারাপার", "Parapar"], ["এবং হিমু...", "Ebong Himu"], ["হিমুর হাতে কয়েকটি নীলপদ্ম", "Himur Hate Koyekti Nilpoddo"], ["হিমুর দ্বিতীয় প্রহর", "Himur Ditiyo Prohor"], ["হিমুর রূপালী রাত্রি", "Himur Rupali Ratri"], ["একজন হিমু কয়েকটি ঝিঁ ঝিঁ পোকা", "Ekjon Himu Koyekti Jhi Jhi Poka"], ["তোমাদের এই নগরে", "Tomader Ei Nogore"], ["চলে যায় বসন্তের দিন", "Chole Jay Bosonter Din"], ["সে আসে ধীরে", "Se Ashe Dhire"], ["আঙুল কাটা জগলু", "Angul Kata Joglu"], ["হলুদ হিমু কালো র\u200d্যাব", "Holud Himu Kalo RAB"], ["আজ হিমুর বিয়ে", "Aj Himur Biye"], ["হিমু রিমান্ডে", "Himu Remande"], ["হিমুর মধ্যদুপুর", "Himur Moddhodupur"], ["হিমুর নীল জোছনা", "Himur Nil Jochona"], ["হিমুর আছে জল", "Himur Ache Jol"], ["হিমু এবং একটি রাশিয়ান পরী", "Himu Ebong Ekti Russian Pori"], ["হিমু এবং হার্ভার্ড Ph.D. বল্টু ভাই", "Himu Ebong Harvard PhD Boltu Bhai"], ["হিমুর একান্ত সাক্ষাৎকার ও অন্যান্য", "Himur Ekanto Sakkhatkar O Onnanno"], ["হিমুর বাবার কথামালা", "Himur Babar Kothamala"]], M = [["দেবী", "Debi"], ["নিশীথিনী", "Nishithini"], ["অন্যভুবন", "Onnobhubon"], ["নিষাদ", "Nishad"], ["বৃহন্নলা", "Brihonnola"], ["ভয়", "Bhoy"], ["বিপদ", "Bipod"], ["অনীশ", "Onish"], ["আমি এবং আমরা", "Ami Ebong Amra"], ["মিসির আলির অমীমাংসিত রহস্য", "Misir Alir Omimangshito Rohossho"], ["আমিই মিসির আলি", "Amii Misir Ali"], ["বাঘবন্দি মিসির আলি", "Baghbondi Misir Ali"], ["হরতন ইশকাপন", "Horoton Ishkapon"], ["মিসির আলির চশমা", "Misir Alir Choshma"], ["কহেন কবি কালিদাস", "Kohen Kobi Kalidas"], ["তন্দ্রাবিলাস", "Tondrabilash"], ["মিসির আলি! আপনি কোথায়?", "Misir Ali! Apni Kothay?"], ["মিসির আলি UNSOLVED", "Misir Ali Unsolved"], ["পুফি", "Pufi"], ["যখন নামিবে আঁধার", "Jokhon Namibe Adhar"]];
  const tag = (list, s) => list.forEach(([bn,t])=>{
    const old = window.BOOKS.find(b=>b.k==="humayun" && b.bn===bn);
    if(old){ old.s = s; return; }
    window.BOOKS.push({bn, t, a:"Humayun Ahmed", abn:"হুমায়ূন আহমেদ", k:"humayun", lang:"bn", s});
  });
  tag(H, "himu"); tag(M, "misir");
})();

/* Real first-edition covers (public domain, Wikimedia Commons), checked by eye against each title, Dec 2026.
   Books without a matching real cover keep the drawn title card. */
(function(){
  const W = "https://thumb.wikimedia.org/wikipedia/commons/thumb/";
  const C = {
    "A Study in Scarlet": W+"f/fe/A_Study_in_Scarlet_from_Beeton%27s_Christmas_Annual_1887.jpg/330px-A_Study_in_Scarlet_from_Beeton%27s_Christmas_Annual_1887.jpg",
    "The Sign of the Four": W+"a/af/%22The_Sign_of_the_Four%22_in_Lippincott%E2%80%99s_Monthly_Magazine_%281890%29.jpg/330px-%22The_Sign_of_the_Four%22_in_Lippincott%E2%80%99s_Monthly_Magazine_%281890%29.jpg",
    "The Adventures of Sherlock Holmes": W+"b/b9/Adventures_of_sherlock_holmes.jpg/330px-Adventures_of_sherlock_holmes.jpg",
    "The Memoirs of Sherlock Holmes": "https://upload.wikimedia.org/wikipedia/commons/b/be/Memoirs_of_sherlock_holmes.jpg",
    "The Hound of the Baskervilles": W+"3/3b/Cover_%28Hound_of_Baskervilles%2C_1902%29.jpg/330px-Cover_%28Hound_of_Baskervilles%2C_1902%29.jpg",
    "His Last Bow": W+"3/3c/His_Last_Bow_1917_cover.jpg/330px-His_Last_Bow_1917_cover.jpg"
  };
  window.BOOKS.forEach(b=>{ if(b.k==="english" && C[b.t]) b.img = C[b.t]; });
})();
