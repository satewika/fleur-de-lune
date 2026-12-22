/* Fleur de Lune: catalogue data (design concept). Prices are in Rupiah.
   ref:1 = price seen on public pages (22 Dec 2026): rose local Rp15,000-35,000 (mid used), lily ~Rp108,000, sunflower ~Rp80,000,
   baby's breath ~Rp55,000, caspia ~Rp45,000. Everything else is a SAMPLE price. Meanings/seasons/vase life are general guidance. */
const COLORS={red:'#D63B3B',pink:'#EE8FB0',white:'#F2F0EA',yellow:'#F2C335',orange:'#EE8A2E',purple:'#8D6BC4',green:'#5E8B5A'};
const OCC=[['graduation','Graduation'],['dinner','Dinner'],['anniversary','Anniversary'],['birthday','Birthday']];
const BUDGETS=[100000,200000,350000,600000];
const MOODS=[
 {id:'blush',name:'Soft blush',colors:['pink','white'],sw:['#F7D6DF','#EE8FB0','#FFF4F1']},
 {id:'berry',name:'Berry & orchid',colors:['pink','purple'],sw:['#6E2A45','#D98CA0','#8D6BC4']},
 {id:'glow',name:'Peach glow',colors:['pink','orange','yellow'],sw:['#F7D6DF','#EE8A2E','#F2C335']},
 {id:'lilac',name:'Lilac calm',colors:['purple','white','pink'],sw:['#8D6BC4','#C9B8E8','#FFF4F1']},
 {id:'fresh',name:'Fresh white & green',colors:['white','green'],sw:['#FFF4F1','#5E8B5A','#B9CBB0']}
];
const FLOWERS=[
 {id:'rose',name:'Rose',role:'main',price:25000,ref:1,size:96,occ:['anniversary','birthday','thanks','justbecause'],photos:[['rose-1','red'],['rose-3','red'],['pink-rose-2','pink'],['pink-rose-5','pink'],['pink-rose-4','white']],
  meaning:'Love and appreciation. Red says "I love you", pink says "thank you".',season:'Year-round, best in spring and early summer',vase:'7 to 10 days',pairs:['spray-rose','baby-s-breath','eucalyptus','lisianthus','ranunculus','ruscus']},
 {id:'spray-rose',name:'Spray rose',role:'filler',price:20000,ref:0,size:72,occ:['anniversary','justbecause','thanks','birthday'],photos:[['pink-rose-1','pink'],['pink-rose-3','pink'],['pink-rose-4','white']],
  meaning:'Gentle affection and friendship.',season:'Year-round',vase:'7 to 10 days',pairs:['rose','lisianthus','baby-s-breath','eucalyptus','peony','caspia']},
 {id:'tulip',name:'Tulip',role:'main',price:35000,ref:0,size:84,occ:['thanks','getwell','justbecause','graduation'],photos:[['tulip-1','orange'],['tulip-2','pink'],['tulip-3','white'],['tulip-4','white']],
  meaning:'Cheerful thoughts and perfect love.',season:'Winter to spring',vase:'5 to 7 days. Stems keep growing toward the light.',pairs:['ranunculus','lisianthus','eucalyptus','daisy','spray-rose']},
 {id:'lily',name:'Lily',role:'main',price:108000,ref:1,size:118,occ:['anniversary','birthday','graduation'],photos:[['lily-4','red'],['lily-5','orange'],['lily-6','pink']],
  meaning:'Admiration and celebration. Strongly scented.',season:'Summer, available most of the year',vase:'7 to 14 days. Snip off the pollen anthers to avoid stains.',pairs:['rose','eucalyptus','baby-s-breath','ruscus','statice']},
 {id:'gerbera',name:'Gerbera',role:'main',price:15000,ref:0,size:96,occ:['birthday','getwell','graduation','justbecause'],photos:[['gerbera-1','pink'],['gerbera-5','orange'],['gerbera-6','yellow'],['gerbera-7','red'],['gerbera-8','red']],
  meaning:'Cheerfulness and innocence.',season:'Year-round',vase:'5 to 7 days',pairs:['daisy','thumbelina','baby-s-breath','eucalyptus','ruscus']},
 {id:'sunflower',name:'Sunflower',role:'main',price:80000,ref:1,size:112,occ:['birthday','getwell','graduation','justbecause'],photos:[['sunflower-1','yellow'],['sunflower-3','yellow']],
  meaning:'Warmth, loyalty and admiration.',season:'Summer',vase:'5 to 7 days',pairs:['daisy','thumbelina','statice','eucalyptus','ruscus','baby-s-breath']},
 {id:'carnation',name:'Carnation',role:'main',price:8000,ref:0,size:84,occ:['thanks','birthday','getwell','justbecause'],photos:[['carnation-4','red'],['carnation-3','red'],['carnation-5','pink'],['carnation-6','white']],
  meaning:'Admiration. Pink for gratitude, red for deep love.',season:'Year-round',vase:'10 to 14 days, one of the longest lasting',pairs:['baby-s-breath','ruscus','statice','spray-rose','eucalyptus']},
 {id:'ranunculus',name:'Ranunculus',role:'main',price:40000,ref:0,size:88,occ:['birthday','thanks','anniversary','justbecause'],photos:[['ranunculus-3','yellow'],['ranunculus-4','red'],['ranunculus-5','orange'],['ranunculus-6','red'],['ranunculus-7','pink']],
  meaning:'Charm and radiance.',season:'Late winter to spring',vase:'5 to 7 days',pairs:['tulip','rose','lisianthus','eucalyptus','baby-s-breath']},
 {id:'peony',name:'Peony',role:'main',price:90000,ref:0,size:112,occ:['anniversary','justbecause','thanks'],photos:[['peony-1','pink'],['peony-3','pink'],['peony-5','pink']],
  meaning:'Romance, prosperity and a happy marriage.',season:'Late spring, a short season',vase:'5 to 7 days',pairs:['rose','spray-rose','lisianthus','ranunculus','eucalyptus','ruscus','caspia']},
 {id:'hydrangea',name:'Hydrangea',role:'main',price:60000,ref:0,size:120,occ:['thanks','justbecause','anniversary'],photos:[['hydrangea-1','purple']],
  meaning:'Heartfelt gratitude.',season:'Summer to autumn',vase:'4 to 7 days. Keep it well watered.',pairs:['rose','eucalyptus','baby-s-breath','lisianthus']},
 {id:'lisianthus',name:'Lisianthus',role:'main',price:25000,ref:0,size:82,occ:['thanks','graduation','anniversary','justbecause'],photos:[['lisianthus-4','white'],['lisianthus-5','purple'],['lisianthus-7','pink']],
  meaning:'Appreciation and lasting bonds.',season:'Summer, available most of the year',vase:'10 to 14 days',pairs:['rose','spray-rose','ranunculus','tulip','eucalyptus','baby-s-breath','statice']},
 {id:'chrysanthemum',name:'Chrysanthemum',role:'main',price:12000,ref:0,size:96,occ:['getwell','birthday','thanks','graduation'],photos:[['chrysanthemum-1','white'],['chrysanthemum-2','white'],['chrysanthemum-3','pink'],['chrysanthemum-4','yellow']],
  meaning:'Cheer and long life in many Asian cultures.',season:'Autumn, year-round from greenhouses',vase:'14 days or more',pairs:['daisy','statice','ruscus','baby-s-breath','eucalyptus']},
 {id:'orchid',name:'Orchid',role:'main',price:45000,ref:0,size:92,occ:['anniversary','graduation','thanks'],photos:[['orchid-1','pink'],['orchid-2','purple'],['orchid-3','white'],['orchid-4','yellow'],['orchid-6','purple']],
  meaning:'Luxury, strength and refined beauty.',season:'Year-round',vase:'10 to 14 days',pairs:['rose','ruscus','eucalyptus','caspia']},
 {id:'daisy',name:'Daisy',role:'filler',price:8000,ref:0,size:66,occ:['birthday','getwell','justbecause','thanks'],photos:[['daisy-1','white'],['daisy-2','white'],['daisy-3','white'],['daisy-4','white']],
  meaning:'Innocence and fresh starts.',season:'Spring to summer',vase:'5 to 7 days',pairs:['sunflower','gerbera','chrysanthemum','baby-s-breath','eucalyptus','tulip']},
 {id:'thumbelina',name:'Thumbelina',role:'filler',price:10000,ref:0,size:68,occ:['birthday','getwell','graduation','justbecause'],photos:[['thumbelina-3','pink'],['thumbelina-2','orange'],['thumbelina-4','red'],['thumbelina-5','red']],
  meaning:'Lasting friendship. Thumbelina is a dwarf zinnia; the photos show zinnias.',season:'Summer',vase:'5 to 7 days',pairs:['sunflower','gerbera','daisy','ruscus','eucalyptus']},
 {id:'baby-s-breath',name:"Baby's breath",role:'filler',price:55000,ref:1,size:135,occ:['anniversary','birthday','graduation','thanks','justbecause'],photos:[['baby-s-breath-1','white']],
  meaning:'Everlasting love and purity.',season:'Year-round',vase:'7 to 10 days. Dries beautifully.',pairs:['rose','lisianthus','carnation','ranunculus','lily','gerbera','hydrangea']},
 {id:'statice',name:'Statice',role:'filler',price:10000,ref:0,size:104,occ:['graduation','thanks','getwell'],photos:[['statice-2','purple'],['statice-3','white']],
  meaning:'Remembrance and lasting memories.',season:'Summer, dries well',vase:'10 to 14 days',pairs:['sunflower','lily','carnation','chrysanthemum','lisianthus']},
 {id:'caspia',name:'Caspia',role:'filler',price:45000,ref:1,size:112,occ:['anniversary','justbecause'],photos:[['caspia-1','white']],
  meaning:'Gentle charm.',season:'Year-round',vase:'10 to 14 days. Dries well.',pairs:['rose','spray-rose','orchid','peony','lisianthus']},
 {id:'eucalyptus',name:'Eucalyptus',role:'green',price:12000,ref:0,size:150,occ:['birthday','graduation','anniversary','thanks','getwell','justbecause'],photos:[['eucalyptus-1','green'],['eucalyptus-2','green']],
  meaning:'Protection and healing. Fresh, clean scent.',season:'Year-round',vase:'7 to 14 days',pairs:['rose','tulip','lily','peony','ranunculus','lisianthus','gerbera','sunflower','orchid','hydrangea','carnation','chrysanthemum','daisy','spray-rose']},
 {id:'ruscus',name:'Ruscus',role:'green',price:10000,ref:0,size:150,occ:['anniversary','getwell','birthday','thanks'],photos:[['ruscus-2','green']],
  meaning:'Quiet strength.',season:'Year-round',vase:'14 days or more',pairs:['lily','orchid','carnation','sunflower','gerbera','rose','peony','chrysanthemum','thumbelina']}
];
const WRAPS=[
 {id:'blush',name:'Blush',base:'#F7D6DF',tex:.2,ink:'#c98a96'},
 {id:'cream',name:'Soft cream',base:'#FFF4F1',tex:.2,ink:'#d8b9ad'},
 {id:'rose',name:'Dusty rose',base:'#D98CA0',tex:.2,ink:'#a8587a'},
 {id:'berry',name:'Deep berry',base:'#6E2A45',tex:.18,ink:'#d98ca0'},
 {id:'kraft',name:'Kraft',base:'#C9A173',tex:.9,ink:'#7a5a38'}
];
const RIBBONS=[
 {id:'berry',name:'Berry',c:'#6E2A45',t:'#F7D6DF'},{id:'rose',name:'Dusty rose',c:'#D98CA0',t:'#4a1830'},
 {id:'blush',name:'Blush',c:'#F7D6DF',t:'#6E2A45'},{id:'cream',name:'Cream',c:'#FFF4F1',t:'#6E2A45'},{id:'mauve',name:'Mauve',c:'#A8587A',t:'#FFF4F1'}
];
/* sample fees */
const FEES={wrap:15000,ribbon:8000,card:5000,styling:10000};
const CARD_MSGS={graduation:'So proud of you. Congratulations, graduate!',dinner:'Thank you for a lovely evening.',anniversary:'Happy anniversary. Still choosing you, every day.',birthday:'Happy birthday! Wishing you a day as soft and bright as these flowers.'};
const TYPES=[{id:'hand',name:'Hand bouquet',max:40},{id:'mini',name:'Mini bouquet',max:7}];
/* Ready-made tray: Medium stems [flower, colour, qty]. Mini = x0.4, Large = x2 */
const READY=[
 {id:'cap-blush',name:'Cap & Blush',occ:'graduation',mood:'blush',wrap:'blush',ribbon:'berry',items:[['ranunculus','pink',3],['lisianthus','pink',3],['waxflower','white',2],['silver-dollar','green',2]]},
 {id:'lilac-day',name:'Lilac Day',occ:'graduation',mood:'lilac',wrap:'cream',ribbon:'mauve',items:[['dahlia','pink',3],['lisianthus','purple',3],['bunny-tail','cream',2],['baby-blue','green',3]]},
 {id:'candlelight',name:'Candlelight',occ:'dinner',mood:'blush',wrap:'cream',ribbon:'rose',items:[['anthurium','pink',3],['stock','pink',2],['waxflower','white',2],['silver-dollar','green',2]]},
 {id:'berry-table',name:'Berry Table',occ:'dinner',mood:'berry',wrap:'berry',ribbon:'blush',items:[['dahlia','pink',4],['snapdragon','pink',2],['stock','pink',2],['bunny-tail','cream',2],['baby-blue','green',2]]},
 {id:'forever-blush',name:'Forever Blush',occ:'anniversary',mood:'blush',wrap:'blush',ribbon:'cream',items:[['rose','pink',5],['lisianthus','pink',2],['waxflower','white',2],['ruscus','green',3]]},
 {id:'rose-garden',name:'Rose Garden',occ:'anniversary',mood:'blush',wrap:'rose',ribbon:'cream',items:[['ranunculus','pink',3],['sweet-pea','purple',3],['waxflower','white',2],['silver-dollar','green',3]]},
 {id:'pink-pop',name:'Pink Pop',occ:'birthday',mood:'glow',wrap:'kraft',ribbon:'rose',items:[['dahlia','pink',3],['gerbera','pink',3],['alstroemeria','orange',2],['bunny-tail','cream',2],['ruscus','green',2]]},
 {id:'peach-glow',name:'Peach Glow',occ:'birthday',mood:'glow',wrap:'blush',ribbon:'berry',items:[['ranunculus','pink',3],['freesia','yellow',3],['carnation','pink',3],['eucalyptus','green',3]]}
];
const SIZES=[{id:'mini',name:'Mini',k:.4},{id:'medium',name:'Medium',k:1},{id:'large',name:'Large',k:2}];
/* Hero: one big flower at a time */
const HERO=[
 {id:'peony',photo:'peony-5',latin:'Paeonia lactiflora',family:'Paeoniaceae',origin:'East Asia'},
 {id:'rose',photo:'pink-rose-2',latin:'Rosa × hybrida',family:'Rosaceae',origin:'Garden hybrid, ancestors from Asia and Europe'},
 {id:'gerbera',photo:'gerbera-1',latin:'Gerbera jamesonii',family:'Asteraceae',origin:'Southern Africa'},
 {id:'ranunculus',photo:'ranunculus-7',latin:'Ranunculus asiaticus',family:'Ranunculaceae',origin:'Eastern Mediterranean'},
 {id:'orchid',photo:'orchid-1',latin:'Phalaenopsis',family:'Orchidaceae',origin:'Southeast Asia'},
 {id:'lisianthus',photo:'lisianthus-7',latin:'Eustoma grandiflorum',family:'Gentianaceae',origin:'Southern USA and Mexico'}
];
/* Inspiration photos (Pexels, plus three replacements from Wikimedia Commons). Inspiration only. */
const INSPO=[
 {
  "file": "assets/inspo/graduation-1.jpg",
  "occ": "graduation",
  "license": "Pexels License",
  "source": "https://www.pexels.com/photo/graduation-bouquet-with-pink-roses-and-message-33226870/",
  "author": "Pexels contributor (named on the source page)",
  "replaced": false
 },
 {
  "file": "assets/inspo/graduation-2.jpg",
  "occ": "graduation",
  "license": "Pexels License",
  "source": "https://www.pexels.com/photo/beautiful-graduate-with-bouquet-celebrating-32992320/",
  "author": "Pexels contributor (named on the source page)",
  "replaced": false
 },
 {
  "file": "assets/inspo/graduation-3.jpg",
  "occ": "graduation",
  "license": "Pexels License",
  "source": "https://www.pexels.com/photo/graduate-taking-selfie-with-bouquet-of-flowers-32328002/",
  "author": "Pexels contributor (named on the source page)",
  "replaced": false
 },
 {
  "file": "assets/inspo/dinner-1.jpg",
  "occ": "dinner",
  "license": "Pexels License",
  "source": "https://www.pexels.com/photo/tulips-on-table-and-couple-hands-holding-glasses-of-champagne-15198293/",
  "author": "Pexels contributor (named on the source page)",
  "replaced": false
 },
 {
  "file": "assets/inspo/dinner-2.jpg",
  "occ": "dinner",
  "license": "CC BY-SA 3.0",
  "source": "https://commons.wikimedia.org/wiki/File:Bany_De_Primavera_(35441292).jpeg",
  "author": "Anna Valentí",
  "replaced": true
 },
 {
  "file": "assets/inspo/dinner-3.jpg",
  "occ": "dinner",
  "license": "Pexels License",
  "source": "https://www.pexels.com/photo/smiling-couple-having-date-in-restaurant-with-bouquet-and-food-6248868/",
  "author": "Pexels contributor (named on the source page)",
  "replaced": false
 },
 {
  "file": "assets/inspo/anniversary-1.jpg",
  "occ": "anniversary",
  "license": "Pexels License",
  "source": "https://www.pexels.com/photo/elegant-pink-rose-bouquet-in-soft-light-36117537/",
  "author": "Pexels contributor (named on the source page)",
  "replaced": false
 },
 {
  "file": "assets/inspo/anniversary-2.jpg",
  "occ": "anniversary",
  "license": "CC BY-SA 3.0",
  "source": "https://commons.wikimedia.org/wiki/File:Asim%2BSilke_138.jpg",
  "author": "Meh",
  "replaced": true
 },
 {
  "file": "assets/inspo/anniversary-3.jpg",
  "occ": "anniversary",
  "license": "Pexels License",
  "source": "https://www.pexels.com/photo/close-up-shot-of-a-pink-roses-bouquet-8305326/",
  "author": "Pexels contributor (named on the source page)",
  "replaced": false
 },
 {
  "file": "assets/inspo/birthday-1.jpg",
  "occ": "birthday",
  "license": "Pexels License",
  "source": "https://www.pexels.com/photo/woman-celebrating-28th-birthday-with-pink-roses-28883124/",
  "author": "Pexels contributor (named on the source page)",
  "replaced": false
 },
 {
  "file": "assets/inspo/birthday-2.jpg",
  "occ": "birthday",
  "license": "CC BY-SA 3.0",
  "source": "https://commons.wikimedia.org/wiki/File:Blumenstr%C3%A4u%C3%9Fe_mit_Rosen_und_Gerbera_August_2012.JPG",
  "author": "4028mdk09",
  "replaced": true
 },
 {
  "file": "assets/inspo/birthday-3.jpg",
  "occ": "birthday",
  "license": "Pexels License",
  "source": "https://www.pexels.com/photo/elegant-pink-and-white-floral-bouquet-close-up-34474071/",
  "author": "Pexels contributor (named on the source page)",
  "replaced": false
 }
];

/* ---------- Fresh vs artificial ---------- */
const KINDS=[{id:'fresh',name:'Fresh'},{id:'art',name:'Artificial'}];
const KIND_NOTE={fresh:'Fresh flowers last days and vary by season.',art:'Artificial stems last long and have no scent.'};
const NAMED={red:'#D63B3B',pink:'#EE8FB0',white:'#F4F1EA',cream:'#F5E6C4',yellow:'#F2C335',peach:'#F7B89B',orange:'#EE8A2E',lavender:'#B9A0DC',lilac:'#C8A2E8',purple:'#8D6BC4',blue:'#4F7FD8',black:'#2B2428',sage:'#A7BC9C',gold:'#D4AF37',green:'#5E8B5A'};
const FAMILY={red:'red',pink:'pink',peach:'pink',white:'white',cream:'white',yellow:'yellow',gold:'yellow',orange:'orange',lavender:'purple',lilac:'purple',purple:'purple',blue:'purple',black:'purple',sage:'green',green:'green'};
/* Natural (fresh) colour range per flower, from general florist knowledge. A colour without its own photo is shown as a "colour preview". */
const FRESH_RANGE={
 'rose':['red','pink','white','cream','yellow','peach','orange','lavender'],
 'spray-rose':['pink','white','cream','peach','yellow','orange'],
 'tulip':['red','pink','white','cream','yellow','orange','purple'],
 'lily':['white','pink','orange','yellow','red'],
 'gerbera':['red','pink','orange','yellow','white','peach'],
 'sunflower':['yellow','orange'],
 'carnation':['red','pink','white','cream','yellow','orange','purple'],
 'ranunculus':['yellow','red','orange','pink','white','peach','cream'],
 'peony':['pink','white','red','cream','peach'],
 'hydrangea':['blue','purple','pink','white'],
 'lisianthus':['white','pink','purple','lavender','cream','green'],
 'chrysanthemum':['white','yellow','pink','orange','red','green','lavender'],
 'orchid':['white','pink','purple','yellow'],
 'daisy':['white','yellow','pink'],
 'thumbelina':['red','pink','orange','yellow','white','purple'],
 "baby-s-breath":['white','pink','blue'],
 'statice':['purple','white','pink','yellow'],
 'caspia':['lavender','white'],
 'eucalyptus':['green'],'ruscus':['green']
};
/* Fresh colours that are normally dyed or tinted in the trade */
const FRESH_DYED={"baby-s-breath":['pink','blue']};
const ART_FLOWER=['red','pink','peach','orange','yellow','gold','cream','white','lavender','lilac','purple','blue','sage','black'];
const ART_GREEN=['green','sage','gold','cream','white','blue'];
/* Separate SAMPLE prices for artificial stems (Rupiah) */
const ART_PRICE={'rose':18000,'spray-rose':15000,'tulip':22000,'lily':35000,'gerbera':12000,'sunflower':25000,'carnation':7000,'ranunculus':20000,'peony':30000,'hydrangea':35000,'lisianthus':18000,'chrysanthemum':9000,'orchid':30000,'daisy':6000,'thumbelina':7000,"baby-s-breath":14000,'statice':8000,'caspia':12000,'eucalyptus':12000,'ruscus':9000};
/* Note styles */
const NOTE_FONTS=[
 {id:'hand',name:'Handwritten',fam:"'Bradley Hand','Segoe Script','Snell Roundhand','Lucida Handwriting','Comic Sans MS',cursive",size:13,style:'normal'},
 {id:'script',name:'Script',fam:"'Snell Roundhand','Apple Chancery','Brush Script MT','Segoe Script',cursive",size:14.5,style:'normal'},
 {id:'serif',name:'Serif italic',fam:"'Iowan Old Style','Palatino Linotype',Palatino,Georgia,serif",size:12.5,style:'italic'}
];
const NOTE_PAPERS=['#FFFDF8','#F7D6DF','#FFFFFF','#E9DDF5','#FBE9EF'];
const NOTE_INKS=['#26366B','#6E2A45','#2B1620','#A8456A','#FFFFFF'];

/* ---------- more flowers (perbaikan-4) ---------- */
FLOWERS.push({"id": "dahlia", "name": "Dahlia", "role": "main", "tier": "focal", "price": 35000, "size": 105, "occ": ["anniversary", "birthday", "dinner"], "photos": [["dahlia-2", "pink"], ["dahlia-3", "orange"]], "meaning": "Elegance, dignity and lasting commitment.", "season": "Summer to autumn", "vase": "5 to 7 days", "pairs": ["rose", "peony", "ranunculus", "lisianthus", "eucalyptus", "baby-s-breath", "silver-dollar"], "a": 10, "hw": 40, "hh": 40, "cy": 0});
FLOWERS.push({"id": "anemone", "name": "Anemone", "role": "main", "tier": "focal", "price": 30000, "size": 96, "occ": ["anniversary", "dinner", "graduation"], "photos": [["anemone-1", "red"], ["anemone-4", "purple"]], "meaning": "Anticipation and fragile beauty.", "season": "Winter to spring", "vase": "4 to 6 days", "pairs": ["ranunculus", "tulip", "eucalyptus", "baby-s-breath", "silver-dollar"], "a": 10, "hw": 40, "hh": 40, "cy": 0});
FLOWERS.push({"id": "calla-lily", "name": "Calla lily", "role": "main", "tier": "focal", "price": 45000, "size": 118, "occ": ["anniversary", "dinner", "graduation"], "photos": [["calla-lily-1", "white"]], "meaning": "Elegance and purity.", "season": "Spring to summer", "vase": "7 to 10 days", "pairs": ["rose", "orchid", "eucalyptus", "baby-s-breath", "ruscus", "silver-dollar"], "a": 10, "hw": 40, "hh": 40, "cy": 0});
FLOWERS.push({"id": "protea", "name": "Protea", "role": "main", "tier": "focal", "price": 120000, "size": 120, "occ": ["anniversary", "dinner", "graduation"], "photos": [["protea-1", "pink"], ["protea-2", "pink"], ["protea-3", "pink"]], "meaning": "Courage and transformation.", "season": "Year-round", "vase": "10 to 14 days. Also dries well.", "pairs": ["eucalyptus", "ruscus", "silver-dollar", "baby-blue", "bunny-tail"], "a": 10, "hw": 40, "hh": 40, "cy": 0});
FLOWERS.push({"id": "anthurium", "name": "Anthurium", "role": "main", "tier": "focal", "price": 60000, "size": 108, "occ": ["anniversary", "dinner", "birthday"], "photos": [["anthurium-1", "red"], ["anthurium-3", "pink"], ["anthurium-4", "red"]], "meaning": "Hospitality and warmth.", "season": "Year-round", "vase": "14 days or more", "pairs": ["orchid", "ruscus", "eucalyptus", "silver-dollar", "baby-s-breath"], "a": 10, "hw": 40, "hh": 40, "cy": 0});
FLOWERS.push({"id": "alstroemeria", "name": "Alstroemeria", "role": "main", "tier": "secondary", "price": 12000, "size": 84, "occ": ["birthday", "graduation", "dinner"], "photos": [["alstroemeria-1", "orange"], ["alstroemeria-3", "yellow"]], "meaning": "Devoted friendship.", "season": "Year-round", "vase": "10 to 14 days", "pairs": ["rose", "carnation", "gerbera", "eucalyptus", "baby-s-breath", "ruscus", "waxflower"], "a": 10, "hw": 40, "hh": 40, "cy": 0});
FLOWERS.push({"id": "freesia", "name": "Freesia", "role": "main", "tier": "secondary", "price": 15000, "size": 84, "occ": ["anniversary", "dinner", "birthday"], "photos": [["freesia-1", "white"], ["freesia-2", "yellow"]], "meaning": "Innocence and thoughtfulness. Sweetly scented.", "season": "Winter to spring", "vase": "5 to 7 days", "pairs": ["tulip", "ranunculus", "rose", "eucalyptus", "waxflower", "baby-s-breath"], "a": 10, "hw": 40, "hh": 40, "cy": 0});
FLOWERS.push({"id": "iris", "name": "Iris", "role": "main", "tier": "secondary", "price": 25000, "size": 92, "occ": ["graduation", "dinner", "anniversary"], "photos": [["iris-1", "purple"], ["iris-3", "peach"]], "meaning": "Faith and hope.", "season": "Spring", "vase": "4 to 6 days", "pairs": ["tulip", "ranunculus", "eucalyptus", "silver-dollar", "baby-s-breath"], "a": 10, "hw": 40, "hh": 40, "cy": 0});
FLOWERS.push({"id": "aster", "name": "Aster", "role": "main", "tier": "secondary", "price": 12000, "size": 80, "occ": ["birthday", "graduation"], "photos": [["aster-3", "purple"]], "meaning": "Patience and love.", "season": "Late summer to autumn", "vase": "7 to 10 days", "pairs": ["dahlia", "sunflower", "daisy", "eucalyptus", "statice", "baby-s-breath"], "a": 10, "hw": 40, "hh": 40, "cy": 0});
FLOWERS.push({"id": "snapdragon", "name": "Snapdragon", "role": "main", "tier": "secondary", "price": 15000, "size": 88, "occ": ["birthday", "graduation", "dinner"], "photos": [["snapdragon-1", "pink"]], "meaning": "Grace and strength.", "season": "Spring to autumn", "vase": "7 to 10 days", "pairs": ["rose", "dahlia", "lisianthus", "eucalyptus", "baby-s-breath", "ruscus"], "a": 10, "hw": 40, "hh": 40, "cy": 0});
FLOWERS.push({"id": "delphinium", "name": "Delphinium", "role": "main", "tier": "secondary", "price": 25000, "size": 92, "occ": ["graduation", "anniversary", "dinner"], "photos": [["delphinium-2", "blue"]], "meaning": "An open heart and positivity.", "season": "Early summer", "vase": "5 to 7 days", "pairs": ["rose", "lisianthus", "peony", "eucalyptus", "baby-s-breath"], "a": 10, "hw": 40, "hh": 40, "cy": 0});
FLOWERS.push({"id": "stock", "name": "Stock (matthiola)", "role": "main", "tier": "secondary", "price": 18000, "size": 84, "occ": ["anniversary", "dinner", "birthday"], "photos": [["stock-3", "pink"]], "meaning": "Lasting beauty. Spicy, sweet scent.", "season": "Spring", "vase": "7 to 10 days", "pairs": ["rose", "dahlia", "lisianthus", "eucalyptus", "baby-s-breath", "ruscus"], "a": 10, "hw": 40, "hh": 40, "cy": 0});
FLOWERS.push({"id": "sweet-pea", "name": "Sweet pea", "role": "main", "tier": "secondary", "price": 14000, "size": 84, "occ": ["birthday", "dinner", "graduation"], "photos": [["sweet-pea-3", "purple"], ["sweet-pea-4", "purple"]], "meaning": "Delicate pleasure and thanks.", "season": "Spring to early summer", "vase": "3 to 5 days", "pairs": ["rose", "ranunculus", "lisianthus", "eucalyptus", "baby-s-breath", "waxflower"], "a": 10, "hw": 40, "hh": 40, "cy": 0});
FLOWERS.push({"id": "waxflower", "name": "Waxflower", "role": "filler", "tier": "filler", "price": 20000, "size": 110, "occ": ["anniversary", "dinner", "graduation", "birthday"], "photos": [["waxflower-1", "white"]], "meaning": "Lasting love.", "season": "Winter to spring", "vase": "10 to 14 days", "pairs": ["rose", "dahlia", "lisianthus", "peony", "ranunculus", "eucalyptus"], "a": 10, "hw": 40, "hh": 40, "cy": 0});
FLOWERS.push({"id": "bunny-tail", "name": "Bunny tail", "role": "filler", "tier": "filler", "price": 12000, "size": 80, "occ": ["birthday", "dinner", "graduation"], "photos": [["bunny-tail-3", "cream"], ["bunny-tail-4", "cream"]], "meaning": "Playfulness and gentle charm.", "season": "Year-round, dries well", "vase": "14 days or more", "pairs": ["dahlia", "gerbera", "protea", "eucalyptus", "daisy", "anthurium"], "a": 10, "hw": 40, "hh": 40, "cy": 0});
FLOWERS.push({"id": "silver-dollar", "name": "Silver dollar eucalyptus", "role": "green", "tier": "green", "price": 15000, "size": 140, "occ": ["anniversary", "dinner", "graduation", "birthday"], "photos": [["silver-dollar-2", "green"]], "meaning": "Calm and renewal. Fresh scent.", "season": "Year-round", "vase": "7 to 14 days", "pairs": ["rose", "dahlia", "ranunculus", "peony", "iris", "protea", "anemone", "calla-lily"], "a": 10, "hw": 40, "hh": 40, "cy": 0});
FLOWERS.push({"id": "baby-blue", "name": "Baby blue eucalyptus", "role": "green", "tier": "green", "price": 15000, "size": 140, "occ": ["anniversary", "dinner", "graduation", "birthday"], "photos": [["baby-blue-3", "green"]], "meaning": "Calm and renewal. Fresh scent.", "season": "Year-round", "vase": "7 to 14 days", "pairs": ["rose", "dahlia", "protea", "lisianthus", "stock", "snapdragon", "sweet-pea"], "a": 10, "hw": 40, "hh": 40, "cy": 0});
Object.assign(FRESH_RANGE,{"dahlia": ["red", "pink", "orange", "yellow", "white", "purple", "peach", "cream"], "anemone": ["red", "white", "purple", "pink"], "calla-lily": ["white", "cream", "yellow", "pink", "purple", "orange"], "protea": ["pink", "white", "red", "cream"], "anthurium": ["red", "pink", "white", "orange", "green"], "alstroemeria": ["orange", "yellow", "pink", "white", "red", "purple", "peach"], "freesia": ["white", "yellow", "pink", "purple", "orange", "red"], "iris": ["purple", "blue", "white", "yellow", "peach"], "aster": ["purple", "pink", "white", "red", "lavender"], "snapdragon": ["pink", "white", "yellow", "red", "orange", "peach", "purple"], "delphinium": ["blue", "purple", "white", "pink", "lavender"], "stock": ["pink", "white", "purple", "cream", "yellow", "red"], "sweet-pea": ["purple", "pink", "white", "red", "lavender", "peach"], "waxflower": ["white", "pink", "purple"], "bunny-tail": ["cream", "white", "pink"], "silver-dollar": ["green"], "baby-blue": ["green"]});
FRESH_DYED['bunny-tail']=['pink'];
Object.assign(ART_PRICE,{"dahlia": 28000, "anemone": 24000, "calla-lily": 38000, "protea": 90000, "anthurium": 45000, "alstroemeria": 9000, "freesia": 12000, "iris": 20000, "aster": 9000, "snapdragon": 12000, "delphinium": 20000, "stock": 14000, "sweet-pea": 11000, "waxflower": 15000, "bunny-tail": 9000, "silver-dollar": 12000, "baby-blue": 12000});
/* tiers: Focal (large blooms), Secondary, Filler, Greenery */
const TIERS=[['focal','Focal'],['secondary','Secondary'],['filler','Filler'],['green','Greenery']];
const TIER_OF={rose:'focal',peony:'focal',ranunculus:'focal',hydrangea:'focal',sunflower:'focal',lily:'focal',orchid:'focal','spray-rose':'secondary',carnation:'secondary',lisianthus:'secondary',tulip:'secondary',gerbera:'secondary',chrysanthemum:'secondary','baby-s-breath':'filler',caspia:'filler',statice:'filler',daisy:'filler',thumbelina:'filler',eucalyptus:'green',ruscus:'green'};
FLOWERS.forEach(f=>{if(!f.tier)f.tier=TIER_OF[f.id]||(f.role==='main'?'secondary':f.role)});
['rose','spray-rose','tulip','ranunculus','peony','orchid','lisianthus','hydrangea','baby-s-breath','caspia','statice','eucalyptus','ruscus','carnation','gerbera','chrysanthemum','lily'].forEach(id=>{const f=FLOWERS.find(x=>x.id===id);if(f&&!f.occ.includes('dinner'))f.occ.push('dinner')});
