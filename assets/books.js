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
 ...[["অগ্নিবীণা","Agnibina"],["বাঁধনহারা","Badhonhara"],["মৃত্যুক্ষুধা","Mrityukshudha"],["কুহেলিকা","Kuhelika"],["বিষের বাঁশী","Bisher Banshi"],["সঞ্চিতা","Sanchita"]].map(b=>({bn:b[0],t:b[1],a:"Kazi Nazrul Islam",abn:"কাজী নজরুল ইসলাম",k:"nazrul",lang:"bn"})),
 // Other Bangla classics
 ...[
  ["কপালকুণ্ডলা","Kapalkundala","Bankim Chandra Chattopadhyay","বঙ্কিমচন্দ্র চট্টোপাধ্যায়"],["আনন্দমঠ","Anandamath","Bankim Chandra Chattopadhyay","বঙ্কিমচন্দ্র চট্টোপাধ্যায়"],["দুর্গেশনন্দিনী","Durgeshnandini","Bankim Chandra Chattopadhyay","বঙ্কিমচন্দ্র চট্টোপাধ্যায়"],["বিষবৃক্ষ","Bishabriksha","Bankim Chandra Chattopadhyay","বঙ্কিমচন্দ্র চট্টোপাধ্যায়"],
  ["পথের পাঁচালী","Pather Panchali","Bibhutibhushan Bandyopadhyay","বিভূতিভূষণ বন্দ্যোপাধ্যায়"],["অপরাজিত","Aparajito","Bibhutibhushan Bandyopadhyay","বিভূতিভূষণ বন্দ্যোপাধ্যায়"],["আরণ্যক","Aranyak","Bibhutibhushan Bandyopadhyay","বিভূতিভূষণ বন্দ্যোপাধ্যায়"],["চাঁদের পাহাড়","Chander Pahar","Bibhutibhushan Bandyopadhyay","বিভূতিভূষণ বন্দ্যোপাধ্যায়"],["আদর্শ হিন্দু হোটেল","Adarsha Hindu Hotel","Bibhutibhushan Bandyopadhyay","বিভূতিভূষণ বন্দ্যোপাধ্যায়"],
  ["পদ্মানদীর মাঝি","Padma Nadir Majhi","Manik Bandopadhyay","মানিক বন্দ্যোপাধ্যায়"],["পুতুলনাচের ইতিকথা","Putul Nacher Itikatha","Manik Bandopadhyay","মানিক বন্দ্যোপাধ্যায়"],
  ["হাঁসুলী বাঁকের উপকথা","Hansuli Banker Upakatha","Tarashankar Bandyopadhyay","তারাশঙ্কর বন্দ্যোপাধ্যায়"],["গণদেবতা","Ganadevata","Tarashankar Bandyopadhyay","তারাশঙ্কর বন্দ্যোপাধ্যায়"],["কবি","Kobi","Tarashankar Bandyopadhyay","তারাশঙ্কর বন্দ্যোপাধ্যায়"],
  ["লালসালু","Lalsalu","Syed Waliullah","সৈয়দ ওয়ালীউল্লাহ"],["চাঁদের অমাবস্যা","Chander Amabasya","Syed Waliullah","সৈয়দ ওয়ালীউল্লাহ"],["কাঁদো নদী কাঁদো","Kando Nodi Kando","Syed Waliullah","সৈয়দ ওয়ালীউল্লাহ"],
  ["সংশপ্তক","Songshoptok","Shahidullah Kaiser","শহীদুল্লা কায়সার"],["সারেং বৌ","Sareng Bou","Shahidullah Kaiser","শহীদুল্লা কায়সার"],
  ["খোয়াবনামা","Khoabnama","Akhteruzzaman Elias","আখতারুজ্জামান ইলিয়াস"],["চিলেকোঠার সেপাই","Chilekothar Sepai","Akhteruzzaman Elias","আখতারুজ্জামান ইলিয়াস"],
  ["হাজার বছর ধরে","Hajar Bochor Dhore","Zahir Raihan","জহির রায়হান"],["আরেক ফাল্গুন","Arek Falgun","Zahir Raihan","জহির রায়হান"],
  ["বিষাদ সিন্ধু","Bishad Sindhu","Mir Mosharraf Hossain","মীর মশাররফ হোসেন"],
  ["উত্তরাধিকার","Uttoradhikar","Samaresh Majumdar","সমরেশ মজুমদার"],["কালবেলা","Kalbela","Samaresh Majumdar","সমরেশ মজুমদার"],["কালপুরুষ","Kalpurush","Samaresh Majumdar","সমরেশ মজুমদার"],
  ["দূরবীন","Durbin","Shirshendu Mukhopadhyay","শীর্ষেন্দু মুখোপাধ্যায়"],["পার্থিব","Parthib","Shirshendu Mukhopadhyay","শীর্ষেন্দু মুখোপাধ্যায়"],
  ["সোনার কেল্লা","Sonar Kella","Satyajit Ray","সত্যজিৎ রায়"],
  ["আমি তপু","Ami Topu","Muhammed Zafar Iqbal","মুহম্মদ জাফর ইকবাল"],["দীপু নাম্বার টু","Dipu Number Two","Muhammed Zafar Iqbal","মুহম্মদ জাফর ইকবাল"],
  ["অবরোধবাসিনী","Abarodhbasini","Begum Rokeya","বেগম রোকেয়া"],
  ["হাঙর নদী গ্রেনেড","Hangor Nodi Grenade","Selina Hossain","সেলিনা হোসেন"],
  ["বন্দী শিবির থেকে","Bondi Shibir Theke","Shamsur Rahman","শামসুর রাহমান"],
  ["খেলারাম খেলে যা","Khelaram Khele Ja","Syed Shamsul Haq","সৈয়দ শামসুল হক"],
  ["নূরজাহান","Nurjahan","Imdadul Haq Milan","ইমদাদুল হক মিলন"],
  ["মা","Maa","Anisul Hoque","আনিসুল হক"]
 ].map(b=>({bn:b[0],t:b[1],a:b[2],abn:b[3],k:"other",lang:"bn"})),
 // English literature
 ...[
  ["Hamlet","William Shakespeare"],["Macbeth","William Shakespeare"],["King Lear","William Shakespeare"],["Othello","William Shakespeare"],["Romeo and Juliet","William Shakespeare"],["The Tempest","William Shakespeare"],
  ["The Canterbury Tales","Geoffrey Chaucer"],["Paradise Lost","John Milton"],["Robinson Crusoe","Daniel Defoe"],["Gulliver's Travels","Jonathan Swift"],
  ["Pride and Prejudice","Jane Austen"],["Emma","Jane Austen"],["Sense and Sensibility","Jane Austen"],["Frankenstein","Mary Shelley"],
  ["Jane Eyre","Charlotte Brontë"],["Wuthering Heights","Emily Brontë"],
  ["Great Expectations","Charles Dickens"],["A Tale of Two Cities","Charles Dickens"],["Oliver Twist","Charles Dickens"],["David Copperfield","Charles Dickens"],
  ["Middlemarch","George Eliot"],["Tess of the d'Urbervilles","Thomas Hardy"],["Far from the Madding Crowd","Thomas Hardy"],
  ["The Picture of Dorian Gray","Oscar Wilde"],["Heart of Darkness","Joseph Conrad"],["The Jungle Book","Rudyard Kipling"],["A Passage to India","E. M. Forster"],
  ["Dubliners","James Joyce"],["Ulysses","James Joyce"],["Mrs Dalloway","Virginia Woolf"],["To the Lighthouse","Virginia Woolf"],
  ["Brave New World","Aldous Huxley"],["Animal Farm","George Orwell"],["Nineteen Eighty-Four","George Orwell"],["Lord of the Flies","William Golding"],["The Hobbit","J. R. R. Tolkien"],
  ["The Scarlet Letter","Nathaniel Hawthorne"],["Moby-Dick","Herman Melville"],["Adventures of Huckleberry Finn","Mark Twain"],["The Great Gatsby","F. Scott Fitzgerald"],
  ["The Old Man and the Sea","Ernest Hemingway"],["The Grapes of Wrath","John Steinbeck"],["Of Mice and Men","John Steinbeck"],["The Catcher in the Rye","J. D. Salinger"],
  ["To Kill a Mockingbird","Harper Lee"],["Things Fall Apart","Chinua Achebe"]
 ].map(b=>({t:b[0],a:b[1],k:"english",lang:"en"}))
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
