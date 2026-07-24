/* 
   TRANSLATIONS
*/
const i18n = {
  en: {
    nav:{hosting:"Hosting",services:"Services",network:"Network",security:"Security",contact:"Contact"},
    hero:{eyebrow:"IT Infrastructure & Managed Services",title:"Infrastructure that keeps running.",
      subtitle:"We build, audit, and operate the servers, networks, and security systems your business depends on.",
      cta:"Book a consultation", cta2:"View services"},
    servicesHead:{eyebrow:"What we do", title:"One team for the whole stack",
      sub:"From the first cable to the last line of code — hosting, servers, networks, security, and telephony, built and kept running by DigiCenter.",
      hint:"Tap a card to flip it"},
    hosting:{title:"Hosting", desc:"Reliable hosting infrastructure, secured and audited end to end.",
      services:{t:"Hosting Services", d:"Managed hosting services for reliable performance, security, and support."},
      ssl:{t:"SSL Certificates", d:"Issuance and renewal of SSL certificates to keep every connection encrypted."},
      vps:{t:"VPS / Dedicated", d:"Flexible virtual private servers and dedicated plans for growing workloads."}},
    servers:{title:"Servers",
      linux:{t:"Linux Server Setup", d:"Installation and configuration of server software on Linux systems."},
      audit:{t:"Server Audit", d:"In-depth assessment of server health, configuration, and vulnerabilities."}},
    web:{title:"Websites",
      frontend:{t:"Frontend Development", d:"Interfaces built for speed, clarity, and every screen size."},
      backend:{t:"Backend Development", d:"The systems and logic that keep your site running behind the scenes."}},
    network:{title:"Network",
      setup:{t:"Network Equipment Setup", d:"Configuration of routers, switches, and network hardware."},
      audit:{t:"Network Equipment Audit", d:"Assessment of existing network infrastructure and equipment."},
      turnkey:{t:"Physical Site Setup", d:"Turnkey setup for offices, restaurants, hotels, and other physical locations."}},
    security:{title:"Security",
      mgmt:{t:"Security Systems Management", d:"Ongoing management and monitoring of your security systems."}},
    telephony:{title:"VoIP Phone System",
      setup:{t:"VoIP Phone Setup", d:"Deployment and configuration of modern VoIP phone systems."},
      audit:{t:"VoIP Audit", d:"Review of your VoIP setup for reliability, call quality, and scalability."}},
    cardBack:{cta:"Ask about this",
      hosting:{services:"Always-on hosting support with the right setup for your workload.", ssl:"Encryption set up and renewed before it ever expires.", vps:"Scalable hosting resources built for performance, control, and uptime."},
      servers:{audit:"We check it the way we'd check our own.", linux:"Configured once, documented, and left stable."},
      web:{frontend:"Fast, clean, and easy to use on any device.", backend:"Solid systems logic that doesn't buckle under load."},
      network:{setup:"Routers and switches configured to actually talk to each other.", audit:"Every device on the network, accounted for.", turnkey:"From the first cable to a completed physical space, ready for operation."},
      security:{mgmt:"Watched daily, not installed and forgotten."},
      telephony:{setup:"Lines deployed and tested before your team ever dials.", audit:"Dropped calls and dead spots, found and fixed."}},
    why:{eyebrow:"Why DigiCenter", title:"Built for uptime",
      p1:{t:"End-to-end", d:"From cabling to code, one team handles the whole stack."},
      p2:{t:"Audited", d:"Every system we touch gets audited, not just installed."},
      p3:{t:"On call", d:"Support that responds when infrastructure can't wait."}},
    contact:{title:"Let's talk infrastructure", subtitle:"Tell us what you're running — we'll tell you how to make it more reliable.",
      email:"Email", phone:"Phone", panelEyebrow:"Free 20-minute call", panelTitle:"Book a slot now",
      panelSub:"Pick a date, tell us what you run, and we'll take it from there."},
    booking:{title:"Book a consultation", name:"Name", email:"Email", phone:"Phone", service:"Choose service for the booking", comment:"Comment",
      commentPh:"What would you like to discuss?", pickDate:"Pick a date", submit:"Confirm booking",
      searchCountry:"Search country...", legendFree:"Available", legendBooked:"Unavailable", legendSelected:"Selected",
      selectedPrefix:"Selected date:", noDate:"Please select a date.",
      errName:"Please enter your name.", errEmail:"Enter a valid email address.", errPhone:"Enter a valid phone number.", errService:"Please choose a service for the booking.",
      success:"Booked! We'll be in touch shortly.", months:["January","February","March","April","May","June","July","August","September","October","November","December"],
      days:["Su","Mo","Tu","We","Th","Fr","Sa"]},
    footer:{tagline:"Infrastructure, hosting, and security — managed.", rights:"All rights reserved."}
  },
  ru: {
    nav:{hosting:"Хостинг",services:"Услуги",network:"Сеть",security:"Безопасность",contact:"Контакты"},
    hero:{eyebrow:"IT-инфраструктура и техническое обслуживание",title:"Инфраструктура, которая работает без сбоев.",
      subtitle:"Мы создаём, аудируем и обслуживаем серверы, сети и системы безопасности, на которые опирается ваш бизнес.",
      cta:"Записаться на консультацию", cta2:"Смотреть услуги"},
    servicesHead:{eyebrow:"Что мы делаем", title:"Одна команда для всего стека",
      sub:"От первого кабеля до последней строки кода — хостинг, серверы, сети, безопасность и телефония, созданные и обслуживаемые DigiCenter.",
      hint:"Нажмите на карточку, чтобы перевернуть"},
    hosting:{title:"Хостинг", desc:"Надёжная хостинг-инфраструктура, защищённая и проверенная от начала до конца.",
      services:{t:"Услуги хостинга", d:"Управляемые услуги хостинга для стабильной производительности, безопасности и поддержки."},
      ssl:{t:"SSL-сертификаты", d:"Выпуск и продление SSL-сертификатов для защиты каждого соединения."},
      vps:{t:"VPS / Dedicated", d:"Гибкие VPS и выделенные серверы для растущих нагрузок."}},
    servers:{title:"Серверы",
      linux:{t:"Настройка Linux-серверов", d:"Установка и настройка серверного ПО на системах Linux."},
      audit:{t:"Аудит сервера", d:"Подробная оценка состояния сервера, конфигурации и уязвимостей."}},
    web:{title:"Веб-сайты",
      frontend:{t:"Frontend-разработка", d:"Интерфейсы, созданные для скорости, ясности и любых экранов."},
      backend:{t:"Backend-разработка", d:"Системы и логика, которые обеспечивают работу сайта."}},
    network:{title:"Сеть",
      setup:{t:"Настройка сетевых оборудований", d:"Конфигурация маршрутизаторов, коммутаторов и сетевого оборудования."},
      audit:{t:"Аудит сетевых оборудований", d:"Оценка существующей сетевой инфраструктуры и оборудования."},
      turnkey:{t:"Настройка физического объекта", d:"Настройка под ключ для офисов, ресторанов, отелей и других физических объектов."}},
    security:{title:"Безопасность",
      mgmt:{t:"Управление системами безопасности", d:"Постоянное управление и мониторинг ваших систем безопасности."}},
    telephony:{title:"VoIP Phone System",
      setup:{t:"Настройка VoIP", d:"Развёртывание и настройка современных VoIP-систем."},
      audit:{t:"Аудит VoIP", d:"Проверка вашей VoIP-системы на надёжность, качество связи и масштабируемость."}},
    cardBack:{cta:"Спросить об этом",
      hosting:{services:"Поддержка хостинга 24/7 с правильной настройкой под вашу нагрузку.", ssl:"Шифрование настроено и продлевается до истечения срока.", vps:"Масштабируемые ресурсы хостинга для производительности, контроля и uptime."},
      servers:{audit:"Проверяем так, как проверяли бы свой собственный сервер.", linux:"Настроено один раз, задокументировано и стабильно работает."},
      web:{frontend:"Быстро, аккуратно и удобно на любом устройстве.", backend:"Надёжная логика систем, которая не ломается под нагрузкой."},
      network:{setup:"Роутеры и коммутаторы настроены так, чтобы реально работать вместе.", audit:"Каждое устройство в сети учтено.", turnkey:"От первого кабеля до готового физического объекта, готового к эксплуатации."},
      security:{mgmt:"Мы следим за системой каждый день, а не забываем после установки."},
      telephony:{setup:"Линии развёрнуты и протестированы до первого звонка вашей команды.", audit:"Обрывы связи и мёртвые зоны — найдены и устранены."}},
    why:{eyebrow:"Почему DigiCenter", title:"Создано для бесперебойной работы",
      p1:{t:"Полный цикл", d:"От кабеля до кода — всё делает одна команда."},
      p2:{t:"С аудитом", d:"Каждая система, к которой мы прикасаемся, проверяется, а не просто устанавливается."},
      p3:{t:"На связи", d:"Поддержка, которая реагирует тогда, когда инфраструктура не может ждать."}},
    contact:{title:"Обсудим вашу инфраструктуру", subtitle:"Расскажите, что у вас работает — мы скажем, как сделать это надёжнее.",
      email:"Email", phone:"Телефон", panelEyebrow:"Бесплатный звонок на 20 минут", panelTitle:"Забронировать время",
      panelSub:"Выберите дату, расскажите, что у вас работает — остальное сделаем мы."},
    booking:{title:"Запись на консультацию", name:"Имя", email:"Email", phone:"Телефон", service:"Выберите услугу для записи", comment:"Комментарий",
      commentPh:"Что бы вы хотели обсудить?", pickDate:"Выберите дату", submit:"Подтвердить запись",
      searchCountry:"Поиск страны...", legendFree:"Свободно", legendBooked:"Недоступно", legendSelected:"Выбрано",
      selectedPrefix:"Выбранная дата:", noDate:"Пожалуйста, выберите дату.",
      errName:"Пожалуйста, введите имя.", errEmail:"Введите корректный email.", errPhone:"Введите корректный номер телефона.", errService:"Пожалуйста, выберите услугу для записи.",
      success:"Забронировано! Мы скоро свяжемся с вами.", months:["Январь","Февраль","Март","Апрель","Май","Июнь","Июль","Август","Сентябрь","Октябрь","Ноябрь","Декабрь"],
      days:["Вс","Пн","Вт","Ср","Чт","Пт","Сб"]},
    footer:{tagline:"Инфраструктура, хостинг и безопасность — под управлением.", rights:"Все права защищены."}
  },
  az: {
    nav:{hosting:"Hosting",services:"Xidmətlər",network:"Şəbəkə",security:"Təhlükəsizlik",contact:"Əlaqə"},
    hero:{eyebrow:"IT infrastrukturu və idarəolunan xidmətlər",title:"Fasiləsiz işləyən infrastruktur.",
      subtitle:"Biznesinizin əsaslandığı serverləri, şəbəkələri və təhlükəsizlik sistemlərini qurur, audit edir və idarə edirik.",
      cta:"Konsultasiyaya yazıl", cta2:"Xidmətlərə baxın"},
    servicesHead:{eyebrow:"Nə edirik", title:"Bütün stek üçün bir komanda",
      sub:"İlk kabeldən son kod sətrinə qədər — hosting, serverlər, şəbəkələr, təhlükəsizlik və telefoniya, DigiCenter tərəfindən qurulur və idarə olunur.",
      hint:"Çevirmək üçün kartın üzərinə toxunun"},
    hosting:{title:"Hosting", desc:"Əvvəldən sona qədər qorunan və audit edilən etibarlı hosting infrastrukturu.",
      services:{t:"Hosting Xidmətləri", d:"Etibarlı performans, təhlükəsizlik və dəstək üçün idarə olunan hosting xidmətləri."},
      ssl:{t:"SSL Sertifikatları", d:"Hər bağlantını şifrələnmiş saxlamaq üçün SSL sertifikatlarının verilməsi və yenilənməsi."},
      vps:{t:"VPS / Dedicated", d:"Böyüyən iş yükü üçün çevik VPS və dedicated planlar."}},
    servers:{title:"Serverlər",
      linux:{t:"Linux Server Quraşdırılması", d:"Linux sistemlərdə server proqram təminatının quraşdırılması və konfiqurasiyası."},
      audit:{t:"Server Auditi", d:"Server vəziyyətinin, konfiqurasiyasının və zəifliklərinin dərin qiymətləndirilməsi."}},
    web:{title:"Vebsaytlar",
      frontend:{t:"Frontend İnkişafı", d:"Sürət, aydınlıq və bütün ekranlar üçün hazırlanmış interfeyslər."},
      backend:{t:"Backend İnkişafı", d:"Saytınızın arxasında işləyən sistemlər və məntiq."}},
    network:{title:"Şəbəkə",
      setup:{t:"Şəbəkə Avadanlıqlarının Quraşdırılması", d:"Router, switch və şəbəkə avadanlıqlarının konfiqurasiyası."},
      audit:{t:"Şəbəkə Avadanlıqlarının Auditi", d:"Mövcud şəbəkə infrastrukturunun və avadanlıqların qiymətləndirilməsi."},
      turnkey:{t:"Fiziki Obyekt Quraşdırılması", d:"Oflar, restoranlar, otellər və digər fiziki obyektlər üçün açar təhvil quraşdırma."}},
    security:{title:"Təhlükəsizlik",
      mgmt:{t:"Təhlükəsizlik Sistemlərinin İdarə Edilməsi", d:"Təhlükəsizlik sistemlərinizin daimi idarə edilməsi və monitorinqi."}},
    telephony:{title:"VoIP Phone System",
      setup:{t:"VoIP Telefon Quraşdırılması", d:"Modern VoIP telefon sistemlərinin qurulması və konfiqurasiyası."},
      audit:{t:"VoIP Auditi", d:"VoIP sisteminizin etibarlılığı, zəng keyfiyyəti və miqyaslanması üçün yoxlanılması."}},
    cardBack:{cta:"Bu barədə soruş",
      hosting:{services:"İş yükünüzə uyğun, daimi dəstək və sabit hosting quraşdırması.", ssl:"Şifrələmə bitmədən əvvəl qurulur və yenilənir.", vps:"Performans, kontrol və uptime üçün miqyaslanabilən hosting resursları."},
      servers:{audit:"Onu öz serverimiz kimi yoxlayırıq.", linux:"Bir dəfə qurulur, sənədləşdirilir və sabit qalır."},
      web:{frontend:"Sürətli, təmiz və istənilən cihazda rahat.", backend:"Yük altında çökməyən sabit sistem məntiqi."},
      network:{setup:"Router və switch-lər real olaraq bir-biri ilə işləmək üçün konfiqurasiya olunur.", audit:"Şəbəkədəki hər cihaz nəzərə alınır.", turnkey:"İlk kabeldən hazır və işlək fiziki obyektə qədər."},
      security:{mgmt:"Hər gün izlənir, quraşdırılıb unudulmur."},
      telephony:{setup:"Xətlər komandanız zəng etməzdən əvvəl quraşdırılır və yoxlanılır.", audit:"Kəsilən zənglər və ölü zonalar tapılır və düzəldilir."}},
    why:{eyebrow:"Niyə DigiCenter", title:"Fasiləsizlik üçün qurulub",
      p1:{t:"Başdan-sona", d:"Kabeldən koda qədər hər şeyi bir komanda idarə edir."},
      p2:{t:"Audit edilir", d:"Toxunduğumuz hər sistem sadəcə quraşdırılmır, həm də audit edilir."},
      p3:{t:"Əlçatandır", d:"İnfrastruktur gözləyə bilmədiyi zaman cavab verən dəstək."}},
    contact:{title:"İnfrastrukturunuzu müzakirə edək", subtitle:"Nə işlətdiyinizi bizə deyin, onu necə etibarlı edəcəyimizi biz deyək.",
      email:"Email", phone:"Telefon", panelEyebrow:"Pulsuz 20 dəqiqəlik zəng", panelTitle:"İndi vaxt seçin",
      panelSub:"Bir tarix seçin, nə işlətdiyinizi bizə deyin, qalanını biz edərik."},
    booking:{title:"Konsultasiyaya yazıl", name:"Ad", email:"Email", phone:"Telefon", service:"Rezerv üçün xidmət seçin", comment:"Şərh",
      commentPh:"Nəyi müzakirə etmək istərdiniz?", pickDate:"Tarix seçin", submit:"Yazılışı təsdiqlə",
      searchCountry:"Ölkə axtar...", legendFree:"Boş", legendBooked:"Mövcud deyil", legendSelected:"Seçilib",
      selectedPrefix:"Seçilmiş tarix:", noDate:"Zəhmət olmasa tarix seçin.",
      errName:"Zəhmət olmasa adınızı daxil edin.", errEmail:"Düzgün email daxil edin.", errPhone:"Düzgün telefon nömrəsi daxil edin.", errService:"Zəhmət olmasa rezerv üçün xidmət seçin.",
      success:"Yazıldınız! Tezliklə sizinlə əlaqə saxlayacağıq.", months:["Yanvar","Fevral","Mart","Aprel","May","İyun","İyul","Avqust","Sentyabr","Oktyabr","Noyabr","Dekabr"],
      days:["B.","B.e","Ç.a","Ç.","C.a","C.","Ş."]},
    footer:{tagline:"İnfrastruktur, hosting və təhlükəsizlik — idarə olunur.", rights:"Bütün hüquqlar qorunur."}
  }
};

let currentLang = localStorage.getItem('dc_lang') || 'en';

function getPath(obj, path){
  return path.split('.').reduce((o,k)=> (o && o[k] !== undefined) ? o[k] : null, obj);
}

function applyLang(lang){
  currentLang = lang;
  localStorage.setItem('dc_lang', lang);
  document.documentElement.lang = lang;

  document.querySelectorAll('[data-i18n]').forEach(el=>{
    const val = getPath(i18n[lang], el.getAttribute('data-i18n'));
    if(val !== null && typeof val === 'string') el.textContent = val;
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el=>{
    const val = getPath(i18n[lang], el.getAttribute('data-i18n-placeholder'));
    if(val !== null) el.setAttribute('placeholder', val);
  });
  document.querySelectorAll('.lang-switch button').forEach(b=>{
    b.classList.toggle('active', b.getAttribute('data-lang') === lang);
  });

  renderCalendar();
}

document.querySelectorAll('.lang-switch button').forEach(btn=>{
  btn.addEventListener('click', ()=> applyLang(btn.getAttribute('data-lang')));
});

const navToggle = document.getElementById('navToggle');
const mainNav = document.getElementById('mainNav');
navToggle.addEventListener('click', ()=> mainNav.classList.toggle('open'));
mainNav.querySelectorAll('a').forEach(a=> a.addEventListener('click', ()=> mainNav.classList.remove('open')));

document.getElementById('year').textContent = new Date().getFullYear();

/* Scroll reveal */
const revealObserver = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){ entry.target.classList.add('in-view'); revealObserver.unobserve(entry.target); }
  });
}, {threshold:0.15});
document.querySelectorAll('.reveal').forEach(el=> revealObserver.observe(el));

/* =====================================================
   CARD FLIP
===================================================== */
document.querySelectorAll('.card-flip').forEach(card=>{
  card.querySelector('.card-inner').addEventListener('click', ()=>{
    card.classList.toggle('is-flipped');
  });
  card.querySelector('.book-this').addEventListener('click', (e)=>{
    e.stopPropagation();
    const serviceKey = card.getAttribute('data-service');
    const label = getPath(i18n[currentLang], serviceKey) || '';
    openBooking(label);
  });
});

/* =====================================================
   COUNTRY DATA (ISO2, dial code, English name)
===================================================== */
const countries = [
["AF","93","Afghanistan"],["AL","355","Albania"],["DZ","213","Algeria"],["AD","376","Andorra"],
["AO","244","Angola"],["AR","54","Argentina"],["AM","374","Armenia"],["AU","61","Australia"],
["AT","43","Austria"],["AZ","994","Azerbaijan"],["BS","1","Bahamas"],["BH","973","Bahrain"],
["BD","880","Bangladesh"],["BY","375","Belarus"],["BE","32","Belgium"],["BZ","501","Belize"],
["BJ","229","Benin"],["BT","975","Bhutan"],["BO","591","Bolivia"],["BA","387","Bosnia and Herzegovina"],
["BW","267","Botswana"],["BR","55","Brazil"],["BN","673","Brunei"],["BG","359","Bulgaria"],
["BF","226","Burkina Faso"],["BI","257","Burundi"],["KH","855","Cambodia"],["CM","237","Cameroon"],
["CA","1","Canada"],["CV","238","Cabo Verde"],["CF","236","Central African Republic"],["TD","235","Chad"],
["CL","56","Chile"],["CN","86","China"],["CO","57","Colombia"],["KM","269","Comoros"],
["CG","242","Congo"],["CD","243","Congo (DRC)"],["CR","506","Costa Rica"],["HR","385","Croatia"],
["CU","53","Cuba"],["CY","357","Cyprus"],["CZ","420","Czech Republic"],["DK","45","Denmark"],
["DJ","253","Djibouti"],["DM","1","Dominica"],["DO","1","Dominican Republic"],["EC","593","Ecuador"],
["EG","20","Egypt"],["SV","503","El Salvador"],["GQ","240","Equatorial Guinea"],["ER","291","Eritrea"],
["EE","372","Estonia"],["SZ","268","Eswatini"],["ET","251","Ethiopia"],["FJ","679","Fiji"],
["FI","358","Finland"],["FR","33","France"],["GA","241","Gabon"],["GM","220","Gambia"],
["GE","995","Georgia"],["DE","49","Germany"],["GH","233","Ghana"],["GR","30","Greece"],
["GD","1","Grenada"],["GT","502","Guatemala"],["GN","224","Guinea"],["GW","245","Guinea-Bissau"],
["GY","592","Guyana"],["HT","509","Haiti"],["HN","504","Honduras"],["HK","852","Hong Kong"],
["HU","36","Hungary"],["IS","354","Iceland"],["IN","91","India"],["ID","62","Indonesia"],
["IR","98","Iran"],["IQ","964","Iraq"],["IE","353","Ireland"],["IL","972","Israel"],
["IT","39","Italy"],["CI","225","Ivory Coast"],["JM","1","Jamaica"],["JP","81","Japan"],
["JO","962","Jordan"],["KZ","7","Kazakhstan"],["KE","254","Kenya"],["KI","686","Kiribati"],
["KW","965","Kuwait"],["KG","996","Kyrgyzstan"],["LA","856","Laos"],["LV","371","Latvia"],
["LB","961","Lebanon"],["LS","266","Lesotho"],["LR","231","Liberia"],["LY","218","Libya"],
["LI","423","Liechtenstein"],["LT","370","Lithuania"],["LU","352","Luxembourg"],["MO","853","Macau"],
["MG","261","Madagascar"],["MW","265","Malawi"],["MY","60","Malaysia"],["MV","960","Maldives"],
["ML","223","Mali"],["MT","356","Malta"],["MH","692","Marshall Islands"],["MR","222","Mauritania"],
["MU","230","Mauritius"],["MX","52","Mexico"],["FM","691","Micronesia"],["MD","373","Moldova"],
["MC","377","Monaco"],["MN","976","Mongolia"],["ME","382","Montenegro"],["MA","212","Morocco"],
["MZ","258","Mozambique"],["MM","95","Myanmar"],["NA","264","Namibia"],["NP","977","Nepal"],
["NL","31","Netherlands"],["NZ","64","New Zealand"],["NI","505","Nicaragua"],["NE","227","Niger"],
["NG","234","Nigeria"],["MK","389","North Macedonia"],["NO","47","Norway"],["OM","968","Oman"],
["PK","92","Pakistan"],["PW","680","Palau"],["PS","970","Palestine"],["PA","507","Panama"],
["PG","675","Papua New Guinea"],["PY","595","Paraguay"],["PE","51","Peru"],["PH","63","Philippines"],
["PL","48","Poland"],["PT","351","Portugal"],["QA","974","Qatar"],["RO","40","Romania"],
["RU","7","Russia"],["RW","250","Rwanda"],["KN","1","Saint Kitts and Nevis"],["LC","1","Saint Lucia"],
["VC","1","Saint Vincent and the Grenadines"],["WS","685","Samoa"],["SM","378","San Marino"],
["ST","239","Sao Tome and Principe"],["SA","966","Saudi Arabia"],["SN","221","Senegal"],
["RS","381","Serbia"],["SC","248","Seychelles"],["SL","232","Sierra Leone"],["SG","65","Singapore"],
["SK","421","Slovakia"],["SI","386","Slovenia"],["SB","677","Solomon Islands"],["SO","252","Somalia"],
["ZA","27","South Africa"],["KR","82","South Korea"],["SS","211","South Sudan"],["ES","34","Spain"],
["LK","94","Sri Lanka"],["SD","249","Sudan"],["SR","597","Suriname"],["SE","46","Sweden"],
["CH","41","Switzerland"],["SY","963","Syria"],["TW","886","Taiwan"],["TJ","992","Tajikistan"],
["TZ","255","Tanzania"],["TH","66","Thailand"],["TL","670","Timor-Leste"],["TG","228","Togo"],
["TO","676","Tonga"],["TT","1","Trinidad and Tobago"],["TN","216","Tunisia"],["TR","90","Turkey"],
["TM","993","Turkmenistan"],["TV","688","Tuvalu"],["UG","256","Uganda"],["UA","380","Ukraine"],
["AE","971","United Arab Emirates"],["GB","44","United Kingdom"],["US","1","United States"],
["UY","598","Uruguay"],["UZ","998","Uzbekistan"],["VU","678","Vanuatu"],["VA","379","Vatican City"],
["VE","58","Venezuela"],["VN","84","Vietnam"],["YE","967","Yemen"],["ZM","260","Zambia"],["ZW","263","Zimbabwe"]
];

function isoToFlag(iso2){
  return iso2.toUpperCase().replace(/./g, c => String.fromCodePoint(127397 + c.charCodeAt()));
}

let selectedCountry = countries.find(c=>c[0]==='AZ');

function renderCountryList(filter){
  const list = document.getElementById('countryList');
  list.innerHTML = '';
  const f = (filter||'').toLowerCase();
  countries
    .filter(c=> c[2].toLowerCase().includes(f) || c[1].includes(f))
    .forEach(c=>{
      const li = document.createElement('li');
      li.innerHTML = `<span class="country-flag">${isoToFlag(c[0])}</span><span class="cname">${c[2]}</span><span class="cdial mono">+${c[1]}</span>`;
      li.addEventListener('click', ()=>{
        selectedCountry = c;
        document.getElementById('countryFlag').textContent = isoToFlag(c[0]);
        document.getElementById('countryDial').textContent = '+' + c[1];
        document.getElementById('countryDropdown').hidden = true;
        validatePhone();
      });
      list.appendChild(li);
    });
}
renderCountryList('');

const countryBtn = document.getElementById('countryBtn');
const countryDropdown = document.getElementById('countryDropdown');
countryBtn.addEventListener('click', ()=>{
  countryDropdown.hidden = !countryDropdown.hidden;
  if(!countryDropdown.hidden){
    document.getElementById('countrySearch').value = '';
    renderCountryList('');
    document.getElementById('countrySearch').focus();
  }
});
document.getElementById('countrySearch').addEventListener('input', (e)=> renderCountryList(e.target.value));
document.addEventListener('click', (e)=>{
  if(!countryDropdown.contains(e.target) && e.target !== countryBtn && !countryBtn.contains(e.target)){
    countryDropdown.hidden = true;
  }
});

/* =====================================================
   VALIDATION
===================================================== */
function setFieldState(fieldEl, state, msg){
  fieldEl.classList.remove('valid','invalid');
  if(state) fieldEl.classList.add(state);
  fieldEl.querySelector('.msg').textContent = msg || '';
}

function validateName(){
  const v = document.getElementById('inputName').value.trim();
  const field = document.getElementById('fieldName');
  if(v.length === 0){ setFieldState(field, null, ''); return false; }
  if(v.length < 2){ setFieldState(field, 'invalid', i18n[currentLang].booking.errName); return false; }
  setFieldState(field, 'valid', '');
  return true;
}

function validateEmail(){
  const v = document.getElementById('inputEmail').value.trim();
  const field = document.getElementById('fieldEmail');
  if(v.length === 0){ setFieldState(field, null, ''); return false; }
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if(!re.test(v)){ setFieldState(field, 'invalid', i18n[currentLang].booking.errEmail); return false; }
  setFieldState(field, 'valid', '');
  return true;
}

function validatePhone(){
  const v = document.getElementById('inputPhone').value.replace(/\D/g,'');
  const field = document.getElementById('fieldPhone');
  if(v.length === 0){ setFieldState(field, null, ''); return false; }
  if(v.length < 5 || v.length > 13){ setFieldState(field, 'invalid', i18n[currentLang].booking.errPhone); return false; }
  setFieldState(field, 'valid', '');
  return true;
}

document.getElementById('inputName').addEventListener('input', validateName);
document.getElementById('inputEmail').addEventListener('input', validateEmail);
document.getElementById('inputPhone').addEventListener('input', validatePhone);

/* =====================================================
   CALENDAR
===================================================== */
function todayMidnight(){ const d = new Date(); d.setHours(0,0,0,0); return d; }
let calMonth = new Date(); calMonth.setDate(1); calMonth.setHours(0,0,0,0);
let selectedDate = null;

function getBookedDates(){
  try{ return JSON.parse(localStorage.getItem('dc_booked_dates') || '[]'); }catch(e){ return []; }
}
function addBookedDate(dstr){
  const b = getBookedDates();
  if(!b.includes(dstr)){ b.push(dstr); localStorage.setItem('dc_booked_dates', JSON.stringify(b)); }
}
function fmt(d){
  const y = d.getFullYear(), m = String(d.getMonth()+1).padStart(2,'0'), day = String(d.getDate()).padStart(2,'0');
  return `${y}-${m}-${day}`;
}

function renderCalendar(){
  const t = i18n[currentLang].booking;
  const dowWrap = document.getElementById('calDow');
  dowWrap.innerHTML = '';
  t.days.forEach(d=>{
    const el = document.createElement('div');
    el.className = 'cal-dow'; el.textContent = d;
    dowWrap.appendChild(el);
  });

  document.getElementById('calTitle').textContent = `${t.months[calMonth.getMonth()]} ${calMonth.getFullYear()}`;

  const grid = document.getElementById('calGrid');
  grid.innerHTML = '';
  const firstDow = calMonth.getDay();
  const daysInMonth = new Date(calMonth.getFullYear(), calMonth.getMonth()+1, 0).getDate();
  const today = todayMidnight();
  const booked = getBookedDates();

  for(let i=0;i<firstDow;i++){
    const el = document.createElement('div'); el.className='cal-day empty'; grid.appendChild(el);
  }
  for(let day=1; day<=daysInMonth; day++){
    const d = new Date(calMonth.getFullYear(), calMonth.getMonth(), day);
    const dstr = fmt(d);
    const el = document.createElement('div');
    el.className = 'cal-day';
    el.textContent = day;
    const isPast = d < today;
    const isBooked = booked.includes(dstr);
    const isToday = fmt(d) === fmt(today);
    if(isToday) el.classList.add('today');
    if(isPast){ el.classList.add('disabled'); }
    else if(isBooked){ el.classList.add('booked'); }
    else{
      if(selectedDate === dstr) el.classList.add('selected');
      el.addEventListener('click', ()=>{
        selectedDate = dstr;
        renderCalendar();
        const line = document.getElementById('selectedDateLine');
        line.style.display = 'block';
        line.textContent = `${t.selectedPrefix} ${dstr}`;
      });
    }
    grid.appendChild(el);
  }

  const curMonthStart = new Date(today.getFullYear(), today.getMonth(), 1);
  document.getElementById('calPrev').disabled = calMonth <= curMonthStart;
}
document.getElementById('calPrev').addEventListener('click', ()=>{
  calMonth.setMonth(calMonth.getMonth()-1); renderCalendar();
});
document.getElementById('calNext').addEventListener('click', ()=>{
  calMonth.setMonth(calMonth.getMonth()+1); renderCalendar();
});

/* =====================================================
   BOOKING MODAL open/close + submit
===================================================== */
const overlay = document.getElementById('bookingOverlay');
const fieldService = document.getElementById('fieldService');
const fieldComment = document.getElementById('fieldComment');
const inputService = document.getElementById('inputService');
const inputComment = document.getElementById('inputComment');

function setServiceFieldState(state, msg){
  fieldService.classList.remove('valid','invalid');
  if(state) fieldService.classList.add(state);
  fieldService.querySelector('.msg').textContent = msg || '';
}

function syncCommentFromService(){
  const selectedService = inputService.value;
  const commentEnabled = !!selectedService;

  fieldComment.hidden = !commentEnabled;
  inputComment.disabled = !commentEnabled;

  if(!commentEnabled){
    inputComment.value = '';
    return;
  }

  if(selectedService === 'Other'){
    inputComment.value = '';
    inputComment.placeholder = i18n[currentLang].booking.commentPh;
    return;
  }

  inputComment.value = selectedService;
}

function openBooking(prefillService){
  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
  inputService.value = '';
  syncCommentFromService();

  if(prefillService){
    const matchingOption = Array.from(inputService.options).find(opt => opt.textContent.trim() === prefillService);
    if(matchingOption){
      inputService.value = matchingOption.value;
      syncCommentFromService();
    }
  }

  renderCalendar();
}
function closeBooking(){
  overlay.classList.remove('open');
  document.body.style.overflow = '';
}

document.querySelectorAll('.open-booking').forEach(btn=> btn.addEventListener('click', ()=> openBooking()));
document.getElementById('modalClose').addEventListener('click', closeBooking);
overlay.addEventListener('click', (e)=>{ if(e.target === overlay) closeBooking(); });
document.addEventListener('keydown', (e)=>{ if(e.key === 'Escape' && overlay.classList.contains('open')) closeBooking(); });
inputService.addEventListener('change', ()=>{
  if(!inputService.value){
    setServiceFieldState(null, '');
  } else {
    setServiceFieldState('valid', '');
  }
  syncCommentFromService();
});

function validateService(){
  const t = i18n[currentLang].booking;
  const v = inputService.value;
  if(!v){
    setServiceFieldState('invalid', t.errService);
    return false;
  }
  setServiceFieldState('valid', '');
  return true;
}

document.getElementById('bookingForm').addEventListener('submit', function(e){
  e.preventDefault();
  const t = i18n[currentLang].booking;
  const nameOk = validateName();
  const emailOk = validateEmail();
  const phoneOk = validatePhone();
  const serviceOk = validateService();
  const submitMsg = document.getElementById('submitMsg');

  if(document.getElementById('inputName').value.trim()===''){ setFieldState(document.getElementById('fieldName'),'invalid', t.errName); }
  if(document.getElementById('inputEmail').value.trim()===''){ setFieldState(document.getElementById('fieldEmail'),'invalid', t.errEmail); }
  if(document.getElementById('inputPhone').value.trim()===''){ setFieldState(document.getElementById('fieldPhone'),'invalid', t.errPhone); }

  if(!nameOk || !emailOk || !phoneOk || !serviceOk){
    submitMsg.textContent = serviceOk ? t.errName : t.errService;
    submitMsg.classList.add('error');
    return;
  }
  if(!selectedDate){
    submitMsg.textContent = t.noDate;
    submitMsg.classList.add('error');
    return;
  }

  addBookedDate(selectedDate);
  submitMsg.classList.remove('error');
  submitMsg.textContent = t.success;

  setTimeout(()=>{
    closeBooking();
    document.getElementById('bookingForm').reset();
    ['fieldName','fieldEmail','fieldPhone'].forEach(id=> setFieldState(document.getElementById(id), null, ''));
    setServiceFieldState(null, '');
    syncCommentFromService();
    document.getElementById('selectedDateLine').style.display = 'none';
    selectedDate = null;
    submitMsg.textContent = '';
    renderCalendar();
  }, 1600);
});

/* Smooth scrolling for anchor links */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const targetId = anchor.getAttribute('href');
    if (!targetId || targetId === '#') return;

    const target = document.querySelector(targetId);
    if (!target) return;

    e.preventDefault();
    const headerOffset = 10;
    const top = target.getBoundingClientRect().top + window.scrollY - headerOffset;

    window.scrollTo({
      top,
      behavior: 'smooth'
    });
  });
});

/* init */
applyLang(currentLang);
