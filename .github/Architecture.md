 Technical Architecture Document: AI-Powered Developer Portfolio1. Executive Summary & Core ObjectivesGoal: Build an enterprise-grade, highly interactive portfolio web application that showcases 3 years of software engineering experience, React/TypeScript mastery, PWA expertise, and AI engineering capabilities.  Key Differentiator: Features an embedded AI Recruiter Assistant capable of answering questions about your resume, work history at Emerson, and tech stack in real-time.  2. Technical Stack MatrixLayerTechnologyFrontend FrameworkReact.js (v18+) with TypeScriptUI Library & StylingMaterial UI (MUI v5), Emotion, Framer MotionState ManagementReact Context API (Theme/UI) + Redux Toolkit (Data State)AI IntegrationAzure OpenAI API / OpenAI GPT-4o-miniBackend & Serverless APINode.js / Express or Vercel Serverless FunctionsTesting FrameworkJest + React Testing Library (RTL)Deployment & CI/CDVercel, GitHub Actions (Automated Lint & Test Pipelines)3. System Architecture & Data Flow+-----------------------------------------------------------------------------------+
|                                 FRONTEND (React + TS)                             |
|  +--------------------+   +-----------------------+   +------------------------+  |
|  | Portfolio Sections |   |  Interactive Sandbox  |   | AI Chatbot Drawer UI   |  |
|  +--------------------+   +-----------------------+   +------------------------+  |
+---------------------------------------|-------------------------------------------+
                                        | HTTP REST Requests
                                        v
+-----------------------------------------------------------------------------------+
|                              BACKEND / API LAYER                                  |
|  +-----------------------------------------------------------------------------+  |
|  | Express / Vercel Serverless Function (/api/chat)                            |  |
|  | - System Prompt Injector (Resume context + Emerson background)              |  |
|  | - Rate Limiter & Sanitizer                                                  |  |
|  +-----------------------------------------------------------------------------+  |
+---------------------------------------|-------------------------------------------+
                                        | HTTPS / REST
                                        v
+-----------------------------------------------------------------------------------+
|                               EXTERNAL AI AGENT                                   |
|                         Azure OpenAI / OpenAI API Endpoint                        |
+-----------------------------------------------------------------------------------+
4. Detailed Feature Specification4.1 Frontend UI/UX ModulesHero Section:High-impact headline: Software Engineer | React.js, Full Stack & AI Specialist.Quick links to GitHub, LinkedIn, Email, and downloadable Resume PDF.  Call-to-action (CTA) buttons: "Chat with AI Recruiter" & "Explore Projects".Interactive AI Recruiter Assistant (Floating Widget & Drawer):Persistent floating action button (FAB) at bottom-right corner.Slide-out MUI Drawer containing chat history, typing indicators, and quick suggestion chips.System-prompted to accurately answer recruiter queries regarding your experience, tech stack, and availability.Interactive Component Sandbox:Live mini-playground where recruiters can tweak props (e.g., density, themes, features) on a custom MUI data component to see live React state changes.Experience & Certifications Timeline:Visual timeline showcasing your role at Emerson and certifications in AI, MERN, and Python.  Projects Showcase:Filterable cards displaying live demo URLs, GitHub repository links, and key technical specs (e.g., test coverage %, PWA status).Contact Module:Form built with validation (Formik/Yup or MUI controlled inputs) integrated with EmailJS/Formspree.4.2 Backend & API LayerPOST /api/chat Endpoint:Receives chat messages from the frontend drawer.Inject strict system prompts containing your structured background data.Forwards payloads to OpenAI/Azure OpenAI and streams or returns the response back to the client.Security & Optimization:API Key hiding using .env variables (never exposed on the client side).Request rate-limiting to prevent API quota abuse.5. UI Component HierarchyPlaintextApp
├── ThemeProvider (Dark / Light Mode)
├── Navbar (Sticky header, navigation, theme toggle)
├── Hero
├── About (Experience breakdown & skills chips)
├── InteractiveSandbox (Live UI control demo)
├── Projects (Project Cards grid)
├── Contact (Validated Form)
├── Footer
└── AIChatDrawer (Global floating trigger & drawer overlay)
6. Testing, CI/CD, & Deployment StrategyTesting Rules (TDD):Unit tests for core UI components using @testing-library/react.Integration tests for the Chat Drawer component (mocking API responses).Target coverage: 80%+.Deployment Pipeline:GitHub Repository: Code versioning and pull request checks.GitHub Actions: Automatically run ESLint and Jest tests on every push to main.Vercel Hosting: Automatic builds and zero-downtime deployment upon passing GitHub tests.