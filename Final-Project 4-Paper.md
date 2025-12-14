## Final Project 4 Paper

**Syed Fardeen**  
**McMaster University**

---

## 1. Introduction

### 1.1 Project Overview
This project was assigned by the university, and at first I wasn’t even sure what a code snippet manager was supposed to be. Whenever I needed help with code in the past, I would usually reference YouTube tutorials or GitHub repositories to figure out how to implement a certain functionality. Through this project, I discovered that code snippets are just as useful, if not more. They provide small, focused sections of code that perform specific tasks, which can then be integrated into larger projects.

For example, if you wanted to implement a Quicksort algorithm, you could simply go to the snippet manager and then find the Quicksort snippet, and then adapt it into my project. This realization made me see the snippet manager as a kind of personal library of reusable building blocks. It’s not just an academic exercise — I plan to actually use this tool going forward to create and store snippets that will help me write code faster and reference solutions more efficiently.

### 1.2 Problem Statement
My process of starting a project before this project was to search YouTube tutorials or GitHub repositories whenever I needed help with a specific functionality or even a quick google search. The problem with that approach is that it’s slow and inconsistent, I often waste time scrolling through videos or repos just to find a small piece of code I need.

Snippets solve this problem directly. They act as reusable building blocks: small, focused pieces of code that can be stored, tagged, and retrieved quickly. Instead of re‑searching the same functionality over and over, I can keep my own curated library. This makes my workflow faster, more organized, and more professional.

### 1.3 Goals and Objectives
My main goals with this project were to deliver a professional‑looking site that met the requirements, keep the folder structure clean and straightforward, and integrate the Gemini API for auto‑tagging. Since the functionality was relatively simple, I focused more on UI polish, clean coding, and adding dark mode as a finishing touch. By this point, I had become very comfortable with Firebase, so I leaned on that confidence to spend more time refining the design rather than struggling with backend setup.

---

## 2. Design and Architecture

### 2.1 UI/UX Design
Since the functionality was simple, I put most of my effort into design and user experience. My thinking was: if the features are basic, then the site should at least look polished and pleasant to use.

- **Theme:** I reused styles from earlier projects but refined them with more control.  
- **Structure:** I kept the folder layout straightforward and avoided unnecessary files.  
- **Dark Mode:** Added again, just like in Project 3, because it makes the app feel complete.  
- **Responsiveness:** Tailwind CSS helped keep spacing, fonts, and colors consistent without me fiddling endlessly.  
- **Clarity:** Layouts were kept simple, with forms and dashboards that are easy to navigate.  

### 2.2 System Architecture
I kept the system simple on purpose:

- **Frontend:** React + TypeScript with Vite and Tailwind CSS.  
- **Backend:** Firebase Authentication, Firestore for storing snippets, and Hosting for deployment.  
- **AI Service:** Gemini API for auto‑tagging. I kept the integration minimal — just enough to generate tags reliably.  

---

## 3. Implementation

### 3.2 Technical Challenges and Growth
By this point in my four‑project journey, Firebase had become second nature. Authentication, Firestore, and deployment were things I could handle with confidence.

The one tricky part was integrating the Gemini API for the auto‑tagging feature. I hadn’t had much time working with Gemini yet, so I was still getting used to how it worked. Figuring out the prompts, handling JSON responses, and making sure the tags came back in a usable format took some trial and error.

I overcame these challenges by revisiting my own Gemini API work from Project 3, watching videos, and checking GitHub repositories where other developers had implemented Gemini. By piecing together those references and testing step by step, I was able to get the auto‑tagging feature working reliably.

---

## 4. Testing
I tested the project manually by running `npm run dev` and checking every aspect to make sure it was functional and the UI made sense. I verified CRUD operations for snippets, authentication flows, and the auto‑tagging feature.

- **Authentication:** Signing up, logging in, guest mode, and handling errors.  
- **Snippet Operations:** Creating, editing, deleting, and searching snippets.  
- **Auto‑Tagging:** Checking that Gemini returned usable tags.  
- **UI Elements:** Placement of search bar, dark mode toggle, and new snippet button.  
- **Benchmarking:** Compared against other snippet management sites to make sure mine felt modern.  

---

## 5. Results and Discussion

### 5.1 Results
The final outcome of this project shows the progress I have made since my first project. Over time, I have learned to make my code more compact and refined, and I have started focusing more on UI aspects rather than just functionality.

This project demonstrates my growth with Firebase and my ability to integrate APIs like Gemini. I genuinely plan to use all four of the projects I have completed so far, and this Snippet Manager will be especially useful in my workflow.

Looking forward, I now see React, WebSocket, and Firebase as my framework of choice. These technologies have become familiar and reliable, and I will continue to use them in future projects.

### 5.2 Discussion
The Snippet Manager not only met its requirements but also showed how far I’ve come since my first project. I now approach development with a stronger focus on clean code, UI polish, and professional presentation, rather than just functionality.

The journey across all four projects has given me confidence with Firebase, introduced me to integrating APIs like Gemini, and helped me discover the frameworks and workflows I prefer. More importantly, it taught me persistence and the value of refining my work until it feels complete.

---

## 6. Conclusion
This project achieved what I set out to do: deliver a professional‑looking, functional snippet manager that I can actually use in my own workflow. It reflects my growth as a developer, from struggling with basics in my first project to confidently building and deploying applications with Firebase and React.

The integration of Gemini for auto‑tagging pushed me to learn something new, while the UI polish and dark mode feature showed my focus on presentation and user experience. Together, these elements demonstrate not just technical ability but also the mindset of delivering complete, professional projects.

Going forward, I plan to continue building applications that fill real needs, using the skills and philosophies I’ve developed across these four projects. This Snippet Manager is not just a final assignment — it’s a tool I will keep using, and a milestone in my journey as a developer.
