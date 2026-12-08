# Jamb Past Question Path

LOVABLE DEVELOPMENT PROMPT



CDIH JAMB SUCCESS CAMPUS – JAMB STUDY APPLICATION



1. PROJECT OVERVIEW



Build a modern, mobile-first, offline-first Progressive Web Application (PWA) for the Community Digital Innovation Hub (CDIH).



The application is designed to help students enrolled in the CDIH JAMB Success Campus Programme prepare effectively for the Joint Admissions and Matriculation Board (JAMB) Unified Tertiary Matriculation Examination (UTME).



The application will provide students with free access to JAMB past questions, explanations, and structured answers across their selected subjects.



The goal is to eliminate the financial barrier associated with paid JAMB preparation applications and provide an accessible, reliable learning platform for secondary school students.



Product philosophy: Free education. Accessible learning. Better JAMB preparation.



2. PROBLEM STATEMENT



Students in the JAMB Success Campus Programme by Community Digital Innovation Hub lack dedicated applications they can use to prepare effectively for their JAMB examination.



Although several academic applications, such as TestDriller, ExamGuide, and MySchool, provide JAMB preparation resources, access to some of their features requires payment.



This creates a financial barrier for students who cannot afford paid applications.



CDIH is therefore developing a completely FREE JAMB study application that provides students with access to past examination questions and structured answers, enabling them to study effectively without financial limitations.



3. TARGET USERS



The primary users are secondary school graduates and prospective JAMB candidates, particularly students enrolled in the CDIH JAMB Success Campus Programme.



Design for:



- Students approximately 15–22 years old.

- Users with limited technical experience.

- Students using Android smartphones.

- Students with limited or inconsistent internet connectivity.

- Students who need a simple and distraction-free learning experience.



The interface must be intuitive enough for a secondary school student to understand without requiring technical assistance.



4. FIRST-VERSION FEATURES



IMPORTANT: This is the first version of the application. Do not implement features outside the defined scope.



A. SUBJECT SELECTION



The application must support these five JAMB subjects:



1. Mathematics

2. English Language

3. Chemistry

4. Physics

5. Biology



Display each subject prominently using an identifiable icon, colour, or visual element.



Students should be able to select a subject and access its available study questions.



B. JAMB PAST QUESTIONS



Provide a structured question-reading and studying interface.



Questions should be organised by:



- Subject.

- Examination year.

- Question number.



Each question should contain:



- The actual question text.

- Available answer options (A, B, C, D).

- The correct answer.

- A clear explanation or structured solution where available.

- Examination year.



Support mathematical equations, scientific notation, chemical formulas, and properly formatted text.



For Mathematics and Physics, mathematical expressions must render correctly.



For Chemistry, chemical equations and subscripts/superscripts must be supported.



For English Language, support comprehension passages, vocabulary questions, and other passage-based questions. A comprehension passage should remain visible while the student navigates its associated questions.



C. STUDY MODE



This application is strictly a study application in its first version.



There must be NO:



- Mock examination.

- Timed examination.

- Practice/test section.

- Examination scoring system.

- Competitive leaderboard.



The learning experience should work as follows:



1. Student opens a subject.

2. Student selects an examination year or available question collection.

3. Student views a question and its options.

4. Student attempts to answer mentally or selects an option.

5. Student can reveal the correct answer when ready.

6. Student reads the explanation or solution.

7. Student moves to the next or previous question.



The correct answer must remain hidden until the student chooses to reveal it.



Include a clearly visible Show Answer button.



After revealing the answer, display:



- Correct option.

- Correct answer.

- Explanation/solution.



Allow students to hide the answer again if they want to retry thinking through the question.



Provide simple previous-question and next-question navigation.



D. QUESTION NAVIGATION



Students should be able to:



- Navigate between questions.

- See their current question number.

- See the total number of questions available in the selected collection.

- Jump to a specific question through a question navigator.

- Identify questions they have already opened during the current study session, where practical.



Keep navigation simple and mobile-friendly.



E. OFFLINE FUNCTIONALITY



OFFLINE ACCESS IS A CORE REQUIREMENT, NOT AN OPTIONAL ENHANCEMENT.



The application must work without an internet connection after installation and initial content availability.



Implement:



- Service worker caching.

- Application shell caching.

- Offline fallback.

- Local question storage using IndexedDB.

- Local storage for lightweight preferences.

- Offline access to downloaded question collections.

- Proper cache versioning and update handling.



Students must be able to:



- Open the application offline.

- Browse available subjects offline.

- Access locally available question collections.

- Read questions and reveal answers without internet access.

- Navigate between questions without internet access.



Do not depend on live API calls to retrieve questions during normal offline study.



The application should be installable through Google Chrome using the Add to Home Screen / Install App functionality.



5. USER INTERFACE AND USER EXPERIENCE



Build a beautiful, clean, modern, student-friendly interface.



The design should feel like a professional educational application rather than an ordinary website.



Design direction



- Mobile-first responsive design.

- Minimalist interface.

- Modern typography.

- Comfortable spacing.

- Rounded cards and buttons.

- Clear visual hierarchy.

- Subtle animations.

- Accessible colour contrast.

- Consistent iconography.

- Light theme as the primary theme.



Avoid excessive gradients, unnecessary animations, cluttered dashboards, and complicated navigation.



Use a consistent design system throughout the application.



Suggested application layout



HOME / DASHBOARD



The dashboard should contain:



- CDIH branding and application name.

- A welcoming greeting.

- A brief message encouraging students to study.

- Subject selection cards.

- A Continue Studying section if a previous study session exists.

- Recently accessed subjects or question collections.

- A simple navigation menu.



SUBJECT PAGE



Display:



- Subject name and icon.

- Available examination years.

- Available question collections.

- Total number of questions in each collection.

- A clear Start Studying action.



QUESTION STUDY PAGE



This is the most important screen.



It should contain:



- Subject name.

- Examination year.

- Current question number / total questions.

- Question text.

- Answer options.

- Show Answer button.

- Answer explanation section.

- Previous and Next navigation.

- Question navigator.



Ensure the question text and answer options are easy to read on small Android screens.



6. APPLICATION NAVIGATION



Use a simple navigation structure.



Recommended bottom navigation:



1. Home

2. Subjects

3. About



Do not add unnecessary pages or navigation items.



7. TECHNICAL ARCHITECTURE



Use the following technologies:



Frontend



- React

- Vite

- JavaScript or TypeScript (prefer TypeScript for maintainability)

- Modern CSS or Tailwind CSS.



PWA



- Web App Manifest (manifest.json).

- Service Worker.

- Installable PWA support.

- Offline caching.



Local Data Storage



- IndexedDB for question collections and structured learning content.

- LocalStorage for lightweight preferences and session information.



Use a suitable IndexedDB wrapper if necessary.



Suggested library: Dexie.js.



Mathematical Rendering



- KaTeX or MathJax for mathematical expressions.



8. SUGGESTED PROJECT STRUCTURE



Organise the codebase into reusable, modular components.



Suggested structure:



src/

├── assets/

│   ├── icons/

│   └── images/

│

├── components/

│   ├── common/

│   │   ├── Header

│   │   ├── BottomNavigation

│   │   └── LoadingState

│   │

│   ├── subjects/

│   │   ├── SubjectCard

│   │   └── SubjectGrid

│   │

│   └── questions/

│       ├── QuestionCard

│       ├── AnswerOptions

│       ├── AnswerReveal

│       ├── QuestionNavigator

│       └── QuestionNavigation

│

├── pages/

│   ├── HomePage

│   ├── SubjectsPage

│   ├── SubjectPage

│   ├── StudyPage

│   └── AboutPage

│

├── data/

│   └── subjects

│

├── database/

│   ├── db

│   └── questionRepository

│

├── hooks/

│   ├── useOfflineStatus

│   └── useStudySession

│

├── services/

│   ├── questionService

│   └── offlineService

│

├── utils/

│   └── formatting

│

├── styles/

│   └── global.css

│

├── App

└── main



public/

├── manifest.json

├── service-worker.js

├── icons/

└── offline.html



You may improve this structure where necessary, but maintain clear separation of responsibilities.



9. QUESTION DATA STRUCTURE



Design the application around structured question data.



A question should support a structure similar to:



{

"id": "math-2024-001",

"subject": "Mathematics",

"year": 2024,

"questionNumber": 1,

"questionText": "Question text goes here",

"options": {

"A": "Option A",

"B": "Option B",

"C": "Option C",

"D": "Option D"

},

"correctAnswer": "B",

"explanation": "A clear explanation of the correct answer.",

"collectionId": "math-2024"

}



The schema must also support:



- Comprehension passages.

- Mathematical expressions.

- Images and image references.

- Chemical equations.

- Questions without explanations where an explanation has not yet been provided.



Do not hardcode questions directly into UI components.



Keep the data layer independent of the presentation layer.



10. CONTENT MANAGEMENT AND FUTURE EXPANSION



Although the first version does not require an administrative dashboard, the architecture must make it easy to introduce one later.



The question repository should support importing and updating question collections independently of the UI.



Design the data layer so that question collections can eventually be:



- Imported from JSON.

- Updated remotely.

- Downloaded for offline use.

- Categorised by subject and year.



Do not introduce a complicated backend or authentication system in this first version unless absolutely necessary.



11. BRANDING



Organisation: Community Digital Innovation Hub (CDIH).



Programme: JAMB Success Campus.



The application should clearly communicate that it is an educational initiative powered by CDIH.



Suggested application identity:



CDIH JAMB Study



Tagline: Learn to succeed in JAMB.



Include a simple About section explaining that the application is provided free of charge by CDIH to support students preparing for their JAMB UTME.



12. PERFORMANCE AND ACCESSIBILITY



The application must:



- Load quickly on low-end Android smartphones.

- Work smoothly on limited network connections.

- Minimise unnecessary JavaScript.

- Avoid downloading all large assets unnecessarily.

- Use responsive images.

- Provide clear loading, empty, and error states.

- Have accessible buttons and readable text.

- Maintain a consistent experience across mobile, tablet, and desktop.



13. IMPORTANT DEVELOPMENT RULES



1. Do not create a mock examination or practice mode.

2. Do not implement payment or subscription functionality.

3. Do not require students to create accounts.

4. Do not require an internet connection for normal study activities.

5. Do not use placeholder buttons that do nothing.

6. Do not hardcode question content into UI components.

7. Do not make the interface unnecessarily complicated.

8. Do not sacrifice offline functionality for visual appearance.

9. Do not introduce unnecessary backend dependencies.

10. Ensure that all implemented navigation and interactions work.



14. ACCEPTANCE CRITERIA



The first version is considered successful when:



- A student can install the application from Chrome.

- The application launches from the Android home screen.

- All five subjects are accessible.

- Students can browse available examination years.

- Students can open and study questions.

- Correct answers remain hidden until requested.

- Students can reveal and hide answers.

- Explanations are displayed properly.

- Students can navigate between questions.

- Mathematical and scientific content renders correctly.

- Available question collections remain accessible offline.

- The application works after completely disconnecting from the internet.

- The interface is responsive and easy for secondary school students to understand.



15. FINAL INSTRUCTION



Build the complete first version of this application.



Prioritise functionality, offline reliability, simplicity, and a polished mobile experience.



Start by establishing the application structure, design system, navigation, subject pages, and question study interface.



Then implement the local question database, PWA installation, and offline functionality.



Do not simply create a static UI prototype. All buttons, navigation, question interactions, answer reveals, and offline features must be functional.



Where actual JAMB question data has not been supplied, use a small set of clearly labelled demonstration questions for testing the application. Never present fabricated questions as authentic JAMB past questions.



The final product should be a functional, installable, offline-first educational PWA that CDIH can confidently distribute to its JAMB Success Campus students.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/3d6433d8-aca3-4b3b-ab0a-f26f49be2b89).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
