const projects = [
    {title: 'AGENCE PREMIUM', subTitle:'Web application for recruitment agency management', media: 'video', mediaName:'AgencePremium.mp4', 
        description: 'Web application developed for Agence Premium, a company specialized in staff recruitment for businesses and individuals. <br /> The goal was to digitize and automate the entire recruitment process, from client request to invoicing', 
        gallery:['AgencePremium_4.webp', 'AgencePremium_5.webp', 'AgencePremium_6.webp', 'AgencePremium_7.webp','AgencePremium.webp','AgencePremium_1.webp', 'AgencePremium_2.webp'],
        objectives:[], 
        contributions:["Management of recruitment requests based on clients' specific needs", "Detailed tracking of candidate profiles with status, history, and attached documents", "Automatic generation of personalized quotes, contracts, and invoices","Sending of quotes, invoices, contracts, and candidate profiles via WhatsApp API","On-the-fly PDF generation for documents to be sent","Generation of a dynamic image sheet to visually and professionally present a candidate","Internal messaging system between team members","Each user can save and configure their own WhatsApp number","Smooth interface for managing clients, positions, offers, and employees","Dynamic tables and filters with custom sorting, search, and pagination"], 
        technologies: ["Laravel 10","PHP 8.1","Sanctum","GuzzleHTTP","DOMPDF","Browsershot","InfyOm Generator","Bootstrap 5.3.2","JavaScript","jQuery","Select2","DataTables","jsDelivr","Font Awesome","ExtJS","reCAPTCHA","HTTP/3"], 
        addedValue:''
    },
    {title: 'SAINT GOBAIN', subTitle:'Internal Digital HR Application (Web App)', media: 'video', mediaName:'SG_Employee.mp4',
        description: 'Development of a comprehensive web platform for the international group Saint-Gobain, designed to digitize internal HR processes for the company’s employees in Morocco. This project was deployed in a secure, multisite environment, compliant with the requirements of a large industrial group.', 
        gallery:['SaintGobain.webp','SaintGobain_8.webp', 'SaintGobain_9.webp','SaintGobain_10.webp','SaintGobain_6.webp','SaintGobain_1.webp','SaintGobain_2.webp','SaintGobain_3.webp','SaintGobain_4.webp','SaintGobain_5.webp'],
        objectives:['Digitize the HR service to enable hundreds of employees to submit administrative requests online, track their progress, and interact with HR easily and confidentially.'], 
        contributions:["<b>Front-End (Employee Portal)</b>","Secure authentication via SGID","Personalized dashboard with statistics","Work / salary certificates","Credit documents, contracts, badges, leave, BDS, internal internship, domiciliation, training","Pay slips (filtered by year, secure download)","Medical certificates (with prescription upload)","Payroll claims, medical consultations, health insurance","Access to newsletters, news, schedules, organizational charts, agreements, training, internal procedures","Suggestion & innovation ideas system","HR surveys and polls","Medical visit notifications","Export of organizational charts in PDF","Access to internal Google Maps","<b>Back Office (HR & Admins)</b>","Management of employees & HR profiles (HR BP, Social, Badge, etc.)","Three-level approval workflow system","HR and administrative requests","Schedules, agreements (image/PDF), training","Medical visits and medical file follow-ups","Complete traceability (action logs, history)","Employee import via Excel file","Management of electronic seal and signature on PDF pay slips","Internal and email notification system","Real-time HR statistics","<b>Security & Infrastructure</b>","AES-256-GCM encryption of sensitive data: personal info, pay slips, medical certificates, security answ", "Authentication via SGID (with redirection to <b>Okta</b> service)","Automatic database backup","CSV data export","Firewall, Redis, Nginx, SSL (HTTPS), internal DNS","Deployment in secure Linux environments (UAT and PROD)","Full support for installation and deployment on SGS internal infrastructure"], 
        technologies: ["Laravel 8","PHP 8.3","Redis","MySQL","Laravel Sanctum","GuzzleHTTP","DOMPDF","Browsershot","Laravel UI - InfyOm Generator","Bootstrap 4","JavaScript","jQuery","Select2","DataTables","CKEditor","Font Awesome","Swiper","reCAPTCHA","HTTP/3","Google Charts","Highcharts","SweetAlert","jsPDF","JSZip","Moment.js 2.29.1","Nginx","Linux Server","Cloudflare","Certificat SSL (.pfx → .crt)","DNS personnalisé","Pare-feu (UFW)","Chiffrement AES-256-GCM",], 
        addedValue:'This project showcases my ability to design complex, secure platforms with high functional loads for internationally renowned companies.<br /> It demonstrates my skills in full-stack development, data security, HR automation, and deployment on secure servers.'
     },
    {title: 'REPAS MAISON', subTitle:'Food Delivery Marketplace (Web Solution)', media: 'video', mediaName:'RM_frontoffice.mp4',
        description: 'Repas Maison is an innovative web and mobile platform designed to connect cooks (restaurants, snack bars, etc.), customers, and delivery drivers through a flexible ordering system, offering instant or pre-order options. This project aims to digitize the local dining experience while providing an optimized and secure logistical process.', 
        gallery:['RM.webp', 'cookers.webp','repas.webp','Login.webp','compte_client.webp','compte_cooker.webp', 'login_backend.webp','cooker.webp', 'client.webp','reglement_cooker.webp', 'gain.webp'],
        objectives:["Digitize the home meal ordering process.", "Provide cooks with a showcase for their products.", "Allow customers to order according to their availability.", "Optimize delivery logistics through geolocation and dynamic route calculation."], 
        contributions:["<b>System & Business Logic</b>", "Multi-criteria search and filtering (including pre-order management).", "Dual shopping cart (instant & pre-ordered).", "Automatic assignment of delivery driver based on proximity and defined radius.", "Dynamic estimation of delivery time and cost.", "Management of penalties and automatic blocking of underperforming cookers.", "Intelligent rating system for cookers, ranking based on performance.", "Order calendar for cookers.", "Automatic photo cropping.", "Double validation system and automated notifications.", "Secure online payment via Stripe.", "<b>Front-End (User Area)</b>", "<b>Cooker</b>", "Management of meals, specialties, and extras.", "Detailed statistics (orders, earnings, penalties).", "Management of transfers.", "Incident reporting.", "Option to become a client as well.", "<b>Delivery Driver</b>","Order tracking (instant & pre-ordered).", "Profile and delivery radius management.", "Availability calendar.", "Consultation of statistics and penalties.", "<b>Client</b>", "Instant order and pre-order.", "Secure payment & confirmation via code.", "Address book, favorites, complaints.", "Order tracking & meal rating.", "Consultation of cookers’ profiles & display on MAPS.", "<b>Admin Back Office</b>","Complete management of users (clients, cookers, delivery drivers).", "Management of orders, complaints, penalties, transfers, statistics.", "Webhooks to trigger payments.", "Idea box, advertisements, notifications.", "Detailed consultation of earnings by order and participant.", "Automatic generation of payments & exports.","<b>Mobile Applications</b>","3 distinct apps: Client, Cooker, Delivery Driver (with features matching the front-end).", "Real-time order and performance tracking.", "Integrated push notifications.", "Intuitive and responsive interface.", "<b>Security & Infrastructure</b>","AES-256-GCM encryption of sensitive data: personal information, pay slips, medical certificates, security answers.", "Authentication via SGID (redirecting to the <b>Okta</b> service).", "Automatic database backups.", "CSV data export.", "Firewall, Redis, Nginx, SSL (HTTPS), internal DNS.", "Deployment in secure Linux environments (UAT and PROD).", "Complete support for installation and deployment on SGS internal infrastructure."], 
        technologies: ["Laravel 8","PHP 8","MySQL","Laravel Sanctum","Bootstrap 4","JavaScript","TypeScript","Moment.js","jQuery","Lodash","Select2","DataTables","FancyBox","Font Awesome","Chart.js","reCAPTCHA","HTTP/3","Google Charts","FullCalendar","Leaflet","Popper.js","Stripe","Nginx","Adyen","Amazon S3","Certificat SSL (.pfx → .crt)","DNS personnalisé","Amazon Web Services","jsDelivr"], 
        addedValue:'This project allowed me to demonstrate my ability to design and develop a complex and comprehensive web solution, with multiple user types (clients, cooks, delivery drivers, administrators) and advanced business logic. I integrated real-time features, geolocation, secure online payment (Stripe), notifications (OneSignal), penalty management, statistics, calendars, and automated settlements via webhooks. This project reflects my mastery of Laravel, API architecture, front- and back-office interfaces, as well as my skill in structuring a scalable application focused on user experience.'
     },
    {title: 'RapOuCreve', subTitle:'Cultural Media & Online Store (Web Platform)', media: 'video', mediaName:'RapOuCreve.mp4',
        description: 'Creation of a dynamic web platform dedicated to French-speaking rap news. The site combines a rich media outlet (music videos, freestyles, interviews, charts) with an integrated e-commerce store. The goal is to centralize the hip-hop ecosystem within a modern and accessible interface.', 
        gallery:['RapOuCreve.webp', 'RapOuCreve_2.webp','RapOuCreve_3.webp','RapOuCreve_4.webp','RapOuCreve_5.webp'],
        objectives:[], 
        contributions:["Publication of articles and multimedia content (videos, interviews, charts)", "Integration of the weekly Top 30 Rap chart", "Embedded video player (VideoJS)", "Online store system (streetwear fashion, caps, accessories…)", "Authentication via Facebook Login", "Integration of social networks (AddThis, Open Graph)", "Mobile-optimized site and PWA (Progressive Web App)", "Online payment via PayPal and Bitcoin", "Tracking with Google Analytics 4, Facebook Pixel, Google Tag Manager"], 
        technologies: ["PHP 7.4","MySQL","Bootstrap 4","JavaScript","GSAP JS","Retina.js","jQuery","Modernizr","Select2","DataTables","Hammer.js","Font Awesome","Amazon Web Services (AWS)","reCAPTCHA","Hostinger","PushAlert","Google AdSense","DoubleClick Floodlight","PayPal","Nginx","BitCoin Payment","Certificat SSL (.pfx → .crt)","DNS personnalisé","HTTP/3","PWA","Optimisation mobile"], 
        addedValue:'This project allowed me to combine user experience, media content, and e-commerce features on a single platform, with a strong focus on marketing and performance. It showcases my ability to manage high-visibility projects, integrating tracking, cloud hosting, and modular architecture.'
     },
    {title: 'NOUNOU.MA', subTitle:'Web Platform', media: 'image', mediaName:'Nounou_1.webp',
        description: 'Nounou.ma is a comprehensive web platform that I developed to connect Moroccan families with trusted, qualified nannies. This project aims to digitize the search for childcare services with a secure, simple, and efficient approach.', 
        gallery:['Nounou_2.webp', 'Nounou_4.webp','Nounou_1.webp'],
        objectives:[], 
        contributions:["Development of the entire back-end and front-end architecture using Laravel", "Implementation of an intelligent search system (city, availability, type of childcare)", "Management of user profiles (parents and nannies) with dedicated dashboards", "Integration of an internal messaging system between users", "Implementation of secure online payment for purchasing credits", "Setup of cron jobs for automatic management of message quotas", "Addition of a two-level verification system: via SMS or an automated WhatsApp message.","Ability to add an audio presentation on nanny profiles", "Email notifications, account validation, status management", "Responsive interface optimized for mobile, tablet, and desktop"], 
        technologies: ["PHP","Bootstrap 4.5","JavaScript","jQuery","jQuery UI","Core.js","lit-html","lit-element","Font Awesome","Google Font API","Google Maps","Chart.js","jQuery Sparklines","DataTables","Plyr (lecteur vidéo)","TinyMCE (éditeur WYSIWYG)","Google Analytics (GA4)","Facebook Pixel","Google Tag Manager","Google AdSense","DoubleClick Floodlight","Facebook Login","reCAPTCHA","LiteSpeed (serveur web)","Cloudflare (CDN)","cdnjs (CDN)","HTTP/3"], 
        addedValue:''
     },
    {title: 'MouNa Group Technology S.A.', subTitle:'Corporate Website – Republic of Guinea', media: 'image', mediaName:'MouNa.webp',
        description: 'Partial redesign and adaptation of the official website for MouNa Group Technology S.A., a key player in telecommunications and ICT solutions in Guinea, following a strict visual identity and content structure defined by the client.', 
        gallery:['MouNa.webp','MouNa_1.webp','MouNa_2.webp'],
        objectives:[], 
        contributions:["<b>Strict implementation of the graphic charter:</b> Color adjustments, standardized typography, sizing and positioning of logos, full-width banners.","<b>UX/UI optimization:</b> Repositioning of key elements (slogan, content blocks), removal of unnecessaryshadows and outlines, unified styles across all pages.","<b>Creation and update of structured pages:</b>","Redesign of sections: About Us, What We Do, Our Offers, ICT Services, Client Area, Contact.","Integration of editorial content provided by the client (brochure, equipment list, executive contacts).","Addition of icons, visuals, sliders, and presentation of offers (Internet, MyCanal, Support, etc.).","<b>Integration of external services:</b> ","Addition or correction of links to official social media pages (Facebook), contact details, and emails.",    "Progressive integration of the online store."], 
        technologies: ["PHP 7.4","Bootstrap 4.5","JavaScript","jQuery","jQuery UI","GSAP","Swiper","OWL Carousel","FancyBox","Animate.css","Slider Revolution","Cloudflare","jsDelivr","Mobile & Responsive"], 
        addedValue:'This project highlights my ability to work on institutional websites with high expectations, to faithfully apply a detailed specification, and to deliver professional visual quality. It also demonstrates my skills in UX optimization, structured content management, and precise visual integration, thereby strengthening my versatility in web development and design.'
     },
];

const languages = [
    {title: 'PHP/Laravel & Python' , level:92},
    {title: 'HTML, CSS, JS, JQuery, Ajax' , level:95},
    {title: 'React.js, Vite.js, Node.js, TypeScript' , level:70},
    {title: 'MySQL, SQLServer, Firebase' , level:96},
];

const integration = [
    {title: 'WordPress, Shopify,...', level: 89},
    {title: 'Online Payment', level: 98},
    {title: 'API REST, WhatsApp, Maps', level: 99},
    {title: 'Okta, OAuth2', level: 89}
];

const hosting = [
    {title: 'VPS, Apache/Nginx', level:80},
    {title: 'SSL, Data Encryption', level:91},
    {title: 'AWS: EC2, S3, IAM', level:60},
    {title: 'Project Management', level:95},
];

const marketing = [
    {title: 'SEO, SEA, SMM, Advertising', level:80},
    {title: 'Interspire, Brevo, HubSpot', level:83},
    {title: 'Programmatic', level:65},
    {title: 'GA, GTM, Git, Figma, Trello...', level:75},
];

export { projects, languages, integration, hosting, marketing }