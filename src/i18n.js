import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
  // =====================================
  // ENGLISH
  // =====================================
  en: {
    translation: {
      // NAVBAR
      home: "Home",
      about: "About",
      services: "Services",
      projects: "Projects",
      network: "Network",
      events: "Events",
      technicalGuide: "Technical Guide",
      gallery: "Gallery",
      activitiesNav: "Activities",
      contact: "Contact",
      letsTalk: "Let's Talk",

      // HERO
      civilConsultancy: "Civil Industry Consultancy",
      location: "Pune, Maharashtra, India",
      heroTitle: "Building Stronger",
      heroHighlight: "Civil Industry Connections",
      heroDescription:
        "Professional consultancy, coordination and networking support for the civil and construction industry.",
      explorePortfolio: "Explore Portfolio",
      downloadPortfolio: "Download Portfolio",
      contactUs: "Contact Us",
      established: "Established",
      groups: "WhatsApp Groups",
      professionals: "Professionals",
      groupNote: "Connecting professionals across the civil industry.",
      values: "Our Values",
      bannerTagline: "Building Connections. Creating Opportunities.",
      heroImageAlt: "Ravindra Vaze and Associates",

      // ABOUT
      aboutEyebrow: "Who We Are",
      aboutTitle: "About",
      aboutAccent: "Our Company",
      aboutDescription:
        "A professional consultancy dedicated to supporting the civil and construction industry.",
      founderPresident: "Founder & President",
      aboutPara1:
        "Ravindra Vaze & Associates is a professional civil industry consultancy established in Pune in 2007.",
      aboutPara2:
        "Under the leadership of Ravindra Vaze, the organisation provides consultancy, coordination and professional networking support.",
      aboutPara3:
        "The organisation connects architects, builders, civil engineers, contractors, consultants and other professionals from the civil industry.",
      aboutPara4:
        "Through the Civil Industry Platform, the organisation aims to create professional connections and opportunities across the industry.",
      serviceReach: "Service Reach",
      coreValues: "Our Core Values",
      knowMore: "Know More About Us",
      ourJourney: "Our Journey",
      journeySubtitle: "Milestones in our professional journey.",
      trustedConsultancy: "Trusted Consultancy",
      professionalNetwork: "Professional Network",
      networkDescription: "Professionals connected through our network.",
      completedProjects: "Completed Projects",
      projectsDescription: "Projects supported through our consultancy.",
      whatsappGroups: "WhatsApp Groups",
      groupsDescription: "Professional groups connecting the civil industry.",

      // SERVICES
      servicesEyebrow: "What We Do",
      servicesTitle: "Our Professional",
      servicesAccent: "Services",
      servicesDescription:
        "Consultancy and coordination support across key stages of civil projects and the construction ecosystem.",
      discussService: "Discuss this service",

      service1Title: "Total Project Consultancy",
      service1Description:
        "End-to-end project planning and execution support, from initial planning through project delivery.",
      service2Title: "Project Management Consultancy",
      service2Description:
        "Project management and coordination support for civil and construction projects.",
      service3Title: "Redevelopment",
      service3Description:
        "For start to handover consultancy completion for society chairman secretary and flat owners document verification and with all type of technical team completion",
      service4Title: "Tendering",
      service4Description: "Tender preparation and submission management.",
      service5Title: "Detailed Project Report",
      service5Description: "Detailed Project Report preparation.",
      service6Title: "Plan Sanction",
      service6Description: "Municipal and PMRDA plan sanction coordination.",
      service7Title: "Government Liaison",
      service7Description: "Regulatory approvals and government coordination.",
      service8Title: "Manpower Supply",
      service8Description: "Skilled and semi-skilled manpower supply.",
      service9Title: "Contractor Supply",
      service9Description: "Verified contractors and vendors supply.",

      // NETWORK
      networkEyebrow: "Civil Industry Platform",
      networkTitle: "A Connected",
      networkAccent: "Professional Community",
      networkDescription:
        "A collaborative professional network connecting civil engineers, architects, contractors and allied professionals across Maharashtra.",
      engineersProfessionals: "Engineers & Industry Professionals",
      networkDetail:
        "The portfolio describes a Maharashtra-wide network for professional knowledge, opportunities and support.",
      groupsReferenced: "Groups referenced in portfolio",
      firstGroup: "First Group",
      membershipInfo: "Membership information from the portfolio:",
      membershipDetails:
        "Civil Industry Group A (Group 1) is listed as paid at ₹1,500 per year via PhonePe / GPay. The other 29 groups are listed as free. Free joining is limited to one regular group. The portfolio says new groups may be started on request.",
      enquireJoining: "Enquire About Joining",
      professionalCommunity: "Professional Community",
      whoConnect: "Who can connect?",
      networkSource:
        "The source portfolio names professionals and service providers from across the civil and construction ecosystem.",
      membershipSchedule: "Membership Schedule · Portfolio Page 91",
      whatsappDirectory: "WhatsApp Group Directory",
      groupsScheduleNote: "*30 groups in the detailed schedule",
      paid: "PAID",
      free: "FREE",
      networkDisclaimer:
        "The portfolio contains both “30 Groups” and “31 WhatsApp Groups” references. This website preserves that source discrepancy rather than assuming one figure is definitive.",

      networkMembers: [
        "Architects",
        "Builders",
        "Civil Engineers",
        "Civil Engineer Interior Designers",
        "Chartered Accountants (CA)",
        "Real Estate Consultants",
        "Lawyers / Legal Advisors",
        "Contractors",
        "Structural Engineers",
        "Consultants",
        "Civil Draftsmen",
        "Licensing Supervisors",
        "Interior Professionals",
        "Property Professionals",
        "Surveyors",
        "Valuators",
        "Store Keepers",
        "Electrical Engineers",
        "Plumbing & Waterproofing Professionals",
        "Wooden Fabrication Professionals",
        "Entrepreneurs",
        "Civil Teachers & Trainers",
        "Civil Security Services",
        "Marketing & Promotion Professionals",
        "Electrical Contractors / Wiremen",
        "Plumbing Contractors",
        "Wooden Works Contractors",
        "General Services",
      ],

      whatsappGroups: [
        "Civil Industry Group A (Registration Group)",
        "CEA Pune Group 1 to 8",
        "Architects",
        "Structural Engineer",
        "Consultant Group",
        "Civil Draftsman",
        "Licensing Supervisor",
        "Interior",
        "HR India",
        "Property",
        "Builder",
        "Advocate",
        "CA Accountants",
        "Construction",
        "Entrepreneurs Thinkers",
        "Contractor",
        "Surveyor",
        "Valuators",
        "Store Keeper",
        "Electrical Engineer",
        "Plumbing Waterproof",
        "Wooden Fabrication",
        "Business Development",
        "Civil Teachers Trainers",
        "Civil Security Service",
        "Marketing Promotion",
        "Electrical Contractor Wireman",
        "Plumbing Contractor",
        "Wooden Works Contractor",
        "General Services",
      ],

      // Technical Guide
      technicalGuide: "Technical Guide",
      learnGrow: "Learn & Grow",
      technicalDescription:
        "Explore technical knowledge, learning opportunities, internships and career opportunities.",
      youtubeChannel: "YouTube Channel",
      courses: "Courses",
      internships: "Internships",
      jobs: "Jobs",
      ravindraVaze: "Ravindra Vaze",
      youtubeDescription:
        "Explore videos, technical knowledge, professional guidance and industry-related content from Ravindra Vaze.",
      visitYoutube: "Visit YouTube Channel",
      technicalCourses: "Technical Courses",
      coursesDescription:
        "Technical courses and professional learning programs will be listed here.",
      coursesComingSoon: "Courses Coming Soon",
      internshipOpportunities: "Internship Opportunities",
      internshipDescription:
        "Internship opportunities, eligibility details and application information will be available here.",
      internshipsComingSoon: "Internships Coming Soon",
      careerOpportunities: "Career Opportunities",
      jobsDescription:
        "Job openings, eligibility criteria and application details will be published here.",
      jobsComingSoon: "Job Opportunities Coming Soon",

      // Events
      events: "Events",
      ourEvents: "Our Events",
      eventsTitle: "Events & Memories",
      eventsDescription:
        "A collection of professional events, industry meetings and celebrations.",
      ultratechEvent: "UltraTech Event",
      accCement: "ACC Cement",
      architectEvent: "Architect Event",
      engineerEvent: "Engineer Event",
      awardEvent: "Award Event",
      photosComingSoon: "Photos Coming Soon",
      eventPhotosDescription: "Event photographs will be added here.",
      photos: "Photos",

      // PROJECTS
      projectsSectionEyebrow: "Selected Experience",
      projectsSectionTitle: "A Portfolio of",
      projectsSectionAccent: "Civil Work",
      projectsSectionDescription:
        "A broad portfolio spanning residential, commercial and redevelopment work, supported by project coordination and technical services.",

      residentialProjects: "Residential Projects",
      residentialProjectsText:
        "Residential construction and redevelopment project portfolio.",

      commercialProjects: "Commercial Projects",
      commercialProjectsText:
        "Commercial buildings and civil consultancy assignments.",

      redevelopmentProjects: "Redevelopment Projects",
      redevelopmentProjectsText:
        "Society and building redevelopment coordination and support.",

      viewPortfolioImages: "View portfolio images",
      portfolioAtGlance: "Portfolio at a glance",
      projectsCompletedHeadline: "51+ completed projects",
      projectsCompletedDescription:
        "Residential, commercial and redevelopment projects, as stated in the company portfolio.",
      projectExperience: "Project experience",

      // GALLERY
      galleryEyebrow: "Visual Portfolio",
      galleryTitle: "Moments from Our",
      galleryAccent: "Journey",
      galleryDescription:
        "Browse the 93-page company portfolio, including project visuals, professional meetings, site visits and industry events.",
      portfolioGallery: "Portfolio Gallery",
      portfolioPages: "93 pages",
      page: "Page",
      of: "of",
      view: "View",
      previous: "Previous",
      next: "Next",
      close: "Close",
      portfolioPage: "Portfolio Page",

      // CONTACT
      contactEyebrow: "Get in Touch",
      contactTitle: "Let's Discuss Your",
      contactAccent: "Requirements",
      contactDescription:
        "Connect with Ravindra Vaze & Associates for civil consultancy, project support and professional network enquiries.",
      contactInformation: "Contact Information",
      contactWelcome: "We'd be glad to hear from you.",
      contactIntro:
        "Reach out to discuss your project requirements or learn more about the Civil Industry Platform.",
      contactCall: "Call / WhatsApp",
      contactEmail: "Email",
      contactLocation: "Location",
      contactServiceAreas: "Service Areas",
      contactWhatsApp: "Chat on WhatsApp",
      contactFormTitle: "Send an Enquiry",
      contactFormDescription:
        "Fill in the details. Your enquiry will open as a pre-filled WhatsApp message.",
      contactName: "Your Name",
      contactNamePlaceholder: "Enter your name",
      contactEmailAddress: "Email Address",
      contactServiceRequired: "Service Required",
      contactSelectService: "Select a service",
      contactMessage: "Message",
      contactMessagePlaceholder: "Tell us briefly about your requirement...",
      contactSubmit: "Send via WhatsApp",
      contactWhatsappGreeting: "Hello Ravindra Vaze & Associates,",

      contactServiceOptions: [
        "Total Project Consultancy",
        "Project Management Consultancy (PMC)",
        "Redevelopment",
        "Tendering",
        "DPR Preparation",
        "Plan Sanction",
        "Government Liaison",
        "Manpower / Contractor Supply",
        "Civil Industry Platform Network",
        "Other Enquiry",
      ],

      // FOOTER
      footerDescription:
        "Civil consultancy, project management and a professional platform supporting the civil industry. Committed to quality and control for well-built projects.",
      footerQuickLinks: "Quick Links",
      footerContact: "Contact",
      footerNetwork: "Civil Industry Platform",
      footerRedevelopment: "Redevelopment",
      footerActivities: "Meetings & Events",
      footerRights: "All rights reserved.",
      footerValues:
        "Quality · Integrity · Transparency · Compliance · Timely Delivery",

      // ACTIVITIES
      activitiesEyebrow: "Industry Engagement",
      activitiesTitle: "Meetings, Events &",
      activitiesAccent: "Knowledge Sharing",
      activitiesDescription:
        "A selection of professional activities and records documented in the company portfolio.",

      pdfLabel: "PDF",
      viewPortfolioGallery: "View portfolio gallery",

      activity1Title: "Architect & Industry Meetings",
      activity1Detail:
        "Portfolio records meetings with architects and industry professionals, including office visits and discussions at Santosh Hall and the new office opening at Laxmi Road, Pune.",

      activity2Title: "ACE Reflect Design Connect 2024",
      activity2Detail:
        "Ravindra Vaze and Ar. Karnik are identified as jury members at the event at Agricultural Grounds, Pune, with jury visits and an award / certificate moment.",

      activity3Title: "Civil Engineering Day",
      activity3Detail:
        "The portfolio includes a stage speech on civil industry development support and guidelines for upcoming redevelopment projects.",

      activity4Title: "Hirachand Nemchand Library",
      activity4Detail:
        "The portfolio records building work with Ar. P. M. Harshe.",

      activity5Title: "Archinet Networking Showcase",
      activity5Detail:
        "An invitation page records an Archinet networking event at The Westin, Koregaon Park, Pune, dated 28 January 2025.",

      activity6Title: "PMC & Government Coordination",
      activity6Detail:
        "The portfolio includes PMRDA meeting photographs and liaison / coordination records.",

      youtubeTitle: "YouTube & Interview Videos",
      youtubeDescription:
        "The portfolio promotes a YouTube channel for knowledge sharing, project guides, updates and expert interviews. Page 91 states that 5 videos have been uploaded. A channel URL is not printed in the source PDF, so no unverified link is added.",

      letterheadsTitle: "Multilingual Professional Letterheads",
      letterheadsDescription:
        "The company portfolio lists professionally designed letterheads in Marathi, Hindi and English, alongside site-visit documentation and PMRDA meeting records.",
    },
  },

  // =====================================
  // MARATHI
  // =====================================
  mr: {
    translation: {
      // NAVBAR
      home: "मुख्यपृष्ठ",
      about: "आमच्याबद्दल",
      services: "सेवा",
      projects: "प्रकल्प",
      network: "नेटवर्क",
      events: "कार्यक्रम",
      technicalGuide: "तांत्रिक मार्गदर्शन",
      gallery: "गॅलरी",
      activitiesNav: "उपक्रम",
      contact: "संपर्क",
      letsTalk: "चर्चा करूया",

      // HERO
      civilConsultancy: "सिव्हिल इंडस्ट्री कन्सल्टन्सी",
      location: "पुणे, महाराष्ट्र, भारत",
      heroTitle: "मजबूत बनवूया",
      heroHighlight: "सिव्हिल इंडस्ट्रीचे संबंध",
      heroDescription:
        "सिव्हिल आणि बांधकाम क्षेत्रासाठी व्यावसायिक सल्ला, समन्वय आणि नेटवर्किंग सहाय्य.",
      explorePortfolio: "पोर्टफोलिओ पहा",
      downloadPortfolio: "पोर्टफोलिओ डाउनलोड करा",
      contactUs: "संपर्क साधा",
      established: "स्थापना",
      groups: "व्हॉट्सॲप ग्रुप्स",
      professionals: "व्यावसायिक",
      groupNote: "सिव्हिल इंडस्ट्रीमधील व्यावसायिकांना जोडणारे व्यासपीठ.",
      values: "आमची मूल्ये",
      bannerTagline: "संबंध निर्माण करा. संधी निर्माण करा.",
      heroImageAlt: "रवींद्र वझे अँड असोसिएट्स",

      // ABOUT
      aboutEyebrow: "आमची ओळख",
      aboutTitle: "आमच्या",
      aboutAccent: "कंपनीबद्दल",
      aboutDescription:
        "सिव्हिल आणि बांधकाम क्षेत्राला सहाय्य करणारी व्यावसायिक सल्लागार संस्था.",
      founderPresident: "संस्थापक आणि अध्यक्ष",
      aboutPara1:
        "रवींद्र वझे अँड असोसिएट्स ही पुण्यात 2007 मध्ये स्थापन झालेली व्यावसायिक सिव्हिल इंडस्ट्री सल्लागार संस्था आहे.",
      aboutPara2:
        "रवींद्र वझे यांच्या नेतृत्वाखाली ही संस्था सल्लागार सेवा, समन्वय आणि व्यावसायिक नेटवर्किंग सहाय्य पुरवते.",
      aboutPara3:
        "ही संस्था आर्किटेक्ट, बिल्डर, सिव्हिल इंजिनिअर, कंत्राटदार, सल्लागार आणि इतर व्यावसायिकांना जोडते.",
      aboutPara4:
        "सिव्हिल इंडस्ट्री प्लॅटफॉर्मच्या माध्यमातून व्यावसायिक संबंध आणि नवीन संधी निर्माण करण्याचा संस्थेचा उद्देश आहे.",
      serviceReach: "सेवा क्षेत्र",
      coreValues: "आमची मूलभूत मूल्ये",
      knowMore: "आमच्याबद्दल अधिक जाणून घ्या",
      ourJourney: "आमचा प्रवास",
      journeySubtitle: "आमच्या व्यावसायिक प्रवासातील महत्त्वाचे टप्पे.",
      trustedConsultancy: "विश्वासार्ह सल्लागार संस्था",
      professionalNetwork: "व्यावसायिक नेटवर्क",
      networkDescription: "आमच्या नेटवर्कशी जोडलेले व्यावसायिक.",
      completedProjects: "पूर्ण झालेले प्रकल्प",
      projectsDescription: "आमच्या सल्लागार सेवांद्वारे सहाय्य केलेले प्रकल्प.",
      whatsappGroups: "व्हॉट्सॲप ग्रुप्स",
      groupsDescription: "सिव्हिल इंडस्ट्रीला जोडणारे व्यावसायिक ग्रुप्स.",

      // SERVICES
      servicesEyebrow: "आम्ही काय करतो",
      servicesTitle: "आमच्या व्यावसायिक",
      servicesAccent: "सेवा",
      servicesDescription:
        "बांधकाम प्रकल्पांच्या विविध टप्प्यांवर सल्ला आणि समन्वय सेवा.",
      discussService: "या सेवेबद्दल चर्चा करा",

      service1Title: "संपूर्ण प्रकल्प सल्लागार सेवा",
      service1Description:
        "प्रकल्पाचे नियोजन ते पूर्णत्वापर्यंत सर्वसमावेशक सहाय्य.",
      service2Title: "प्रकल्प व्यवस्थापन सल्लागार सेवा",
      service2Description:
        "बांधकाम आणि नागरी प्रकल्पांसाठी व्यवस्थापन व समन्वय सहाय्य.",
      service3Title: "पुनर्विकास",
      service3Description: "सोसायटी आणि इमारत पुनर्विकासासाठी सल्ला व समन्वय.",
      service4Title: "निविदा प्रक्रिया",
      service4Description: "निविदा तयार करणे आणि सादर करण्याचे व्यवस्थापन.",
      service5Title: "सविस्तर प्रकल्प अहवाल",
      service5Description: "सविस्तर प्रकल्प अहवाल तयार करणे.",
      service6Title: "आराखडा मंजुरी",
      service6Description: "महानगरपालिका आणि PMRDA आराखडा मंजुरीसाठी समन्वय.",
      service7Title: "शासकीय समन्वय",
      service7Description: "शासकीय परवानग्या आणि नियामक प्रक्रियांसाठी समन्वय.",
      service8Title: "मनुष्यबळ पुरवठा",
      service8Description: "कुशल आणि अर्धकुशल मनुष्यबळाचा पुरवठा.",
      service9Title: "कंत्राटदार पुरवठा",
      service9Description: "विश्वसनीय कंत्राटदार आणि विक्रेत्यांची उपलब्धता.",

      // NETWORK
      networkEyebrow: "सिव्हिल इंडस्ट्री प्लॅटफॉर्म",
      networkTitle: "एक जोडलेले",
      networkAccent: "व्यावसायिक समुदाय",
      networkDescription:
        "महाराष्ट्रातील सिव्हिल इंजिनिअर, आर्किटेक्ट, कंत्राटदार आणि संबंधित व्यावसायिकांना जोडणारे व्यासपीठ.",
      engineersProfessionals: "इंजिनिअर आणि उद्योग क्षेत्रातील व्यावसायिक",
      networkDetail:
        "पोर्टफोलिओनुसार हे महाराष्ट्रभर व्यावसायिक ज्ञान, संधी आणि सहाय्य उपलब्ध करून देणारे नेटवर्क आहे.",
      groupsReferenced: "पोर्टफोलिओमध्ये नमूद केलेले ग्रुप्स",
      firstGroup: "पहिला ग्रुप",
      membershipInfo: "पोर्टफोलिओमधील सदस्यत्वाची माहिती:",
      membershipDetails:
        "Civil Industry Group A (Group 1) साठी PhonePe / GPay द्वारे वार्षिक ₹1,500 शुल्क नमूद केले आहे. इतर 29 ग्रुप्स विनामूल्य आहेत. विनामूल्य प्रवेश एका नियमित ग्रुपपुरता मर्यादित आहे. विनंतीनुसार नवीन ग्रुप सुरू करता येतात.",
      enquireJoining: "सदस्यत्वाबद्दल चौकशी करा",
      professionalCommunity: "व्यावसायिक समुदाय",
      whoConnect: "कोण जोडले जाऊ शकतात?",
      networkSource:
        "मूळ पोर्टफोलिओमध्ये सिव्हिल आणि बांधकाम क्षेत्रातील विविध व्यावसायिक व सेवा पुरवठादारांचा उल्लेख आहे.",
      membershipSchedule: "सदस्यत्व यादी · पोर्टफोलिओ पृष्ठ 91",
      whatsappDirectory: "व्हॉट्सॲप ग्रुप यादी",
      groupsScheduleNote: "*सविस्तर यादीमध्ये 30 ग्रुप्स",
      paid: "सशुल्क",
      free: "विनामूल्य",
      networkDisclaimer:
        "पोर्टफोलिओमध्ये “30 Groups” आणि “31 WhatsApp Groups” असे दोन्ही उल्लेख आहेत. त्यामुळे वेबसाइटवर ही विसंगती जशीच्या तशी ठेवली आहे.",

      networkMembers: [
        "आर्किटेक्ट्स",
        "बिल्डर्स",
        "सिव्हिल इंजिनिअर्स",
        "सिव्हिल इंजिनिअर इंटिरियर डिझायनर्स",
        "चार्टर्ड अकाउंटंट्स (CA)",
        "रिअल इस्टेट सल्लागार",
        "वकील / कायदेशीर सल्लागार",
        "कंत्राटदार",
        "स्ट्रक्चरल इंजिनिअर्स",
        "सल्लागार",
        "सिव्हिल ड्राफ्ट्समन",
        "लायसन्सिंग सुपरवायझर्स",
        "इंटिरियर व्यावसायिक",
        "प्रॉपर्टी व्यावसायिक",
        "सर्व्हेअर",
        "मूल्यनिर्धारक",
        "स्टोअर कीपर",
        "इलेक्ट्रिकल इंजिनिअर्स",
        "प्लंबिंग आणि वॉटरप्रूफिंग व्यावसायिक",
        "लाकडी फॅब्रिकेशन व्यावसायिक",
        "उद्योजक",
        "सिव्हिल शिक्षक आणि प्रशिक्षक",
        "सिव्हिल सुरक्षा सेवा",
        "मार्केटिंग आणि प्रमोशन व्यावसायिक",
        "इलेक्ट्रिकल कंत्राटदार / वायरमन",
        "प्लंबिंग कंत्राटदार",
        "लाकडी कामाचे कंत्राटदार",
        "सामान्य सेवा",
      ],

      whatsappGroups: [
        "Civil Industry Group A (नोंदणी ग्रुप)",
        "CEA Pune Group 1 ते 8",
        "आर्किटेक्ट्स",
        "स्ट्रक्चरल इंजिनिअर",
        "सल्लागार ग्रुप",
        "सिव्हिल ड्राफ्ट्समन",
        "लायसन्सिंग सुपरवायझर",
        "इंटिरियर",
        "HR India",
        "प्रॉपर्टी",
        "बिल्डर",
        "वकील",
        "CA अकाउंटंट्स",
        "बांधकाम",
        "उद्योजक विचारवंत",
        "कंत्राटदार",
        "सर्व्हेअर",
        "मूल्यनिर्धारक",
        "स्टोअर कीपर",
        "इलेक्ट्रिकल इंजिनिअर",
        "प्लंबिंग वॉटरप्रूफ",
        "वुडन फॅब्रिकेशन",
        "बिझनेस डेव्हलपमेंट",
        "सिव्हिल शिक्षक प्रशिक्षक",
        "सिव्हिल सुरक्षा सेवा",
        "मार्केटिंग प्रमोशन",
        "इलेक्ट्रिकल कंत्राटदार वायरमन",
        "प्लंबिंग कंत्राटदार",
        "वुडन वर्क्स कंत्राटदार",
        "सामान्य सेवा",
      ],

      technicalGuide: "तांत्रिक मार्गदर्शन",
      learnGrow: "शिका आणि प्रगती करा",
      technicalDescription:
        "तांत्रिक ज्ञान, प्रशिक्षण, इंटर्नशिप आणि करिअरच्या संधी जाणून घ्या.",
      youtubeChannel: "यूट्यूब चॅनेल",
      courses: "अभ्यासक्रम",
      internships: "इंटर्नशिप",
      jobs: "नोकऱ्या",
      ravindraVaze: "रवींद्र वझे",
      youtubeDescription:
        "रवींद्र वझे यांचे व्हिडिओ, तांत्रिक ज्ञान आणि व्यावसायिक मार्गदर्शन जाणून घ्या.",
      visitYoutube: "यूट्यूब चॅनेलला भेट द्या",
      technicalCourses: "तांत्रिक अभ्यासक्रम",
      coursesDescription:
        "तांत्रिक अभ्यासक्रम आणि प्रशिक्षण कार्यक्रमांची माहिती येथे उपलब्ध होईल.",
      coursesComingSoon: "अभ्यासक्रम लवकरच उपलब्ध होतील",
      internshipOpportunities: "इंटर्नशिपच्या संधी",
      internshipDescription:
        "इंटर्नशिपच्या संधी, पात्रता आणि अर्जाची माहिती येथे उपलब्ध होईल.",
      internshipsComingSoon: "इंटर्नशिप लवकरच उपलब्ध होतील",
      careerOpportunities: "करिअरच्या संधी",
      jobsDescription:
        "नोकरीच्या संधी, पात्रता आणि अर्जाची माहिती येथे प्रसिद्ध केली जाईल.",
      jobsComingSoon: "नोकरीच्या संधी लवकरच उपलब्ध होतील",

      events: "कार्यक्रम",
      ourEvents: "आमचे कार्यक्रम",
      eventsTitle: "कार्यक्रम आणि आठवणी",
      eventsDescription:
        "व्यावसायिक कार्यक्रम, उद्योग क्षेत्रातील बैठका आणि समारंभांचा संग्रह.",
      ultratechEvent: "अल्ट्राटेक कार्यक्रम",
      accCement: "एसीसी सिमेंट",
      architectEvent: "आर्किटेक्ट कार्यक्रम",
      engineerEvent: "इंजिनिअर कार्यक्रम",
      awardEvent: "पुरस्कार सोहळा",
      photosComingSoon: "फोटो लवकरच उपलब्ध होतील",
      eventPhotosDescription: "कार्यक्रमांचे फोटो येथे जोडले जातील.",
      photos: "फोटो",

      // PROJECTS
      projectsSectionEyebrow: "निवडक अनुभव",
      projectsSectionTitle: "नागरी कामांचा",
      projectsSectionAccent: "प्रकल्प संग्रह",
      projectsSectionDescription:
        "निवासी, व्यावसायिक आणि पुनर्विकास प्रकल्पांचा विस्तृत अनुभव, प्रकल्प समन्वय आणि तांत्रिक सेवांसह.",

      residentialProjects: "निवासी प्रकल्प",
      residentialProjectsText:
        "निवासी बांधकाम आणि पुनर्विकास प्रकल्पांचा पोर्टफोलिओ.",

      commercialProjects: "व्यावसायिक प्रकल्प",
      commercialProjectsText: "व्यावसायिक इमारती आणि स्थापत्य सल्लागार सेवा.",

      redevelopmentProjects: "पुनर्विकास प्रकल्प",
      redevelopmentProjectsText:
        "सोसायटी आणि इमारतींच्या पुनर्विकासासाठी समन्वय आणि सहाय्य.",

      viewPortfolioImages: "पोर्टफोलिओ फोटो पहा",
      portfolioAtGlance: "पोर्टफोलिओची झलक",
      projectsCompletedHeadline: "५१+ पूर्ण झालेले प्रकल्प",
      projectsCompletedDescription:
        "कंपनीच्या पोर्टफोलिओनुसार निवासी, व्यावसायिक आणि पुनर्विकास प्रकल्प.",
      projectExperience: "प्रकल्पांचा अनुभव",

      // GALLERY
      galleryEyebrow: "दृश्य पोर्टफोलिओ",
      galleryTitle: "आमच्या प्रवासातील",
      galleryAccent: "काही क्षण",
      galleryDescription:
        "प्रकल्पांची छायाचित्रे, व्यावसायिक बैठका, साइट व्हिजिट आणि उद्योग क्षेत्रातील कार्यक्रमांसह कंपनीचा 93 पानांचा पोर्टफोलिओ पहा.",
      portfolioGallery: "पोर्टफोलिओ गॅलरी",
      portfolioPages: "93 पाने",
      page: "पृष्ठ",
      of: "पैकी",
      view: "पहा",
      previous: "मागील",
      next: "पुढील",
      close: "बंद करा",
      portfolioPage: "पोर्टफोलिओ पृष्ठ",

      // CONTACT
      contactEyebrow: "संपर्क साधा",
      contactTitle: "तुमच्या",
      contactAccent: "आवश्यकतांबद्दल चर्चा करूया",
      contactDescription:
        "सिव्हिल कन्सल्टन्सी, प्रकल्प सहाय्य आणि व्यावसायिक नेटवर्कसाठी रवींद्र वझे अँड असोसिएट्सशी संपर्क साधा.",
      contactInformation: "संपर्क माहिती",
      contactWelcome: "तुमच्याशी संवाद साधून आम्हाला आनंद होईल.",
      contactIntro:
        "तुमच्या प्रकल्पाच्या आवश्यकतांबद्दल चर्चा करण्यासाठी किंवा सिव्हिल इंडस्ट्री प्लॅटफॉर्मबद्दल अधिक जाणून घेण्यासाठी संपर्क साधा.",
      contactCall: "कॉल / व्हॉट्सॲप",
      contactEmail: "ईमेल",
      contactLocation: "ठिकाण",
      contactServiceAreas: "सेवा क्षेत्र",
      contactWhatsApp: "व्हॉट्सॲपवर चॅट करा",
      contactFormTitle: "चौकशी पाठवा",
      contactFormDescription:
        "माहिती भरा. तुमची चौकशी तयार व्हॉट्सॲप संदेशाच्या स्वरूपात उघडेल.",
      contactName: "तुमचे नाव",
      contactNamePlaceholder: "तुमचे नाव लिहा",
      contactEmailAddress: "ईमेल पत्ता",
      contactServiceRequired: "आवश्यक सेवा",
      contactSelectService: "सेवा निवडा",
      contactMessage: "संदेश",
      contactMessagePlaceholder: "तुमची आवश्यकता थोडक्यात सांगा...",
      contactSubmit: "व्हॉट्सॲपद्वारे पाठवा",
      contactWhatsappGreeting: "नमस्कार रवींद्र वझे अँड असोसिएट्स,",

      contactServiceOptions: [
        "संपूर्ण प्रकल्प सल्लागार सेवा",
        "प्रकल्प व्यवस्थापन सल्लागार सेवा (PMC)",
        "पुनर्विकास",
        "निविदा प्रक्रिया",
        "DPR तयार करणे",
        "आराखडा मंजुरी",
        "शासकीय समन्वय",
        "मनुष्यबळ / कंत्राटदार पुरवठा",
        "सिव्हिल इंडस्ट्री प्लॅटफॉर्म नेटवर्क",
        "इतर चौकशी",
      ],

      // FOOTER
      footerDescription:
        "सिव्हिल इंडस्ट्रीला सहाय्य करणारी सल्लागार सेवा, प्रकल्प व्यवस्थापन आणि व्यावसायिक व्यासपीठ. उत्तम प्रकल्पांसाठी गुणवत्ता आणि नियंत्रणासाठी आम्ही कटिबद्ध आहोत.",
      footerQuickLinks: "महत्त्वाच्या लिंक्स",
      footerContact: "संपर्क",
      footerNetwork: "सिव्हिल इंडस्ट्री प्लॅटफॉर्म",
      footerRedevelopment: "पुनर्विकास",
      footerActivities: "बैठका आणि कार्यक्रम",
      footerRights: "सर्व हक्क राखीव.",
      footerValues:
        "गुणवत्ता · प्रामाणिकपणा · पारदर्शकता · नियमांचे पालन · वेळेवर वितरण",

      // ACTIVITIES
      activitiesEyebrow: "उद्योग क्षेत्रातील सहभाग",
      activitiesTitle: "बैठका, कार्यक्रम आणि",
      activitiesAccent: "ज्ञानाची देवाणघेवाण",
      activitiesDescription:
        "कंपनीच्या पोर्टफोलिओमध्ये नोंदवलेल्या व्यावसायिक उपक्रमांची आणि कार्यक्रमांची निवडक माहिती.",

      pdfLabel: "PDF",
      viewPortfolioGallery: "पोर्टफोलिओ गॅलरी पहा",

      activity1Title: "आर्किटेक्ट आणि उद्योग क्षेत्रातील बैठका",
      activity1Detail:
        "पोर्टफोलिओमध्ये आर्किटेक्ट आणि उद्योग क्षेत्रातील व्यावसायिकांसोबत झालेल्या बैठका, संतोष हॉलमधील चर्चा, कार्यालय भेटी आणि पुण्यातील लक्ष्मी रोडवरील नवीन कार्यालयाच्या उद्घाटनाची नोंद आहे.",

      activity2Title: "ACE Reflect Design Connect 2024",
      activity2Detail:
        "पुण्यातील अॅग्रिकल्चरल ग्राउंड्स येथे झालेल्या कार्यक्रमात रवींद्र वझे आणि आर्किटेक्ट कर्णिक यांचा परीक्षक मंडळाचे सदस्य म्हणून उल्लेख आहे. परीक्षक भेटी आणि पुरस्कार / प्रमाणपत्र वितरणाचे क्षणही नोंदवले आहेत.",

      activity3Title: "सिव्हिल इंजिनिअरिंग दिन",
      activity3Detail:
        "पोर्टफोलिओमध्ये सिव्हिल इंडस्ट्रीच्या विकासासाठी सहाय्य आणि आगामी पुनर्विकास प्रकल्पांसाठी मार्गदर्शक तत्त्वांवरील भाषणाचा समावेश आहे.",

      activity4Title: "हिराचंद नेमचंद ग्रंथालय",
      activity4Detail:
        "पोर्टफोलिओमध्ये आर्किटेक्ट पी. एम. हर्षे यांच्यासोबतच्या इमारतीच्या कामाची नोंद आहे.",

      activity5Title: "Archinet नेटवर्किंग शोकेस",
      activity5Detail:
        "28 जानेवारी 2025 रोजी पुण्यातील कोरेगाव पार्क येथील द वेस्टिनमध्ये आयोजित Archinet नेटवर्किंग कार्यक्रमाचे निमंत्रण पोर्टफोलिओमध्ये आहे.",

      activity6Title: "PMC आणि शासकीय समन्वय",
      activity6Detail:
        "पोर्टफोलिओमध्ये PMRDA बैठकींची छायाचित्रे आणि शासकीय संपर्क व समन्वयाच्या नोंदींचा समावेश आहे.",

      youtubeTitle: "YouTube आणि मुलाखतींचे व्हिडिओ",
      youtubeDescription:
        "पोर्टफोलिओमध्ये ज्ञानाची देवाणघेवाण, प्रकल्प मार्गदर्शक, अपडेट्स आणि तज्ज्ञांच्या मुलाखतींसाठी YouTube चॅनेलचा उल्लेख आहे. पृष्ठ 91 नुसार 5 व्हिडिओ अपलोड केले आहेत. मूळ PDF मध्ये चॅनेलची URL दिलेली नसल्यामुळे अप्रमाणित लिंक जोडलेली नाही.",

      letterheadsTitle: "बहुभाषिक व्यावसायिक लेटरहेड्स",
      letterheadsDescription:
        "कंपनीच्या पोर्टफोलिओमध्ये मराठी, हिंदी आणि इंग्रजी भाषांमधील व्यावसायिक लेटरहेड्स, साइट व्हिजिट दस्तऐवज आणि PMRDA बैठकींच्या नोंदींचा समावेश आहे.",
    },
  },

  // =====================================
  // HINDI
  // =====================================
  hi: {
    translation: {
      // NAVBAR
      home: "होम",
      about: "हमारे बारे में",
      services: "सेवाएँ",
      projects: "प्रोजेक्ट्स",
      network: "नेटवर्क",
      events: "कार्यक्रम",
      technicalGuide: "तकनीकी मार्गदर्शन",
      gallery: "गैलरी",
      activitiesNav: "गतिविधियाँ",
      contact: "संपर्क",
      letsTalk: "बात करें",

      // HERO
      civilConsultancy: "सिविल इंडस्ट्री कंसल्टेंसी",
      location: "पुणे, महाराष्ट्र, भारत",
      heroTitle: "मजबूत बनाएं",
      heroHighlight: "सिविल इंडस्ट्री के संबंध",
      heroDescription:
        "सिविल और निर्माण उद्योग के लिए पेशेवर परामर्श, समन्वय और नेटवर्किंग सहायता।",
      explorePortfolio: "पोर्टफोलियो देखें",
      downloadPortfolio: "पोर्टफोलियो डाउनलोड करें",
      contactUs: "संपर्क करें",
      established: "स्थापना",
      groups: "व्हाट्सएप ग्रुप्स",
      professionals: "पेशेवर",
      groupNote: "सिविल इंडस्ट्री के पेशेवरों को जोड़ने वाला मंच।",
      values: "हमारे मूल्य",
      bannerTagline: "संबंध बनाएं। अवसर पैदा करें।",
      heroImageAlt: "रवींद्र वझे एंड एसोसिएट्स",

      // ABOUT
      aboutEyebrow: "हम कौन हैं",
      aboutTitle: "हमारी",
      aboutAccent: "कंपनी के बारे में",
      aboutDescription:
        "सिविल और निर्माण उद्योग को सहायता प्रदान करने वाली एक पेशेवर परामर्श संस्था।",
      founderPresident: "संस्थापक एवं अध्यक्ष",
      aboutPara1:
        "रवींद्र वझे एंड एसोसिएट्स पुणे में 2007 में स्थापित एक पेशेवर सिविल इंडस्ट्री परामर्श संस्था है।",
      aboutPara2:
        "रवींद्र वझे के नेतृत्व में यह संस्था परामर्श, समन्वय और पेशेवर नेटवर्किंग सहायता प्रदान करती है।",
      aboutPara3:
        "यह संस्था आर्किटेक्ट्स, बिल्डर्स, सिविल इंजीनियर्स, ठेकेदारों, सलाहकारों और अन्य पेशेवरों को जोड़ती है।",
      aboutPara4:
        "सिविल इंडस्ट्री प्लेटफॉर्म के माध्यम से पेशेवर संबंध और नए अवसर बनाना संस्था का उद्देश्य है।",
      serviceReach: "सेवा क्षेत्र",
      coreValues: "हमारे मूल मूल्य",
      knowMore: "हमारे बारे में और जानें",
      ourJourney: "हमारी यात्रा",
      journeySubtitle: "हमारी पेशेवर यात्रा के महत्वपूर्ण पड़ाव।",
      trustedConsultancy: "विश्वसनीय परामर्श संस्था",
      professionalNetwork: "पेशेवर नेटवर्क",
      networkDescription: "हमारे नेटवर्क से जुड़े पेशेवर।",
      completedProjects: "पूर्ण परियोजनाएँ",
      projectsDescription: "हमारी परामर्श सेवाओं द्वारा समर्थित परियोजनाएँ।",
      whatsappGroups: "व्हाट्सएप ग्रुप्स",
      groupsDescription: "सिविल इंडस्ट्री को जोड़ने वाले पेशेवर ग्रुप्स।",

      // SERVICES
      servicesEyebrow: "हम क्या करते हैं",
      servicesTitle: "हमारी पेशेवर",
      servicesAccent: "सेवाएँ",
      servicesDescription:
        "सिविल परियोजनाओं और निर्माण क्षेत्र के विभिन्न चरणों में परामर्श और समन्वय सहायता।",
      discussService: "इस सेवा पर चर्चा करें",

      service1Title: "संपूर्ण परियोजना परामर्श",
      service1Description:
        "प्रारंभिक योजना से लेकर परियोजना पूरी होने तक संपूर्ण सहायता।",
      service2Title: "परियोजना प्रबंधन परामर्श",
      service2Description:
        "सिविल और निर्माण परियोजनाओं के लिए प्रबंधन और समन्वय सहायता।",
      service3Title: "पुनर्विकास",
      service3Description:
        "सोसायटी और इमारतों के पुनर्विकास के लिए परामर्श और समन्वय।",
      service4Title: "निविदा प्रक्रिया",
      service4Description: "निविदा तैयार करने और जमा करने का प्रबंधन।",
      service5Title: "विस्तृत परियोजना रिपोर्ट",
      service5Description: "विस्तृत परियोजना रिपोर्ट तैयार करना।",
      service6Title: "नक्शा मंजूरी",
      service6Description: "नगरपालिका और PMRDA नक्शा मंजूरी के लिए समन्वय।",
      service7Title: "सरकारी समन्वय",
      service7Description:
        "सरकारी अनुमतियों और नियामक प्रक्रियाओं के लिए समन्वय।",
      service8Title: "जनशक्ति आपूर्ति",
      service8Description: "कुशल और अर्ध-कुशल कर्मचारियों की आपूर्ति।",
      service9Title: "ठेकेदार आपूर्ति",
      service9Description: "विश्वसनीय ठेकेदारों और विक्रेताओं की उपलब्धता।",

      // NETWORK
      networkEyebrow: "सिविल इंडस्ट्री प्लेटफॉर्म",
      networkTitle: "एक जुड़ा हुआ",
      networkAccent: "पेशेवर समुदाय",
      networkDescription:
        "महाराष्ट्र के सिविल इंजीनियर्स, आर्किटेक्ट्स, ठेकेदारों और संबंधित पेशेवरों को जोड़ने वाला नेटवर्क।",
      engineersProfessionals: "इंजीनियर्स और उद्योग पेशेवर",
      networkDetail:
        "पोर्टफोलियो के अनुसार यह महाराष्ट्र भर में पेशेवर ज्ञान, अवसर और सहायता प्रदान करने वाला नेटवर्क है।",
      groupsReferenced: "पोर्टफोलियो में उल्लेखित ग्रुप्स",
      firstGroup: "पहला ग्रुप",
      membershipInfo: "पोर्टफोलियो में सदस्यता की जानकारी:",
      membershipDetails:
        "Civil Industry Group A (Group 1) के लिए PhonePe / GPay द्वारा ₹1,500 वार्षिक शुल्क बताया गया है। अन्य 29 ग्रुप्स निःशुल्क हैं। निःशुल्क सदस्यता केवल एक नियमित ग्रुप तक सीमित है। अनुरोध पर नए ग्रुप शुरू किए जा सकते हैं।",
      enquireJoining: "सदस्यता के बारे में पूछताछ करें",
      professionalCommunity: "पेशेवर समुदाय",
      whoConnect: "कौन जुड़ सकता है?",
      networkSource:
        "मूल पोर्टफोलियो में सिविल और निर्माण क्षेत्र के विभिन्न पेशेवरों और सेवा प्रदाताओं का उल्लेख है।",
      membershipSchedule: "सदस्यता सूची · पोर्टफोलियो पेज 91",
      whatsappDirectory: "व्हाट्सएप ग्रुप डायरेक्टरी",
      groupsScheduleNote: "*विस्तृत सूची में 30 ग्रुप्स",
      paid: "पेड",
      free: "मुफ्त",
      networkDisclaimer:
        "पोर्टफोलियो में “30 Groups” और “31 WhatsApp Groups” दोनों का उल्लेख है। वेबसाइट इस अंतर को बिना किसी एक संख्या को सही माने बनाए रखती है।",

      networkMembers: [
        "आर्किटेक्ट्स",
        "बिल्डर्स",
        "सिविल इंजीनियर्स",
        "सिविल इंजीनियर इंटीरियर डिजाइनर्स",
        "चार्टर्ड अकाउंटेंट्स (CA)",
        "रियल एस्टेट सलाहकार",
        "वकील / कानूनी सलाहकार",
        "ठेकेदार",
        "स्ट्रक्चरल इंजीनियर्स",
        "सलाहकार",
        "सिविल ड्राफ्ट्समैन",
        "लाइसेंसिंग सुपरवाइजर",
        "इंटीरियर पेशेवर",
        "प्रॉपर्टी पेशेवर",
        "सर्वेयर",
        "मूल्यांकनकर्ता",
        "स्टोर कीपर",
        "इलेक्ट्रिकल इंजीनियर्स",
        "प्लंबिंग और वॉटरप्रूफिंग पेशेवर",
        "लकड़ी फैब्रिकेशन पेशेवर",
        "उद्यमी",
        "सिविल शिक्षक और प्रशिक्षक",
        "सिविल सुरक्षा सेवाएँ",
        "मार्केटिंग और प्रमोशन पेशेवर",
        "इलेक्ट्रिकल ठेकेदार / वायरमैन",
        "प्लंबिंग ठेकेदार",
        "लकड़ी के काम के ठेकेदार",
        "सामान्य सेवाएँ",
      ],

      whatsappGroups: [
        "Civil Industry Group A (पंजीकरण ग्रुप)",
        "CEA Pune Group 1 से 8",
        "आर्किटेक्ट्स",
        "स्ट्रक्चरल इंजीनियर",
        "कंसल्टेंट ग्रुप",
        "सिविल ड्राफ्ट्समैन",
        "लाइसेंसिंग सुपरवाइजर",
        "इंटीरियर",
        "HR India",
        "प्रॉपर्टी",
        "बिल्डर",
        "वकील",
        "CA अकाउंटेंट्स",
        "निर्माण",
        "उद्यमी विचारक",
        "ठेकेदार",
        "सर्वेयर",
        "मूल्यांकनकर्ता",
        "स्टोर कीपर",
        "इलेक्ट्रिकल इंजीनियर",
        "प्लंबिंग वॉटरप्रूफ",
        "वुडन फैब्रिकेशन",
        "बिजनेस डेवलपमेंट",
        "सिविल शिक्षक प्रशिक्षक",
        "सिविल सुरक्षा सेवा",
        "मार्केटिंग प्रमोशन",
        "इलेक्ट्रिकल ठेकेदार वायरमैन",
        "प्लंबिंग ठेकेदार",
        "वुडन वर्क्स ठेकेदार",
        "सामान्य सेवाएँ",
      ],

      technicalGuide: "तकनीकी मार्गदर्शन",
      learnGrow: "सीखें और आगे बढ़ें",
      technicalDescription:
        "तकनीकी ज्ञान, प्रशिक्षण, इंटर्नशिप और करियर के अवसरों के बारे में जानें।",
      youtubeChannel: "यूट्यूब चैनल",
      courses: "कोर्स",
      internships: "इंटर्नशिप",
      jobs: "नौकरियां",
      ravindraVaze: "रविंद्र वझे",
      youtubeDescription:
        "रविंद्र वझे के वीडियो, तकनीकी ज्ञान और पेशेवर मार्गदर्शन देखें।",
      visitYoutube: "यूट्यूब चैनल देखें",
      technicalCourses: "तकनीकी कोर्स",
      coursesDescription:
        "तकनीकी कोर्स और प्रशिक्षण कार्यक्रमों की जानकारी यहां उपलब्ध होगी।",
      coursesComingSoon: "कोर्स जल्द उपलब्ध होंगे",
      internshipOpportunities: "इंटर्नशिप के अवसर",
      internshipDescription:
        "इंटर्नशिप, पात्रता और आवेदन की जानकारी यहां उपलब्ध होगी।",
      internshipsComingSoon: "इंटर्नशिप जल्द उपलब्ध होगी",
      careerOpportunities: "करियर के अवसर",
      jobsDescription:
        "नौकरी के अवसर, पात्रता और आवेदन की जानकारी यहां प्रकाशित की जाएगी।",
      jobsComingSoon: "नौकरी के अवसर जल्द उपलब्ध होंगे",

      events: "कार्यक्रम",
      ourEvents: "हमारे कार्यक्रम",
      eventsTitle: "कार्यक्रम और यादें",
      eventsDescription:
        "पेशेवर कार्यक्रमों, उद्योग बैठकों और समारोहों का संग्रह।",
      ultratechEvent: "अल्ट्राटेक कार्यक्रम",
      accCement: "एसीसी सीमेंट",
      architectEvent: "आर्किटेक्ट कार्यक्रम",
      engineerEvent: "इंजीनियर कार्यक्रम",
      awardEvent: "पुरस्कार समारोह",
      photosComingSoon: "फोटो जल्द उपलब्ध होंगे",
      eventPhotosDescription: "कार्यक्रमों की तस्वीरें यहां जोड़ी जाएंगी।",
      photos: "फोटो",

      // PROJECTS
      projectsSectionEyebrow: "चुनिंदा अनुभव",
      projectsSectionTitle: "सिविल कार्यों का",
      projectsSectionAccent: "पोर्टफोलियो",
      projectsSectionDescription:
        "आवासीय, व्यावसायिक और पुनर्विकास परियोजनाओं का व्यापक अनुभव, जिसमें परियोजना समन्वय और तकनीकी सेवाएँ शामिल हैं।",

      residentialProjects: "आवासीय परियोजनाएँ",
      residentialProjectsText:
        "आवासीय निर्माण और पुनर्विकास परियोजनाओं का पोर्टफोलियो।",

      commercialProjects: "व्यावसायिक परियोजनाएँ",
      commercialProjectsText: "व्यावसायिक इमारतें और सिविल कंसल्टेंसी कार्य।",

      redevelopmentProjects: "पुनर्विकास परियोजनाएँ",
      redevelopmentProjectsText:
        "सोसायटी और इमारतों के पुनर्विकास में समन्वय और सहायता।",

      viewPortfolioImages: "पोर्टफोलियो तस्वीरें देखें",
      portfolioAtGlance: "पोर्टफोलियो की एक झलक",
      projectsCompletedHeadline: "51+ पूर्ण परियोजनाएँ",
      projectsCompletedDescription:
        "कंपनी के पोर्टफोलियो के अनुसार आवासीय, व्यावसायिक और पुनर्विकास परियोजनाएँ।",
      projectExperience: "परियोजना अनुभव",

      // GALLERY
      galleryEyebrow: "विजुअल पोर्टफोलियो",
      galleryTitle: "हमारी यात्रा के",
      galleryAccent: "कुछ पल",
      galleryDescription:
        "प्रोजेक्ट की तस्वीरों, पेशेवर बैठकों, साइट विजिट और उद्योग कार्यक्रमों सहित कंपनी का 93 पेज का पोर्टफोलियो देखें।",
      portfolioGallery: "पोर्टफोलियो गैलरी",
      portfolioPages: "93 पेज",
      page: "पेज",
      of: "में से",
      view: "देखें",
      previous: "पिछला",
      next: "अगला",
      close: "बंद करें",
      portfolioPage: "पोर्टफोलियो पेज",

      // CONTACT
      contactEyebrow: "संपर्क करें",
      contactTitle: "आपकी",
      contactAccent: "आवश्यकताओं पर चर्चा करें",
      contactDescription:
        "सिविल कंसल्टेंसी, प्रोजेक्ट सहायता और पेशेवर नेटवर्क से जुड़ी पूछताछ के लिए रवींद्र वझे एंड एसोसिएट्स से संपर्क करें।",
      contactInformation: "संपर्क जानकारी",
      contactWelcome: "हमें आपसे बात करके खुशी होगी।",
      contactIntro:
        "अपनी प्रोजेक्ट आवश्यकताओं पर चर्चा करने या सिविल इंडस्ट्री प्लेटफॉर्म के बारे में अधिक जानने के लिए संपर्क करें।",
      contactCall: "कॉल / व्हाट्सएप",
      contactEmail: "ईमेल",
      contactLocation: "स्थान",
      contactServiceAreas: "सेवा क्षेत्र",
      contactWhatsApp: "व्हाट्सएप पर चैट करें",
      contactFormTitle: "पूछताछ भेजें",
      contactFormDescription:
        "जानकारी भरें। आपकी पूछताछ पहले से तैयार व्हाट्सएप मैसेज के रूप में खुलेगी।",
      contactName: "आपका नाम",
      contactNamePlaceholder: "अपना नाम लिखें",
      contactEmailAddress: "ईमेल पता",
      contactServiceRequired: "आवश्यक सेवा",
      contactSelectService: "सेवा चुनें",
      contactMessage: "संदेश",
      contactMessagePlaceholder:
        "अपनी आवश्यकता के बारे में संक्षेप में बताएं...",
      contactSubmit: "व्हाट्सएप से भेजें",
      contactWhatsappGreeting: "नमस्ते रवींद्र वझे एंड एसोसिएट्स,",

      contactServiceOptions: [
        "संपूर्ण परियोजना परामर्श",
        "परियोजना प्रबंधन परामर्श (PMC)",
        "पुनर्विकास",
        "निविदा प्रक्रिया",
        "DPR तैयार करना",
        "नक्शा मंजूरी",
        "सरकारी समन्वय",
        "जनशक्ति / ठेकेदार आपूर्ति",
        "सिविल इंडस्ट्री प्लेटफॉर्म नेटवर्क",
        "अन्य पूछताछ",
      ],

      // FOOTER
      footerDescription:
        "सिविल इंडस्ट्री को सहायता प्रदान करने वाली कंसल्टेंसी, प्रोजेक्ट मैनेजमेंट और पेशेवर प्लेटफॉर्म। बेहतर प्रोजेक्ट्स के लिए गुणवत्ता और नियंत्रण के प्रति प्रतिबद्ध।",
      footerQuickLinks: "महत्वपूर्ण लिंक",
      footerContact: "संपर्क",
      footerNetwork: "सिविल इंडस्ट्री प्लेटफॉर्म",
      footerRedevelopment: "पुनर्विकास",
      footerActivities: "बैठकें और कार्यक्रम",
      footerRights: "सर्वाधिकार सुरक्षित।",
      footerValues:
        "गुणवत्ता · ईमानदारी · पारदर्शिता · नियमों का पालन · समय पर डिलीवरी",

      // ACTIVITIES
      activitiesEyebrow: "उद्योग जगत में सहभागिता",
      activitiesTitle: "बैठकें, कार्यक्रम और",
      activitiesAccent: "ज्ञान का आदान-प्रदान",
      activitiesDescription:
        "कंपनी के पोर्टफोलियो में दर्ज पेशेवर गतिविधियों और कार्यक्रमों का चयन।",

      pdfLabel: "PDF",
      viewPortfolioGallery: "पोर्टफोलियो गैलरी देखें",

      activity1Title: "आर्किटेक्ट और उद्योग जगत की बैठकें",
      activity1Detail:
        "पोर्टफोलियो में आर्किटेक्ट्स और उद्योग जगत के पेशेवरों के साथ हुई बैठकों, संतोष हॉल में चर्चाओं, कार्यालय विजिट और पुणे के लक्ष्मी रोड पर नए कार्यालय के उद्घाटन का उल्लेख है।",

      activity2Title: "ACE Reflect Design Connect 2024",
      activity2Detail:
        "पुणे के एग्रीकल्चरल ग्राउंड्स में आयोजित कार्यक्रम में रवींद्र वझे और आर्किटेक्ट कर्णिक को जूरी सदस्य के रूप में दर्शाया गया है। जूरी विजिट और पुरस्कार / प्रमाणपत्र वितरण के क्षण भी दर्ज हैं।",

      activity3Title: "सिविल इंजीनियरिंग दिवस",
      activity3Detail:
        "पोर्टफोलियो में सिविल इंडस्ट्री के विकास में सहयोग और आगामी पुनर्विकास परियोजनाओं के दिशानिर्देशों पर दिए गए मंचीय भाषण का उल्लेख है।",

      activity4Title: "हिराचंद नेमचंद लाइब्रेरी",
      activity4Detail:
        "पोर्टफोलियो में आर्किटेक्ट पी. एम. हर्षे के साथ भवन निर्माण कार्य का उल्लेख है।",

      activity5Title: "Archinet नेटवर्किंग शोकेस",
      activity5Detail:
        "पोर्टफोलियो में 28 जनवरी 2025 को पुणे के कोरेगांव पार्क स्थित द वेस्टिन में आयोजित Archinet नेटवर्किंग कार्यक्रम का निमंत्रण दर्ज है।",

      activity6Title: "PMC और सरकारी समन्वय",
      activity6Detail:
        "पोर्टफोलियो में PMRDA बैठकों की तस्वीरें और सरकारी संपर्क एवं समन्वय से संबंधित रिकॉर्ड शामिल हैं।",

      youtubeTitle: "YouTube और इंटरव्यू वीडियो",
      youtubeDescription:
        "पोर्टफोलियो में ज्ञान साझा करने, प्रोजेक्ट गाइड, अपडेट्स और विशेषज्ञों के इंटरव्यू के लिए YouTube चैनल का उल्लेख है। पेज 91 के अनुसार 5 वीडियो अपलोड किए गए हैं। मूल PDF में चैनल URL नहीं दिया गया है, इसलिए कोई अप्रमाणित लिंक नहीं जोड़ा गया है।",

      letterheadsTitle: "बहुभाषी पेशेवर लेटरहेड",
      letterheadsDescription:
        "कंपनी के पोर्टफोलियो में मराठी, हिंदी और अंग्रेजी में पेशेवर लेटरहेड, साइट विजिट दस्तावेज़ और PMRDA बैठकों के रिकॉर्ड शामिल हैं।",
    },
  },
};

// =====================================
// INITIALIZATION
// =====================================

i18n.use(initReactI18next).init({
  resources,
  lng: localStorage.getItem("language") || "en",
  fallbackLng: "en",
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
