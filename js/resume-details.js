// Resume tab (home page)
//
// Same content as resume/Aasif-Ali-Resume.tex. When you change one, change the other,
// then compile the .tex file and save the PDF as resume/Aasif-Ali-Resume.pdf
// (the Download Resume button serves that file).
// Anything left empty ("" or []) is hidden. See js/resume.js for every field.

// Counted from your first job (Apr 2022), so it updates by itself: "4.5+ years", then "5+ years" from Apr 2027
const EXPERIENCE = experienceSince(2022, 4);

renderResume({
    name: "Aasif Ali",
    headline: "Application Developer",
    photo: "",
    location: "Noida, India",
    experience: EXPERIENCE,
    cv: "resume/Aasif-Ali-Resume.pdf",

    // Wrap words in **...** to make them bold
    about: [
        "**Application Developer** with **" + EXPERIENCE + "** of experience. I started out building " +
        "**native Android** apps in **Java**, moved to **Kotlin**, and now build cross-platform apps with **Flutter**.",
        "I have launched **30+ native Android apps** and **10+ Flutter apps** on **Google Play Store**, and " +
        "**5+ iOS Flutter apps** on the **Apple App Store**, across travel, healthcare, e-commerce, EdTech, fintech," +
        "logistics and delivery, astrology, HR and productivity, chat support and CRM, billing, pet care and gaming.",
        "I work with **Clean Architecture**, **MVVM**, **REST APIs** (**Retrofit**, **Dio**, **http**), **Firebase**, " +
        "**payment gateways**, Flutter state management (**GetX**, **BLoC**, **Provider**, **Riverpod**) and " +
        "scalable **real-time features** (**Pusher**, **Socket.IO / WebSockets**, **Firebase listeners**), and " +
        "focus on clean, maintainable code and stable apps through **crash monitoring** and root-cause fixes."
    ],

    jobs: [
        {
            role: "Application Developer",
            company: "Henry Harvin Education LLP",
            location: "Noida, India",
            period: "Aug 2024 - Present",
            points: [
                "Built internal HR and CRM apps in Flutter with **GetX**, supporting daily workflows for employees and sales teams.",
                "Developed Henry Harvin LMS for students to access and manage learning activities, and Hydra Task for efficient daily task management and productivity.",
                "Shipped language **learning apps** (Fluent German Club, Kazumi Japanese School, Indo Berlin German School) with lessons, quizzes and real-time progress sync.",
                "Built **real-time chat** for counsellors in Henry Harvin Chat using **Meta APIs** and REST APIs.",
                "Designed maintainable and scalable application architectures by separating UI and business logic using **BLoC** and **GetX**."
            ]
        },
        {
            role: "Android Developer",
            company: "Duplex Technologies Services Pvt. Ltd.",
            location: "Lucknow, India",
            period: "Aug 2023 - Jul 2024",
            points: [
                "**Delivered 10+ client apps** end to end, from requirements to **Play Store release**, including Super Astrologer, Look Book Cabs, PetZoo and BitGrow.",
                "Set up **MVVM** in modular Kotlin projects, so code was reused across client apps.",
                "Built the data layer with **Retrofit**, **Coroutines** and **Room** for offline support and faster screens.",
                "Integrated **Razorpay**, **Stripe** and more payments, **Google Maps** and Firebase."
            ]
        },
        {
            role: "Android Developer",
            company: "CodeON Infosystem Pvt. Ltd.",
            location: "Lucknow, India",
            period: "Apr 2022 - Jun 2023",
            points: [
                "Built client apps for healthcare, education and e-commerce, including CureBy, Aarogya City Hospital, Educloud and Docdresses.",
                "Wrote Kotlin features with **MVVM** and Jetpack (**ViewModel, LiveData, Navigation**).",
                "Added **Firebase sign-in, Firestore sync** and **push notifications (FCM)**.",
                "Connected **REST APIs**, built responsive layouts and fixed bugs for stable **Play Store releases**."
            ]
        }
    ],

    skills: [
        {group: "Languages", items: ["Kotlin", "Java", "Dart", "SQL"]},
        {group: "Platforms", items: ["Android", "Flutter", "iOS (via Flutter)"]},
        {group: "Android", items: ["Android SDK", "Jetpack Compose", "Jetpack (ViewModel, LiveData, Navigation)", "Coroutines & Flow", "Retrofit", "Room", "Hilt", "WorkManager"]},
        {group: "Flutter", items: ["GetX", "Bloc", "Provider", "Riverpod", "Dio", "http"]},
        {group: "Architecture", items: ["Clean Architecture", "MVVM", 'MVC', "Modular projects"]},
        {group: "Real-time", items: ["Pusher", "Socket.IO / WebSockets", "Firebase listeners"]},
        {group: "Firebase", items: ["Authentication", "Cloud Firestore",'Realtime Database', 'Hosting', "Cloud Messaging (FCM)", "Analytics"]},
        {group: "Integrations", items: ["REST APIs", "Razorpay", "Stripe", "In-app purchases", "Google Maps API", "Meta messaging APIs"]},
        {group: "Tools & Publishing", items: ["Git", "Android Studio", "Google Play Console", "Apple App Store publishing"]}
    ],

    projects: [
        {
            name: "Indo Berlin German School",
            tech: "Flutter, Dart, BLoC, REST APIs, Firebase Auth., Firebase Cloud Messaging",
            link: "https://play.google.com/store/apps/details?id=com.indoberlin.germanschool",
            points: [
                "German learning app for German Learner students.",
                "AI-powered voice calls and chats let learners practise speaking German.",
                "Interactive learning through engaging games & lessons."
            ]
        },
        {
            name: "Henry Harvin LMS, 25K+ Downloads",
            tech: "Flutter, Dart, Modular Project, REST APIs, Pusher, Firebase Cloud Messaging",
            link: "https://play.google.com/store/apps/details?id=com.henryharvin.learner.henry_harvin_learning",
            points: [
                "Learning management app where Henry Harvin students follow their courses.",
                "Gives students one place for their classes, content and progress.",
                "Group chats, Personalized Jobs apply and complete e-learning platform."
            ]
        },
        {
            name: "Henry Harvin Chat",
            tech: "Flutter, Dart, REST APIs, Pusher, Meta Messaging APIs, Firebase Cloud Messaging",
            link: "https://play.google.com/store/apps/details?id=com.henryharvin.hhchat",
            points: [
                "Lets counsellors message leads and manage every conversation from one app.",
                "Sends messages through Meta's messaging APIs. to leads Whatsapp",
                "Live updates over Pusher, send predefined Meta's templates and send/receive image & docs."
            ]
        },
        {
            name: "Virtual Card Holder, 5K+ Downloads",
            tech: "Flutter, Dart, Hive Database, Local Auth",
            link: "https://play.google.com/store/apps/details?id=com.aa.credit.card.wallet",
            points: [
                "My own app (MindTap Labs) to store cards virtually in one place.",
                "Users can view and manage their cards anytime without carrying them.",
                "10K+ downloads on Google Play."
            ]
        },
        {
            name: "Fluent German Club",
            tech: "Flutter, Dart, Modular Project, Firebase Firestore",
            link: "https://play.google.com/store/apps/details?id=com.henryharvin.fluentgermanclub",
            points: [
                "German learning app with interactive lessons flipping cards, matching words, and quizzes.",
                "Daily missions, challenge/events, leaderboard, and user achievements & statistics",
                "Firebase sign-in, progress syncs with Firebase, and lessons work offline."
            ]
        },
        {
            name: "PetZoo",
            tech: "Android, Kotlin, MVVM, REST APIs, Google Maps API, Firebase Cloud Messaging, Razorpay",
            link: BASE_URL + "petzoo/",
            points: [
                "Location-based Android app that connects users with nearby pets.",
                "Google Maps shows pets near the user; listings load from REST APIs.",
                "Razorpay payments and Firebase push notifications."
            ]
        }
    ],

    education: [
        {
            degree: "Master of Computer Applications (MCA)",
            school: "Chandigarh University",
            location: "Punjab, India",
            period: "2022 · CGPA: 8.45"
        },
        {
            degree: "Bachelor of Computer Applications (BCA)",
            school: "Disha Bharti College",
            location: "Saharanpur, India",
            period: "2020"
        }
    ],

    email: "aasifali1385@gmail.com",
    linkedin: "https://linkedin.com/in/aasifali1385",
    github: "",
    website: ""
});
