window.CLINICS = {
  'alle-dental': {
    name: 'Alle Dental', address: 'str. Studenților 7/9, of. 2, Chișinău', phones: ['+37368666469'],
    description: 'Cabinet stomatologic pe strada Studenților, în sectorul Rîșcani din Chișinău.', hours:{ro:{days:'Luni–Vineri',time:'08:30–19:00',closed:'Sâmbătă–Duminică: închis'},ru:{days:'Понедельник–Пятница',time:'08:30–19:00',closed:'Суббота–Воскресенье: закрыто'}},
    services: [{id:'exam',name:'Asistență stomatologică'}],
    sources: [{name:'Ciupi — profil clinică',url:'https://ciupi.md/companie/alle-dental'},{name:'Yell — Alle Dental',url:'https://yell.md/listing/alle-dental/'},{name:'ANSP — registru de control',url:'https://ansp.md/wp-content/uploads/2021/06/GRAFIC-CONTROALE-ANSP-RSC-Anexa-nr.-1-Ordinul-257-din-17.11.2022.pdf#page=3'}]
  },
  'vita-lic': {
    name: 'Vita-Lic', address: 'str. Independenței 36, Chișinău', phones: ['+37379566115'], hours:{ro:{days:'Luni–Vineri',time:'08:00–19:00',closed:'Sâmbătă: 08:00–14:00 · Duminică: închis'},ru:{days:'Понедельник–Пятница',time:'08:00–19:00',closed:'Суббота: 08:00–14:00 · Воскресенье: закрыто'}},
    description: 'Vita-Lic oferă consultații și servicii de stomatologie generală, igienizare, tratamente pentru carii, restaurări, protetică și chirurgie.',
    services: [
      {id:'exam',name:'Consultație stomatologică'}, {id:'caries',name:'Tratamentul cariilor'}, {id:'extraction',name:'Extracții dentare'},
      {id:'xray',name:'Radiografie panoramică'}, {id:'implant',name:'Implant dentar'}, {id:'restoration',name:'Restaurare estetică'},
      {id:'crowns',name:'Protetică dentară'}, {id:'braces',name:'Îndreptarea dinților'}, {id:'cleaning',name:'Igienizare profesională'}
    ],
    sources: [{name:'BigBoss — profil Vita-Lic',url:'https://bigboss.md/vita-lic'},{name:'ANSP — nomenclatorul prestatorilor',url:'https://ms.gov.md/wp-content/uploads/2023/04/ord-47-Nomenclatorul-IMSPrivati-7.pdf#page=56'}]
  },
  'dental-health': {
    name: 'Dental Health', address: 'str. Grigore Alexandrescu 3/A, of. 1, Chișinău', phones: ['+37379263798'], hours:{ro:{days:'Luni–Vineri',time:'09:00–18:00',closed:'Sâmbătă: 09:00–14:00 · Duminică: închis'},ru:{days:'Понедельник–Пятница',time:'09:00–18:00',closed:'Суббота: 09:00–14:00 · Воскресенье: закрыто'}},
    description: 'Dr. Igor Eriomenco este medic stomatolog, chirurg și implantolog. Clinica oferă tratament dentar și implantologie.',
    services: [{id:'caries',name:'Tratament dentar'},{id:'implant',name:'Implantologie'}], doctor: 'Dr. Igor Eriomenco',
    sources: [{name:'Stomatologii.md — Dental Health',url:'https://stomatologii.md/clinica/dental-health-dr-eromenco/'}]
  },
  'racudent': {
    name: 'RacuDent', address: 'str. Ștefan cel Mare 18, Cimișlia', phones: ['+37376714811'], hours:{ro:{days:'Luni–Vineri',time:'09:00–17:00',closed:'Sâmbătă: 09:00–14:00 · Duminică: închis'},ru:{days:'Понедельник–Пятница',time:'09:00–17:00',closed:'Суббота: 09:00–14:00 · Воскресенье: закрыто'}},
    description: 'RacuDent oferă terapie dentară, stomatologie pentru copii, protetică și chirurgie.',
    services: [{id:'caries',name:'Terapie dentară'},{id:'exam',name:'Stomatologie pentru copii'},{id:'crowns',name:'Protetica dentară'},{id:'extraction',name:'Chirurgie dentară'}],
    sources: [{name:'ACSTOPRIM — membri',url:'https://acstoprim.md/membri'},{name:'Ciupi — profil RacuDent',url:'https://ciupi.md/companie/racudent'},{name:'Bizkontakte — RacuDent',url:'https://www.bizkontakte.com/MD/racudent-0767-14-811'}]
  },
  'doctor-negura': {
    name: 'Doctor Negura', address: 'str. 31 August 1989, 41, Chișinău', phones: ['+37369206474'], hours:{ro:{days:'Luni–Vineri',time:'08:00–18:00',closed:'Sâmbătă–Duminică: închis'},ru:{days:'Понедельник–Пятница',time:'08:00–18:00',closed:'Суббота–Воскресенье: закрыто'}},
    description: 'Cabinet stomatologic pe strada 31 August 1989, nr. 41, în Chișinău. Pentru detalii despre tratamente, contactează cabinetul.',
    services: [{id:'caries',name:'Tratament dentar'}],
    sources: [{name:'Yell — profil Doctor Negura',url:'https://yell.md/listing/doctor-negura/'},{name:'GLOB.md — listă stomatologii',url:'https://glob.md/ro/sanatate/stomatologie/'}]
  },
  'odontos': {
    name: 'Odontos', address: 'str. București 50, Chișinău', phones: ['+37322222052','+37379565543'],
    description: 'Odontos oferă tratament dentar și igienizare profesională în centrul Chișinăului.',
    services: [{id:'caries',name:'Tratament dentar'},{id:'cleaning',name:'Igienizare profesională'}],
    sources: [{name:'Yell — profil Odontos',url:'https://yell.md/listing/odontos/'},{name:'GLOB.md — listă stomatologii',url:'https://glob.md/ro/sanatate/stomatologie/'}]
  },
  'nicdent': {
    name: 'NicDent', address: 'str. Gheorghe Asachi 77, Chișinău', phones: ['+37368238311','+37379962483'], hours:{ro:{days:'Luni–Vineri',time:'09:00–18:00',closed:'Sâmbătă: 08:00–13:00 · Duminică: închis'},ru:{days:'Понедельник–Пятница',time:'09:00–18:00',closed:'Суббота: 08:00–13:00 · Воскресенье: закрыто'}},
    description: 'NicDent oferă terapie și estetică dentară, chirurgie, protetică, implantologie și radiologie dentară.',
    services: [{id:'caries',name:'Terapie dentară'},{id:'restoration',name:'Estetică dentară'},{id:'extraction',name:'Chirurgie dentară'},{id:'crowns',name:'Protetică dentară'},{id:'implant',name:'Implantologie'},{id:'xray',name:'Radiologie dentară'}],
    sources: [{name:'Stomatologii.md — NicDent',url:'https://stomatologii.md/clinica/nicdent/'}]
  },
  'aesthetic-dental': {
    name: 'Aesthetic Dental Clinic', address: 'str. Ginta Latină 12/12, Chișinău', phones: ['+37369874683'],
    description: 'Aesthetic Dental Clinic oferă consultații, tratamente generale, restaurări, estetică dentară și implantologie pentru adulți și copii.',
    services: [{id:'exam',name:'Consultații stomatologice'},{id:'caries',name:'Tratament dentar'},{id:'restoration',name:'Restaurări dentare'},{id:'veneers',name:'Estetică dentară'},{id:'implant',name:'Implantologie'}],
    sources: [{name:'ACSTOPRIM — membri',url:'https://acstoprim.md/membri'},{name:'Stomatologii.md — Aesthetic Dental Clinic',url:'https://stomatologii.md/clinica/aesthetic-dental-clinic/'}]
  },
  'perfect-dental': {
    name: 'Perfect Dental Studio', address: 'bd. Mircea cel Bătrîn 41A, Chișinău', phones: ['+37376533555'], hours:{ro:{days:'Luni–Vineri',time:'08:30–19:00',closed:'Sâmbătă: 08:30–14:00 · Duminică: închis'},ru:{days:'Понедельник–Пятница',time:'08:30–19:00',closed:'Суббота: 08:30–14:00 · Воскресенье: закрыто'}},
    description: 'Perfect Dental Studio oferă tratament dentar, igienizare profesională, implantologie, chirurgie și protetică. Clinica folosește un scaner intraoral Medit i700.',
    services: [{id:'exam',name:'Consultație stomatologică'},{id:'caries',name:'Tratament dentar'},{id:'cleaning',name:'Igienizare profesională'},{id:'implant',name:'Implantologie'},{id:'extraction',name:'Chirurgie dentară'},{id:'crowns',name:'Protetică dentară'},{id:'xray',name:'Radiologie dentară'}],
    sources: [{name:'Yell — profil Perfect Dental Studio',url:'https://yell.md/listing/perfect/'},{name:'Stomatologii.md — Perfect Dental Studio',url:'https://stomatologii.md/clinica/perfect/'}]
  },
  'medicadent': {
    name: 'MedicaDent', address: 'str. Nicolae Testemițanu 23, Chișinău', phones: ['+37368929333'],
    description: 'MedicaDent oferă servicii stomatologice pentru întreaga familie, cu accent pe stomatologia pediatrică.',
    services: [{id:'caries',name:'Tratament dentar'},{id:'exam',name:'Stomatologie pediatrică'}],
    sources: [{name:'Stomatologii.md — MedicaDent',url:'https://stomatologii.md/clinica/medicadent/'},{name:'Yell — profil MedicaDent',url:'https://yell.md/ru/listing/medicadent/'}]
  }
};

window.CLINIC_TEXT_RU = {
  'alle-dental': {description:'Стоматологическая клиника на улице Студенцилор, сектор Рышкановка, Кишинёв.'},
  'vita-lic': {description:'Vita-Lic предлагает консультации, общую стоматологию, профессиональную гигиену, лечение кариеса, реставрацию, протезирование и хирургию.'},
  'dental-health': {description:'Доктор Игорь Ериоменко — стоматолог, хирург и имплантолог. Клиника предлагает стоматологическое лечение и имплантацию.',doctor:'д-р Игорь Ериоменко'},
  'racudent': {description:'RacuDent предлагает терапевтическую и детскую стоматологию, протезирование и хирургию.'},
  'doctor-negura': {description:'Стоматологический кабинет по адресу: улица 31 Августа 1989, 41, Кишинёв. Уточните подробности лечения по телефону.'},
  'odontos': {description:'Odontos предлагает стоматологическое лечение и профессиональную гигиену в центре Кишинёва.'},
  'nicdent': {description:'NicDent предлагает терапию и эстетическую стоматологию, хирургию, протезирование, имплантологию и рентгенологические исследования.'},
  'aesthetic-dental': {description:'Aesthetic Dental Clinic предлагает консультации, общее стоматологическое лечение, реставрацию, эстетику и имплантацию для взрослых и детей.'},
  'perfect-dental': {description:'Perfect Dental Studio предлагает лечение зубов, профессиональную гигиену, имплантологию, хирургию и протезирование. В клинике используется интраоральный сканер Medit i700.'},
  'medicadent': {description:'MedicaDent предлагает семейную стоматологию с особым вниманием к детям.'}
};

window.CLINIC_SERVICE_RU = {
  'Asistență stomatologică':'Стоматологическая помощь','Consultație stomatologică':'Консультация стоматолога','Consultații stomatologice':'Консультации стоматолога','Tratamentul cariilor':'Лечение кариеса','Tratament dentar':'Лечение зубов','Extracții dentare':'Удаление зубов','Radiografie panoramică':'Панорамный снимок','Implant dentar':'Зубной имплант','Restaurare estetică':'Эстетическая реставрация','Protetică dentară':'Протезирование зубов','Protetica dentară':'Протезирование зубов','Îndreptarea dinților':'Выравнивание зубов','Igienizare profesională':'Профессиональная гигиена','Terapie dentară':'Терапевтическая стоматология','Stomatologie pentru copii':'Детская стоматология','Chirurgie dentară':'Хирургическая стоматология','Estetică dentară':'Эстетическая стоматология','Radiologie dentară':'Рентгенологические исследования','Restaurări dentare':'Реставрация зубов','Stomatologie pediatrică':'Детская стоматология','Implantologie':'Имплантология'
};

// Full shared demonstration catalogue used by the original EMAL concept.
window.CLINIC_ALL_SERVICES = [
  {id:'exam',name:'Consultație inițială',ru:'Первичный осмотр'},
  {id:'xray',name:'Investigații radiologice',ru:'Рентгенологические исследования'},
  {id:'caries',name:'Tratamentul cariilor',ru:'Лечение кариеса'},
  {id:'root',name:'Tratamentul pulpitei și periodontitei',ru:'Лечение пульпита и периодонтита'},
  {id:'restoration',name:'Restaurare estetică',ru:'Эстетическая реставрация'},
  {id:'cleaning',name:'Igienizare profesională',ru:'Профессиональная чистка зубов'},
  {id:'fluoride',name:'Fluorizare și remineralizare',ru:'Фторирование и реминерализация'},
  {id:'extraction',name:'Extracții dentare',ru:'Удаление зубов'},
  {id:'preservation',name:'Intervenții pentru păstrarea dinților',ru:'Зубосохраняющие операции'},
  {id:'implant',name:'Implant dentar',ru:'Имплантация'},
  {id:'bone',name:'Adiție osoasă',ru:'Костная пластика'},
  {id:'crowns',name:'Coroane și punți dentare',ru:'Установка коронок и мостовидных протезов'},
  {id:'dentures',name:'Proteze mobile și mobilizabile',ru:'Установка съёмных и условно-съёмных протезов'},
  {id:'veneers',name:'Fațete dentare',ru:'Установка виниров'},
  {id:'gums',name:'Tratamentul afecțiunilor gingivale',ru:'Лечение заболеваний дёсен'},
  {id:'vector',name:'Terapie Vector',ru:'Вектор-терапия'},
  {id:'braces',name:'Corectarea mușcăturii și alinierea dinților',ru:'Исправление прикуса и ровности зубов'}
];

