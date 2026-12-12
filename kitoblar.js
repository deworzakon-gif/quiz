/* JAVOBCHI — barcha kitoblar (fanlar) shu bitta faylda.
   Yangi kitob qoʻshish: pastdagi BOOKS.push({...}); bloklaridan birini nusxalab, oxiriga qoʻying va ichini oʻzgartiring.
   Savol shakli: [savol, [4 ta variant], toʻgʻri variant raqami (0 dan boshlanadi)] */
const BOOKS=[];

BOOKS.push({id:"algebra",name:"Algebra",color:"#7DB1F4",ch:[
{t:"1-bob. Kvadrat ildizlar",q:[
["√144 nimaga teng?",["10","12","14","16"],1],
["(√7)² nimaga teng?",["7","49","14","√7"],0]]},
{t:"2-bob. Kvadrat tenglamalar",q:[
["x² − 5x + 6 = 0 tenglamaning ildizlari qaysi?",["2 va 3","1 va 6","−2 va −3","5 va 1"],0],
["Diskriminant formulasi qaysi?",["b² − 4ac","b² + 4ac","b² − ac","4ac − b²"],0]]},
{t:"3-bob. Tengsizliklar",q:[
["2x > 6 tengsizlikning yechimi qaysi?",["x > 3","x < 3","x > 12","x < 12"],0],
["−3x < 9 tengsizlikning yechimi qaysi?",["x < −3","x > −3","x > 3","x < 3"],1]]},
{t:"Qoʻshimcha savollar",q:[
["√81 nimaga teng?",["7","8","9","10"],2],
["x² = 49 tenglamaning ildizlari qaysi?",["7","−7","±7","49"],2],
["a² − b² ifoda qaysi koʻpaytmaga teng?",["(a − b)(a + b)","(a + b)²","(a − b)²","a² + b²"],0],
["5x − 3 = 12 tenglamani yeching.",["x = 2","x = 3","x = 4","x = 15"],1]]}]});

BOOKS.push({id:"geometriya",name:"Geometriya",color:"#9B8CF7",ch:[
{t:"1-bob. Toʻrtburchaklar",q:[
["Rombning diagonallari oʻzaro qanday kesishadi?",["Perpendikulyar","Parallel","Kesishmaydi","Faqat teng boʻladi"],0],
["Parallelogrammning qarama-qarshi burchaklari qanday?",["Teng","Yigʻindisi 90°","Har doim 90°","Har doim 60°"],0]]},
{t:"2-bob. Yuzlar",q:[
["Tomonlari 6 va 4 boʻlgan toʻgʻri toʻrtburchakning yuzi?",["20","24","10","48"],1],
["Asosi 10, balandligi 6 boʻlgan uchburchakning yuzi?",["60","30","16","15"],1]]},
{t:"3-bob. Pifagor teoremasi",q:[
["Katetlari 3 va 4 boʻlgan uchburchakning gipotenuzasi?",["5","6","7","25"],0],
["Gipotenuza 13, bir katet 5 boʻlsa, ikkinchi katet?",["8","10","12","14"],2]]},
{t:"Qoʻshimcha savollar",q:[
["Uchburchak ichki burchaklarining yigʻindisi necha gradus?",["90°","180°","270°","360°"],1],
["Tomoni 5 boʻlgan kvadratning perimetri?",["10","20","25","15"],1],
["Aylana uzunligi formulasi qaysi?",["πr²","2πr","πr","2r"],1],
["Toʻgʻri burchak necha gradusga teng?",["45°","60°","90°","180°"],2]]}]});

BOOKS.push({id:"fizika",name:"Fizika",color:"#F2A99B",ch:[
{t:"1-bob. Issiqlik hodisalari",q:[
["Issiqlik miqdori qaysi birlikda oʻlchanadi?",["Joul","Nyuton","Vatt","Paskal"],0],
["Suv normal bosimda necha °C da qaynaydi?",["50","90","100","120"],2]]},
{t:"2-bob. Elektr toki",q:[
["Om qonuni formulasi qaysi?",["I = U / R","I = U · R","I = R / U","I = U + R"],0],
["Tok kuchi qaysi birlikda oʻlchanadi?",["Volt","Amper","Om","Joul"],1]]},
{t:"3-bob. Yorugʻlik",q:[
["Yorugʻlikning vakuumdagi tezligi taxminan qancha?",["300 000 km/s","30 000 km/s","3 000 km/s","340 m/s"],0],
["Yorugʻlik qaytish qonuniga koʻra tushish burchagi qaytish burchagiga …",["teng","ikki baravar katta","ikki baravar kichik","bogʻliq emas"],0]]},
{t:"Qoʻshimcha savollar",q:[
["Kuch qaysi birlikda oʻlchanadi?",["Nyuton","Joul","Vatt","Amper"],0],
["Quvvat qaysi birlikda oʻlchanadi?",["Joul","Vatt","Paskal","Volt"],1],
["Tekis harakatda tezlik formulasi qaysi?",["v = s / t","v = s · t","v = t / s","v = s + t"],0],
["Elektr kuchlanishi qaysi birlikda oʻlchanadi?",["Amper","Om","Volt","Nyuton"],2]]}]});

BOOKS.push({id:"kimyo",name:"Kimyo",color:"#7FD6B8",ch:[
{t:"1-bob. Kimyoga kirish",q:[
["Suvning kimyoviy formulasi qaysi?",["H₂O","CO₂","NaCl","O₂"],0],
["Havoda eng koʻp boʻlgan gaz qaysi?",["Kislorod","Azot","Karbonat angidrid","Argon"],1]]},
{t:"2-bob. Atom tuzilishi",q:[
["Atom yadrosi qanday zarralardan tashkil topgan?",["Proton va neytron","Faqat elektron","Elektron va proton","Faqat neytron"],0],
["Elektronning zaryadi qanday?",["Musbat","Manfiy","Neytral","Oʻzgaruvchan"],1]]},
{t:"3-bob. Birikmalar",q:[
["Osh tuzining formulasi qaysi?",["NaCl","KCl","CaCO₃","H₂SO₄"],0],
["Kislotali muhitda lakmus qanday rangga kiradi?",["Qizil","Koʻk","Yashil","Rangsiz"],0]]},
{t:"Qoʻshimcha savollar",q:[
["Kislorodning kimyoviy belgisi qaysi?",["K","O","Ox","Ki"],1],
["Vodorodning kimyoviy belgisi qaysi?",["V","Ho","H","Hy"],2],
["Muzning erishi qanday hodisa?",["Fizikaviy","Kimyoviy","Biologik","Yonish"],0],
["Oltinning kimyoviy belgisi qaysi?",["Ag","Au","Go","Al"],1]]}]});

BOOKS.push({id:"biologiya",name:"Biologiya",color:"#F5D77E",ch:[
{t:"1-bob. Tayanch-harakat tizimi",q:[
["Odam skeletida nechta suyak bor (kattalarda)?",["206","150","300","106"],0],
["Odamning eng uzun suyagi qaysi?",["Son suyagi","Boldir suyagi","Yelka suyagi","Toʻsh suyagi"],0]]},
{t:"2-bob. Qon aylanish",q:[
["Odam yuragi nechta kameradan iborat?",["2","3","4","5"],2],
["Eritrotsitlarning (qizil qon tanachalari) asosiy vazifasi?",["Kislorod tashish","Kasallikka qarshi kurash","Qonni ivitish","Ovqat hazm qilish"],0]]},
{t:"3-bob. Nafas va hazm qilish",q:[
["Oʻpkada gaz almashinuvi qayerda sodir boʻladi?",["Alveolalarda","Traxeyada","Hiqildoqda","Bronxlar tashqarisida"],0],
["Ovqat hazm qilish qayerdan boshlanadi?",["Ogʻiz boʻshligʻi","Oshqozon","Ingichka ichak","Qizilongach"],0]]},
{t:"Qoʻshimcha savollar",q:[
["Odam miyasi qaysi suyak ichida joylashgan?",["Koʻkrak qafasi","Bosh suyagi","Umurtqa","Yelka"],1],
["Qonning suyuq qismi nima deb ataladi?",["Plazma","Limfa","Hujayra","Gemoglobin"],0],
["Odamda nechta asosiy qon guruhi bor?",["2","3","4","8"],2],
["Nafas olganda organizm qaysi gazni qabul qiladi?",["Kislorod","Azot","Vodorod","Geliy"],0]]}]});

BOOKS.push({id:"informatika",name:"Informatika",color:"#8EC5FF",ch:[
{t:"1-bob. Kompyuter qurilmalari",q:[
["Kompyuterning “miyasi” deb qaysi qurilma ataladi?",["Protsessor","Monitor","Sichqoncha","Printer"],0],
["Axborotni chiqarish qurilmasi qaysi?",["Klaviatura","Monitor","Sichqoncha","Skaner"],1]]},
{t:"2-bob. Axborot birliklari",q:[
["1 bayt necha bitga teng?",["4","8","10","16"],1],
["1 kilobayt (an’anaviy hisobda) necha baytga teng?",["100","1000","1024","2048"],2]]},
{t:"3-bob. Internet",q:[
["Quyidagilardan qaysi biri brauzer hisoblanadi?",["Chrome","Word","Excel","Paint"],0],
["E-mail nimani anglatadi?",["Elektron pochta","Elektron oʻyin","Elektron kitob","Elektron kalkulyator"],0]]},
{t:"Qoʻshimcha savollar",q:[
["“.txt” kengaytmali fayl qanday fayl?",["Rasm","Matn","Video","Dastur"],1],
["CPU qisqartmasi nimani bildiradi?",["Markaziy protsessor","Xotira kartasi","Monitor","Klaviatura"],0],
["Internetdagi sayt manzili qanday ataladi?",["URL","CPU","RAM","BIOS"],0],
["1 megabayt necha kilobaytga teng (an’anaviy)?",["100","512","1000","1024"],3]]}]});

BOOKS.push({id:"geografiya",name:"Geografiya",color:"#7FD6B8",ch:[
{t:"Asosiy mavzular",q:[
["Oʻzbekistonning poytaxti qaysi shahar?",["Samarqand","Toshkent","Buxoro","Namangan"],1],
["Eng katta okean qaysi?",["Atlantika","Hind","Tinch","Shimoliy Muz"],2],
["Dunyodagi eng baland choʻqqi qaysi?",["Everest (Jomolungma)","Elbrus","Monblan","Kilimanjaro"],0],
["Eng katta materik qaysi?",["Afrika","Yevroosiyo","Shimoliy Amerika","Avstraliya"],1],
["Oʻzbekiston nechta davlat bilan chegaradosh?",["3","4","5","6"],2],
["Yerning tabiiy yoʻldoshi qaysi?",["Mars","Oy","Venera","Quyosh"],1],
["Quyosh sistemasidagi eng katta sayyora qaysi?",["Yupiter","Saturn","Yer","Neptun"],0],
["Ekvator Yerni qaysi yarimsharlarga ajratadi?",["Sharqiy va Gʻarbiy","Shimoliy va Janubiy","Issiq va sovuq","Quruq va nam"],1],
["Oʻzbekistondagi eng katta choʻl qaysi?",["Qizilqum","Karakum","Gobi","Sahroi Kabir"],0],
["Atmosferaning eng pastki qatlami qaysi?",["Stratosfera","Troposfera","Mezosfera","Ionosfera"],1]]}]});

BOOKS.push({id:"onatili",name:"Ona tili",color:"#F2A99B",ch:[
{t:"Asosiy mavzular",q:[
["Oʻzbek tilida nechta unli tovush bor?",["5","6","8","10"],1],
["Ot soʻz turkumi nimani bildiradi?",["Predmetni","Belgini","Harakatni","Sonni"],0],
["Sifat soʻz turkumi nimani bildiradi?",["Predmet belgisini","Harakatni","Sonni","Oʻrinni"],0],
["Fel qaysi savollarga javob boʻladi?",["Kim? Nima?","Nima qildi? Nima qilyapti?","Qanday?","Nechta?"],1],
["“Kitob” soʻzining koʻplik shakli qaysi?",["Kitobcha","Kitoblar","Kitobga","Kitobli"],1],
["“Chiroyli” soʻzining sinonimi qaysi?",["Yomon","Goʻzal","Katta","Tez"],1],
["“Katta” soʻzining antonimi qaysi?",["Ulkan","Baland","Kichik","Keng"],2],
["Ega qaysi soʻroqqa javob boʻladi?",["Kim? Nima?","Qanday?","Qachon?","Qayerda?"],0],
["“Oʻqituvchi” soʻzi nechta boʻgʻindan iborat?",["3","4","5","6"],1],
["Soʻroq gap oxirida qaysi tinish belgisi qoʻyiladi?",["Nuqta","Undov belgisi","Soʻroq belgisi","Vergul"],2]]}]});

BOOKS.push({id:"adabiyot",name:"Adabiyot",color:"#9B8CF7",ch:[
{t:"Asosiy mavzular",q:[
["“Oʻtkan kunlar” romanining muallifi kim?",["Abdulla Qodiriy","Choʻlpon","Hamza","Gʻafur Gʻulom"],0],
["“Xamsa” asarining muallifi kim?",["Bobur","Alisher Navoiy","Fuzuliy","Mashrab"],1],
["“Boburnoma” asarining muallifi kim?",["Zahiriddin Muhammad Bobur","Alisher Navoiy","Amir Temur","Ulugʻbek"],0],
["“Kecha va kunduz” romanining muallifi kim?",["Oybek","Choʻlpon","Abdulla Qahhor","Said Ahmad"],1],
["“Dunyoning ishlari” asarining muallifi kim?",["Oʻtkir Hoshimov","Erkin Vohidov","Pirimqul Qodirov","Togʻay Murod"],0],
["Oʻzbekiston Madhiyasi soʻzlari muallifi kim?",["Erkin Vohidov","Abdulla Oripov","Muhammad Yusuf","Hamid Olimjon"],1],
["“Mehrobdan chayon” asarining muallifi kim?",["Abdulla Qodiriy","Abdulla Qahhor","Oybek","Choʻlpon"],0],
["Alisher Navoiy qaysi shaharda tugʻilgan?",["Hirot","Samarqand","Buxoro","Xiva"],0],
["“Alpomish” qanday asar?",["Roman","Doston","Hikoya","Ertak"],1],
["Sheʼrdagi misralar guruhi nima deb ataladi?",["Band","Abzas","Boʻgʻin","Soʻz"],0]]}]});

BOOKS.push({id:"ingliz",name:"Ingliz tili",color:"#F5D77E",ch:[
{t:"Asosiy mavzular",q:[
["She ___ a student.",["am","is","are","be"],1],
["“Child” soʻzining koʻplik shakli?",["childs","childes","children","childrens"],2],
["“Go” fe’lining oʻtgan zamon shakli?",["goed","went","gone","goes"],1],
["I ___ to school every day.",["go","goes","going","went"],0],
["“Hot” soʻzining antonimi?",["warm","cold","big","small"],1],
["There ___ two books on the table.",["is","are","am","be"],1],
["My brother ___ playing football now.",["is","are","am","be"],0],
["___ apple is on the table.",["A","An","The a","Some a"],1],
["How ___ are you? — I am 14.",["old","many","much","long"],0],
["“See” fe’lining oʻtgan zamon shakli?",["seed","seen","saw","sees"],2]]}]});

BOOKS.push({id:"rustili",name:"Rus tili",color:"#8EC5FF",ch:[
{t:"Asosiy mavzular",q:[
["«Привет» soʻzining oʻzbekcha tarjimasi?",["Xayr","Salom","Rahmat","Kechirasiz"],1],
["«Спасибо» soʻzining tarjimasi?",["Rahmat","Marhamat","Salom","Xayr"],0],
["«Книга» soʻzi nimani anglatadi?",["Daftar","Kitob","Qalam","Stol"],1],
["«Школа» soʻzi nimani anglatadi?",["Uy","Maktab","Bogʻ","Doʻkon"],1],
["«Дом» soʻzi nimani anglatadi?",["Uy","Mashina","Daryo","Non"],0],
["«Один, два, ...» — keyingi son qaysi?",["три","пять","шесть","девять"],0],
["«Вода» soʻzi nimani anglatadi?",["Suv","Non","Sut","Choy"],0],
["«Хлеб» soʻzi nimani anglatadi?",["Suv","Non","Goʻsht","Meva"],1],
["«До свидания» iborasining tarjimasi?",["Salom","Rahmat","Xayr","Iltimos"],2],
["«Красный» soʻzi qaysi rangni bildiradi?",["Qizil","Koʻk","Yashil","Sariq"],0]]}]});

BOOKS.push({id:"chizmachilik",name:"Chizmachilik",color:"#7DB1F4",ch:[
{t:"Asosiy mavzular",q:[
["Chizmada koʻrinmaydigan kontur qanday chiziq bilan chiziladi?",["Yaxlit yoʻgʻon","Shtrixli","Toʻlqinsimon","Ikki yoqlama"],1],
["Chizmada oʻq (markaz) chiziqlari qanday chiziladi?",["Shtrix-punktir","Yaxlit yoʻgʻon","Toʻlqinsimon","Nuqtali"],0],
["A4 formatining oʻlchami qancha?",["210 × 297 mm","297 × 420 mm","148 × 210 mm","420 × 594 mm"],0],
["Chizmada oʻlcham birligi (aks holda koʻrsatilmasa) nima?",["Santimetr","Millimetr","Metr","Dyuym"],1],
["Asosiy yozuv (shtamp) varaqning qayerida joylashadi?",["Yuqori chap","Yuqori oʻng","Pastki oʻng","Oʻrtada"],2],
["Buyumga oldidan qaraganda hosil boʻladigan koʻrinish?",["Old (bosh) koʻrinish","Yon koʻrinish","Ustki koʻrinish","Kesim"],0],
["Aylana chizish uchun qaysi asbob ishlatiladi?",["Chizgʻich","Sirkul","Transportir","Uchburchak"],1],
["1:2 masshtab nimani bildiradi?",["Haqiqiy oʻlcham","2 marta kichraytirilgan","2 marta kattalashtirilgan","Oʻzgarmas"],1],
["Koʻrinadigan kontur qaysi chiziq bilan chiziladi?",["Yaxlit yoʻgʻon","Shtrixli","Nuqtali","Ingichka toʻlqinsimon"],0],
["Qalamdagi “H” belgisi nimani bildiradi?",["Qattiq","Yumshoq","Qora","Rangli"],0]]}]});

BOOKS.push({id:"iqtisodiyot",name:"Iqtisodiyot",color:"#F5B97E",ch:[
{t:"Asosiy mavzular",q:[
["Oʻzbekistonning milliy valyutasi qaysi?",["Rubl","Soʻm","Dollar","Tenge"],1],
["Narx oshganda talab odatda qanday oʻzgaradi?",["Kamayadi","Ortadi","Oʻzgarmaydi","Ikki baravar ortadi"],0],
["Ishlab chiqarish omillariga qaysi biri kiradi?",["Mehnat","Hordiq","Sayohat","Oʻyin"],0],
["Bankning asosiy vazifalaridan biri nima?",["Kredit berish","Kitob chop etish","Yoʻl qurish","Dars oʻtish"],0],
["Inflyatsiya nima?",["Narxlarning umumiy oshishi","Narxlarning tushishi","Ish haqining kamayishi","Pul chiqarmaslik"],0],
["Ish haqi qaysi daromad turiga kiradi?",["Mehnatdan olingan daromad","Soliq","Qarz","Jarima"],0],
["Soliq nima?",["Davlatga majburiy toʻlov","Sovgʻa","Ixtiyoriy yordam","Qarz"],0],
["Davlat byudjeti nima?",["Davlat daromadlari va xarajatlari rejasi","Bank kartasi","Savdo markazi","Pul turi"],0],
["Tadbirkor kim?",["Daromad olish maqsadida ish yurituvchi shaxs","Faqat oʻquvchi","Faqat davlat xodimi","Nafaqaxoʻr"],0],
["Ehtiyoj nima?",["Biror narsaga boʻlgan zaruriyat","Narx","Soliq","Ish haqi"],0]]}]});

BOOKS.push({id:"huquq",name:"Huquq",color:"#C9A7F0",ch:[
{t:"Asosiy mavzular",q:[
["Oʻzbekiston Konstitutsiyasi qachon qabul qilingan?",["1991-yil 31-avgust","1992-yil 8-dekabr","1995-yil 1-yanvar","2000-yil 1-sentabr"],1],
["Konstitutsiya kuni qachon nishonlanadi?",["8-dekabr","1-sentabr","21-mart","9-may"],0],
["Qonun chiqaruvchi organ qaysi?",["Oliy Majlis","Sud","Prokuratura","Maktab"],0],
["Odil sudlovni kim amalga oshiradi?",["Sud","Maktab","Bank","Mahalla"],0],
["Inson huquqlari Umumjahon deklaratsiyasini qaysi tashkilot qabul qilgan?",["BMT","NATO","OPEK","FIFA"],0],
["Bola huquqlari konvensiyasiga koʻra bola necha yoshgacha hisoblanadi?",["14","16","18","21"],2],
["Qonunni buzish nima deb ataladi?",["Huquqbuzarlik","Mukofot","Imtiyoz","Qaror"],0],
["Fuqarolik nima?",["Shaxsning davlat bilan barqaror huquqiy aloqasi","Yashash joyi","Kasb","Millat"],0],
["Qonun kuchga kirishi uchun nima qilinadi?",["Rasman eʼlon qilinadi","Sir saqlanadi","Faqat muhokama qilinadi","Hech narsa"],0],
["Oʻzbekistonning davlat tili qaysi?",["Rus tili","Oʻzbek tili","Ingliz tili","Qoraqalpoq tili"],1]]}]});
