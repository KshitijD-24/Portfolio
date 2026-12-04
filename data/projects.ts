import type { Project } from "@/types";

/**
 * Case studies — from Kshitij Dorage's resume.
 * Add real screenshots via `screenshots: [{ src: "/images/corporate-1.webp", alt: "…" }]`
 * and an external link via `link: { label: "Open in Figma", href: "https://…" }`.
 * Do not add client names or metrics you can't share.
 */
export const projects: Project[] = [
  {
    id: "bmt-travel",
    name: "BMT (Book My Ticket) — Travel Booking Platform",
    category: "Travel booking · B2B Web",
    overview:
      "A B2B travel booking platform that lets travel agents search, quote, book and manage flights, hotels and sightseeing for their clients — with a separate admin side to run the platform.",
    role: "UI/UX Designer · UnitresTech Solutions",
    technologies: ["Figma", "B2B Dashboards", "User Flows", "Design System", "Developer Handoff"],
    problem:
      "When a client asks for a flight or hotel, agents compare many options across suppliers, build a quotation with their margin, wait for the client to choose and then book — work that usually happens across spreadsheets, PDFs and messages.",
    solution:
      "An end-to-end quotation flow inside one dashboard: the agent creates a customer request, compares and pins 4–5 options, adds their markup, sends a quotation PDF to the client and books the option the client picks.",
    features: [
      "Quotation flow: customer request → compare & pin 4–5 options → markup → quotation PDF → book the client’s choice",
      "Flight search for one-way, round-trip and multi-city trips with fare comparison",
      "4-step flight booking with seat selection, plus cancellation and date-change screens",
      "Hotel module: search, hotel details, room types and plans, cancellation policies and multi-room combo bookings",
      "Separate experiences for agents and admins",
    ],
    outcomes: [
      "Reusable component library keeping 250+ screens and components consistent",
      "Designs delivered through reviews and developer handoff with developers and product managers",
    ],
    screenshots: [
      { kind: "video", src: "/images/projects/bmt/flow.mp4", poster: "/images/projects/bmt/flow-poster.jpg", thumb: "/images/projects/bmt/thumbs/flow.webp", alt: "BMT — flight & hotel booking flow, start to end" },
      { kind: "screen", src: "/images/projects/bmt/flight-results.webp", thumb: "/images/projects/bmt/thumbs/flight-results.webp", alt: "BMT — flight results, pin fares to quote" },
      { kind: "screen", src: "/images/projects/bmt/flight-quotation.webp", thumb: "/images/projects/bmt/thumbs/flight-quotation.webp", alt: "BMT — flight quotation PDF with options" },
      { kind: "screen", src: "/images/projects/bmt/hotel-results.webp", thumb: "/images/projects/bmt/thumbs/hotel-results.webp", alt: "BMT — hotel results across suppliers" },
      { kind: "screen", src: "/images/projects/bmt/hotel-details.webp", thumb: "/images/projects/bmt/thumbs/hotel-details.webp", alt: "BMT — hotel details, rooms & plans" },
    ],
    mockup: "dashboard",
  },
  {
    id: "corporate-banking",
    name: "Corporate Banking & Admin Panel",
    category: "Enterprise B2B · Web",
    overview:
      "Two connected products: an Admin Panel where bank staff onboard corporate companies and create their accounts, and the Corporate Banking dashboard those companies then use to manage multiple accounts, bulk payments and approvals in one place.",
    role: "UI/UX Designer · IDSSPL Technologies",
    technologies: ["Figma", "Dashboard Design", "Design System", "Prototyping"],
    problem:
      "Before a company can bank online, the bank has to onboard it, open its accounts and set up its users. After that, company accountants and finance teams juggle many accounts, bulk payments and multi-person approvals — dense financial information that must stay readable, with every transaction authorised securely.",
    solution:
      "An Admin Panel that walks bank staff through onboarding a company, creating its accounts and users and assigning roles — connected to a Corporate Banking dashboard with role-based flows (maker, checker and approver) and data-heavy screens organised with clear filters, tables and visual hierarchy.",
    features: [
      "Admin Panel: onboard corporate companies, create their accounts and users, assign roles",
      "Corporate dashboard: multi-account management in one place",
      "Bulk payments",
      "Maker → checker → approver authorisation flows",
      "Account summaries, transaction history and reports with clear filters and tables",
    ],
    outcomes: [
      "One connected journey from bank-side onboarding to day-to-day corporate banking",
      "Secure, role-based transaction authorisation for corporate teams",
    ],
    variants: [
      {
        "category": "Enterprise B2B · Web",
        "role": "UI/UX Designer · IDSSPL Technologies",
        "technologies": [
          "Figma",
          "User Flows",
          "Information Architecture",
          "Design System",
          "Prototyping"
        ],
        "mockup": "dashboard",
        "id": "corporate-banking-client",
        "name": "Corporate Banking",
        "tabLabel": "Corporate Banking",
        "overview": "A banking workspace for corporate finance teams to view accounts, prepare payments and review transactions through maker and checker flows.",
        "problem": "Corporate finance teams need to work across multiple accounts and payment types while keeping batch details, approval ownership and transaction status clear.",
        "solution": "A cash overview, consistent payment forms, structured payroll validation and a dedicated checker queue connect preparation, review and submission.",
        "features": [
          "Corporate ID, user credentials and identity verification screens",
          "Cash position, inflow, outflow, recent transactions and alerts",
          "Account overview and account statements",
          "One-time, vendor and bulk payroll payment flows with review and submission",
          "Checker queues and payment details for review and authorization",
          "Beneficiaries, scheduled payment details and banking service requests"
        ],
        "outcomes": [
          "Designed the journey from sign-in and cash overview to payroll submission and checker review",
          "Made payment totals, validation results, checker assignment and submission references visible at the relevant steps",
          "Used consistent navigation, tables, status labels and feedback across the corporate banking screens"
        ],
        "story": {
          "mobileCardHeight": 600,
          "role": {
            "org": "IDSSPL Technologies",
            "lead": "UI/UX Designer for Corporate Banking — shaping account visibility, payment preparation, payroll submission and checker review.",
            "steps": [
              "User flows",
              "Wireframes",
              "UI design",
              "Prototyping"
            ]
          },
          "techCaption": "Designed in Figma with reusable web UI patterns and connected user flows.",
          "problem": {
            "meta": "The corporate finance challenge",
            "lead": "Teams manage multiple accounts and payment types. Each transaction needs a clear owner, review path and status.",
            "points": [
              "Cash and transaction activity span several accounts",
              "Payroll files need validation before submission",
              "Makers and checkers need clear handoffs"
            ]
          },
          "solution": {
            "meta": "From overview to checker review",
            "lead": "A cash overview, guided payment steps and a dedicated approval queue connect the corporate banking journey.",
            "meterLabel": "Payment journey",
            "meterRight": "Prepare · validate · review · submit",
            "meterValue": 100,
            "ops": [
              "Account overview",
              "Prepare payroll",
              "Review batch",
              "Checker review"
            ],
            "note": "Validation, totals, checker assignment and a submission reference at the right steps."
          },
          "features": [
            {
              "label": "Sign-in & identity verification",
              "icon": "login"
            },
            {
              "label": "Accounts, cash flow & statements",
              "icon": "list"
            },
            {
              "label": "Single, vendor & payroll payments",
              "icon": "transfer"
            },
            {
              "label": "Checker review & authorization",
              "icon": "handover"
            },
            {
              "label": "Beneficiaries & scheduled payments",
              "icon": "onboard"
            },
            {
              "label": "Banking service requests",
              "icon": "receipt"
            }
          ],
          "outcomes": [
            "Designed the journey from sign-in and cash overview to payroll submission and checker review",
            "Made payment totals, validation results, checker assignment and submission references visible at the relevant steps",
            "Used consistent navigation, tables, status labels and feedback across the corporate banking screens"
          ]
        },
        "screenshots": [
          {
            "kind": "video",
            "bare": true,
            "src": "/images/projects/corporate-banking/corporate/flow.mp4",
            "poster": "/images/projects/corporate-banking/corporate/flow-poster.jpg",
            "thumb": "/images/projects/corporate-banking/corporate/thumbs/flow.webp",
            "alt": "Corporate Banking — design walkthrough"
          },
          {
            "bare": true,
            "src": "/images/projects/corporate-banking/corporate/slide-dashboard.webp",
            "thumb": "/images/projects/corporate-banking/corporate/thumbs/slide-dashboard.webp",
            "alt": "Corporate Banking — cash overview"
          },
          {
            "bare": true,
            "src": "/images/projects/corporate-banking/corporate/slide-payroll.webp",
            "thumb": "/images/projects/corporate-banking/corporate/thumbs/slide-payroll.webp",
            "alt": "Corporate Banking — payroll payment"
          },
          {
            "bare": true,
            "src": "/images/projects/corporate-banking/corporate/slide-approvals.webp",
            "thumb": "/images/projects/corporate-banking/corporate/thumbs/slide-approvals.webp",
            "alt": "Corporate Banking — checker review"
          },
          {
            "kind": "laptops",
            "src": "/images/projects/corporate-banking/corporate/accounts.webp",
            "thumb": "/images/projects/corporate-banking/corporate/thumbs/laptops.webp",
            "alt": "Corporate Banking — accounts and banking services",
            "screens": [
              {
                "src": "/images/projects/corporate-banking/corporate/accounts.webp",
                "label": "Accounts overview"
              },
              {
                "src": "/images/projects/corporate-banking/corporate/services.webp",
                "label": "Banking services"
              }
            ]
          }
        ],
        "flows": [
          {
            "title": "One-time transfer",
            "steps": [
              "Open Transactions → One-time transfer",
              "Choose the account, beneficiary and amount",
              "Review the payment details",
              "Verify with OTP and view confirmation"
            ]
          },
          {
            "title": "Add a beneficiary",
            "steps": [
              "Open Banking Services → Manage beneficiaries",
              "Choose an IDSSPL Bank or other-bank beneficiary",
              "Enter the beneficiary and account details",
              "Verify with OTP and save the beneficiary"
            ]
          },
          {
            "title": "Review a scheduled payment",
            "steps": [
              "Open the scheduled payments list",
              "Select a payment to view its details",
              "Review the beneficiary, amount and date",
              "Open Edit Details to update the schedule"
            ]
          },
          {
            "title": "Request a cheque book",
            "steps": [
              "Open Banking Services → Cheque book request",
              "Select the account and request details",
              "Review the request and verify with OTP",
              "View confirmation and track the request status"
            ]
          }
        ]
      },
      {
        "category": "Enterprise B2B · Web",
        "role": "UI/UX Designer · IDSSPL Technologies",
        "technologies": [
          "Figma",
          "User Flows",
          "Information Architecture",
          "Design System",
          "Prototyping"
        ],
        "mockup": "dashboard",
        "id": "corporate-banking-admin",
        "name": "Admin Panel",
        "tabLabel": "Admin Panel",
        "overview": "A bank-side workspace for onboarding corporate companies, linking accounts, assigning users and configuring services and approval workflows.",
        "problem": "Bank staff need to connect company records, accounts, user authority and approval rules without losing context between configuration steps.",
        "solution": "A company directory and a staged onboarding flow connect customer lookup, banking access, users and roles, workflows, services and final review.",
        "features": [
          "Company directory with search, filters, KYC and onboarding status",
          "Core Banking customer lookup and review of company and KYC information",
          "Link existing accounts and configure channel access",
          "Create users and assign maker, checker and approver authority",
          "Configure department and company approval workflows",
          "Enable services, review the onboarding configuration and manage company profiles"
        ],
        "outcomes": [
          "Designed company onboarding from customer lookup through banking, user and workflow configuration to final review",
          "Connected the company directory with profiles, linked accounts and user administration",
          "Created consistent step navigation, role controls and status patterns across the Admin Panel"
        ],
        "story": {
          "mobileCardHeight": 600,
          "role": {
            "org": "IDSSPL Technologies",
            "lead": "UI/UX Designer for the Admin Panel — shaping company onboarding, account linking, user authority and approval workflow configuration.",
            "steps": [
              "User flows",
              "Wireframes",
              "UI design",
              "Prototyping"
            ]
          },
          "techCaption": "Designed in Figma with reusable web UI patterns and connected user flows.",
          "problem": {
            "meta": "The bank administration challenge",
            "lead": "A company’s banking access depends on connected records, accounts, people and approval rules.",
            "points": [
              "Company and KYC details need a shared context",
              "Accounts and user authority require careful setup",
              "Workflow stages need the right roles and users"
            ]
          },
          "solution": {
            "meta": "A guided company setup",
            "lead": "A company directory and a staged onboarding flow keep related configuration steps connected.",
            "meterLabel": "Onboarding journey",
            "meterRight": "Company · accounts · users · workflows",
            "meterValue": 100,
            "ops": [
              "Company lookup",
              "Link accounts",
              "Assign roles",
              "Review setup"
            ],
            "note": "Review the company record, banking access, users, services and workflows before submission."
          },
          "features": [
            {
              "label": "Company search, filters & status",
              "icon": "search"
            },
            {
              "label": "Customer lookup & KYC review",
              "icon": "onboard"
            },
            {
              "label": "Linked accounts & channel access",
              "icon": "card"
            },
            {
              "label": "Users, roles & authority",
              "icon": "login"
            },
            {
              "label": "Department approval workflows",
              "icon": "handover"
            },
            {
              "label": "Services, profiles & final review",
              "icon": "receipt"
            }
          ],
          "outcomes": [
            "Designed company onboarding from customer lookup through banking, user and workflow configuration to final review",
            "Connected the company directory with profiles, linked accounts and user administration",
            "Created consistent step navigation, role controls and status patterns across the Admin Panel"
          ]
        },
        "screenshots": [
          {
            "kind": "video",
            "bare": true,
            "src": "/images/projects/corporate-banking/admin/flow.mp4",
            "poster": "/images/projects/corporate-banking/admin/flow-poster.jpg",
            "thumb": "/images/projects/corporate-banking/admin/thumbs/flow.webp",
            "alt": "Admin Panel — design walkthrough"
          },
          {
            "bare": true,
            "src": "/images/projects/corporate-banking/admin/slide-company-list.webp",
            "thumb": "/images/projects/corporate-banking/admin/thumbs/slide-company-list.webp",
            "alt": "Admin Panel — company directory"
          },
          {
            "bare": true,
            "src": "/images/projects/corporate-banking/admin/slide-overview.webp",
            "thumb": "/images/projects/corporate-banking/admin/thumbs/slide-overview.webp",
            "alt": "Admin Panel — company profile"
          },
          {
            "bare": true,
            "src": "/images/projects/corporate-banking/admin/slide-workflows.webp",
            "thumb": "/images/projects/corporate-banking/admin/thumbs/slide-workflows.webp",
            "alt": "Admin Panel — approval workflows"
          },
          {
            "kind": "laptops",
            "src": "/images/projects/corporate-banking/admin/accounts.webp",
            "thumb": "/images/projects/corporate-banking/admin/thumbs/laptops.webp",
            "alt": "Admin Panel — company accounts and user roles",
            "screens": [
              {
                "src": "/images/projects/corporate-banking/admin/accounts.webp",
                "label": "Company accounts"
              },
              {
                "src": "/images/projects/corporate-banking/admin/roles.webp",
                "label": "Users and roles"
              }
            ]
          }
        ],
        "flows": [
          {
            "title": "Manage company accounts",
            "steps": [
              "Find the company in the company directory",
              "Open its profile → Accounts",
              "Review linked accounts and channel access",
              "Check the account configuration for the company"
            ]
          },
          {
            "title": "Review users and authority",
            "steps": [
              "Open the company profile → Users & Roles",
              "Find the user in the company user list",
              "Review maker, checker and approver authority",
              "Check the user’s assigned access and limits"
            ]
          },
          {
            "title": "Review approval workflows",
            "steps": [
              "Open the company profile → Workflows",
              "Select the company or department workflow",
              "Review maker, checker and approver stages",
              "Check the users assigned to each stage"
            ]
          },
          {
            "title": "Review company compliance",
            "steps": [
              "Find the company and check its KYC status",
              "Open the company profile → KYC Documents",
              "Review company documents and verification details",
              "Check the company overview for onboarding status"
            ]
          }
        ]
      }
    ],
    screenshots: [
      { src: "/images/projects/corporate-banking.svg", alt: "Corporate Banking & Admin — overview" },
      { src: "/images/projects/corporate-banking-screens.svg", alt: "Corporate Banking & Admin — key screens" },
      { src: "/images/projects/corporate-banking-detail.svg", alt: "Corporate Banking & Admin — interface detail" },
      { src: "/images/projects/corporate-banking-flow.svg", alt: "Corporate Banking & Admin — user flow" },
      { src: "/images/projects/corporate-banking-kit.svg", alt: "Corporate Banking & Admin — design system" },
    ],
    mockup: "dashboard",
  },
  {
    id: "firstclub",
    name: "FirstClub — Quick Commerce App Redesign",
    category: "E-commerce · Personal project (design & development)",
    overview:
      "A redesign of the FirstClub grocery and café delivery app with a cleaner UI and simpler navigation across Home, Categories, Café, Discover and Orders — built as a working, installable web app.",
    role: "UI/UX Designer & Developer",
    technologies: ["Figma", "HTML", "CSS", "JavaScript", "PWA"],
    problem:
      "The design challenge was to bring everyday groceries, café orders and promotional content into one mobile experience without making product discovery or checkout feel crowded.",
    solution:
      "I organised the app around Home, Categories, Café, Discover and Orders, with shared search and cart controls, a guided checkout, and a working PWA prototype to demonstrate the complete journey.",
    features: [
      "Onboarding with shopping preferences and a demo phone-and-OTP sign-in flow",
      "Grocery categories and café menus with product details, search, voice input, filters and sorting",
      "Discover feed with offers, shoppable videos, brands and curated collections",
      "Cart quantities, savings and delivery totals, saved addresses, and demo UPI, card, cash and wallet checkout",
      "Order confirmation, simulated delivery tracking, order history and reorder",
      "Profile editing, saved offers, videos and collections, notifications, and local device persistence",
    ],
    outcomes: [
      "Built a working prototype from onboarding and product discovery through checkout, confirmation and order tracking",
      "Created consistent mobile screens with reusable navigation, product cards, filters, sheets and feedback states",
      "Implemented an installable PWA with app-shell caching and local storage for cart, preferences and orders",
    ],
    story: {
      mobileCardHeight: 600,
      "role": {
        "org": "Personal project · Design & development",
        "lead": "UI/UX Designer & Developer for FirstClub — designing the mobile shopping experience and building the grocery, café, discovery and ordering flows.",
        "steps": [
          "User flows",
          "UI design",
          "Prototyping",
          "Development"
        ]
      },
      "techCaption": "Designed in Figma. Built with HTML, CSS and vanilla JavaScript, with a service worker and local storage.",
      "problem": {
        "meta": "The shopping challenge",
        "lead": "Groceries, café menus and offers share one app. Shoppers need a clear path from finding a product to placing an order.",
        "points": [
          "Competing content can make browsing feel crowded",
          "Products need clear categories, search and filters",
          "Checkout needs visible costs and clear next steps"
        ]
      },
      "solution": {
        "meta": "One connected shopping journey",
        "lead": "Five clear tabs, shared shopping controls and a guided checkout connect discovery to order confirmation.",
        "meterLabel": "Prototype journey",
        "meterRight": "Browse · cart · checkout · track",
        "meterValue": 100,
        "ops": [
          "Browse products",
          "Explore Discover",
          "Review cart",
          "Track order"
        ],
        "note": "Built as an interactive PWA with demo login, payments and delivery tracking."
      },
      "features": [
        {
          "label": "Onboarding & shopping preferences",
          "icon": "onboard"
        },
        {
          "label": "Search, voice, filters & sorting",
          "icon": "search"
        },
        {
          "label": "Grocery categories & café menus",
          "icon": "shopping"
        },
        {
          "label": "Offers, videos, brands & collections",
          "icon": "video"
        },
        {
          "label": "Cart, addresses & demo checkout",
          "icon": "receipt"
        },
        {
          "label": "Order tracking, history & reorder",
          "icon": "tracking"
        }
      ],
      "outcomes": [
        "Built a working prototype from onboarding and product discovery through checkout, confirmation and order tracking",
        "Created consistent mobile screens with reusable navigation, product cards, filters, sheets and feedback states",
        "Implemented an installable PWA with app-shell caching and local storage for cart, preferences and orders"
      ]
    },
    screenshots: [
      { kind: "video", bare: true, src: "/images/projects/firstclub/flow.mp4", poster: "/images/projects/firstclub/flow-poster.jpg", alt: "FirstClub — login to order placed" },
      { bare: true, src: "/images/projects/firstclub/slide-home.webp", alt: "FirstClub — Home: everyday essentials" },
      { bare: true, src: "/images/projects/firstclub/slide-cafe.webp", alt: "FirstClub — Café: fresh brews and bites" },
      { bare: true, src: "/images/projects/firstclub/slide-checkout.webp", alt: "FirstClub — Checkout: review and confirm" },
      { bare: true, src: "/images/projects/firstclub/slide-screens.webp?v=categories-cafe-discover", alt: "FirstClub — Categories, Café and Discover" },
    ],
    mockup: "mobile-app",
  },
  {
    id: "internet-banking",
    name: "Internet Banking — Web Dashboard",
    category: "Retail banking · Web",
    overview: "A retail internet banking dashboard for account overview, fund transfers, bill payments and statements.",
    role: "UI/UX Designer · IDSSPL Technologies",
    technologies: ["Figma", "User Flows", "Wireframing", "Prototyping"],
    problem: "Retail customers want to move money and pay bills quickly — but every step also has to feel safe.",
    solution:
      "Simplified transfer and beneficiary flows with fewer, clearer steps, plus security-focused screens — login, OTP verification and confirmation states — designed to build trust.",
    features: ["Account overview", "Fund transfers & beneficiaries", "Bill payments", "Statements", "Login, OTP verification and confirmation states"],
    outcomes: ["Reduced steps in transfer and beneficiary flows", "Made each transaction step clearer"],
    story: {
      role: {
        org: "IDSSPL Technologies",
        lead: "UI/UX Designer for the retail internet banking web dashboard — accounts, transfers, cards, investments and self-service.",
        steps: ["User flows", "Wireframes", "UI design", "Prototyping"],
      },
      techCaption: "Designed and prototyped in Figma for large desktop screens.",
      problem: {
        meta: "At the desk",
        lead: "Customers want to move money and pay bills quickly — but every step also has to feel safe.",
        points: ["Long, confusing transfer forms", "Too many steps between login and payment", "Little feedback that money moved safely"],
      },
      solution: {
        meta: "Fewer, clearer steps",
        lead: "A dashboard that shows every balance at once, with transfers one click away and security built into each step.",
        meterLabel: "Transfer flow",
        meterRight: "Details · review · OTP",
        meterValue: 100,
        ops: ["Quick transfer", "Pay bills", "Card controls", "Invest"],
        note: "Login OTP · transfer OTP · a clear success receipt",
      },
      features: [
        { label: "Secure login with captcha & OTP", icon: "login" },
        { label: "Dashboard with every balance", icon: "list" },
        { label: "Fund transfer, beneficiaries & bills", icon: "transfer" },
        { label: "Debit card limits & controls", icon: "card" },
        { label: "FDs, RDs, mutual funds & loans", icon: "deposit" },
        { label: "Self-service banking requests", icon: "receipt" },
      ],
      outcomes: [
        "Reduced steps in transfer and beneficiary flows",
        "Made each transaction step clearer with OTP and confirmation states",
        "One consistent web design system across every module",
      ],
    },
    flows: [
      { title: "One-time transfer", steps: ["Log in with User ID and OTP", "Open Fund Transfer", "Enter beneficiary and amount", "Verify with OTP and get a receipt"] },
      { title: "Manage a debit card", steps: ["Open Cards → Debit Cards", "Check today's usage and limits", "Switch card controls on or off", "Block or change PIN if needed"] },
      { title: "Open a fixed deposit", steps: ["Open Investment Products", "Compare FD types and rates", "View details and choose tenure", "Confirm and track maturity"] },
      { title: "Raise a service request", steps: ["Open Banking Services", "Pick a request, e.g. cheque book", "Verify with OTP", "Track the request status"] },
    ],
    screenshots: [
      { kind: "video", bare: true, src: "/images/projects/ibank/flow-v2.mp4", poster: "/images/projects/ibank/flow-poster.jpg", thumb: "/images/projects/ibank/thumbs/flow.webp", alt: "Internet Banking — fund transfer flow, login to success" },
      { bare: true, src: "/images/projects/ibank/slide-hero.webp", thumb: "/images/projects/ibank/thumbs/slide-hero.webp", alt: "Internet Banking — debit cards" },
      { bare: true, src: "/images/projects/ibank/slide-cover.webp", thumb: "/images/projects/ibank/thumbs/slide-cover.webp", alt: "Internet Banking — spending insights" },
      { bare: true, src: "/images/projects/ibank/slide-callouts.webp", thumb: "/images/projects/ibank/thumbs/slide-callouts.webp", alt: "Internet Banking — investment portfolio" },
      { kind: "laptops", src: "/images/projects/ibank/services.webp", thumb: "/images/projects/ibank/thumbs/laptops.webp", alt: "Internet Banking — banking services & investment products", screens: [{ src: "/images/projects/ibank/services.webp", label: "Banking services" }, { src: "/images/projects/ibank/invest-products.webp", label: "Investment products" }] },
    ],
    mockup: "web-app",
  },
  {
    id: "mobile-banking",
    name: "Mobile Banking — Mobile App",
    category: "Retail banking · iOS & Android",
    overview: "A mobile banking app covering onboarding, account balance, transfers, UPI / payments and transaction history.",
    role: "UI/UX Designer · IDSSPL Technologies",
    technologies: ["Figma", "Mobile-First Design", "Interactive Prototyping", "Micro-interactions"],
    problem: "Everyday banking on a phone has to work one-handed, at a glance, for every kind of user.",
    solution: "Mobile-first layouts with thumb-friendly navigation, clear CTAs and consistent components, validated with interactive prototypes.",
    features: ["Onboarding", "Account balance", "Transfers & UPI payments", "Transaction history", "Interactive prototypes with micro-interactions"],
    outcomes: ["Thumb-friendly navigation and clear CTAs across the app", "Interactive prototypes ready for testing and developer handoff"],
    story: {
      role: {
        org: "IDSSPL Technologies",
        lead: "UI/UX Designer for the retail mobile banking app — from onboarding and login to payments, cards, deposits and account services.",
        steps: ["User flows", "UI design", "Prototyping", "Dev handoff"],
      },
      techCaption: "Designed mobile-first in Figma, with interactive prototypes and micro-interactions.",
      problem: {
        meta: "On the go",
        lead: "Banking on a phone has to work one-handed, at a glance, for every kind of user.",
        points: ["Money tasks buried in deep menus", "Payments that feel slow or unsafe", "Cards and limits hard to control"],
      },
      solution: {
        meta: "Thumb-first banking",
        lead: "A dark, card-led home with balance up top and every money task one tap away.",
        meterLabel: "Taps to pay a contact",
        meterRight: "Fast & secure",
        meterValue: 90,
        ops: ["Scan & pay", "Pay contact", "Card controls", "Deposits"],
        note: "MPIN / fingerprint login · a clear receipt after every payment",
      },
      features: [
        { label: "MPIN & fingerprint login", icon: "login" },
        { label: "Pay contacts, UPI & bank transfer", icon: "transfer" },
        { label: "Scan & pay any UPI QR", icon: "collect" },
        { label: "Cards: controls, limits & block", icon: "card" },
        { label: "Fixed & recurring deposits", icon: "deposit" },
        { label: "Statements, auto-pay & rewards", icon: "rewards" },
      ],
      outcomes: [
        "Thumb-friendly navigation and clear CTAs across the app",
        "One consistent dark design system for every screen",
        "Interactive prototypes ready for testing and developer handoff",
      ],
    },
    flows: [
      { title: "Pay a contact", steps: ["Log in with MPIN", "Tap Pay Contact on Home", "Pick a contact and enter amount", "Pay and share the receipt"] },
      { title: "Control a card", steps: ["Open My Cards", "Tap Card Controls", "Switch online, ATM or POS use", "Set spending limits"] },
      { title: "Open a fixed deposit", steps: ["Open Fixed Deposits", "Tap Open New FD", "Choose amount and tenure", "Confirm with MPIN"] },
      { title: "Set up auto-pay", steps: ["Open Auto-Pay", "Set Up New Auto-Pay", "Review and confirm", "Manage active mandates"] },
    ],
    screenshots: [
      { kind: "video", bare: true, src: "/images/projects/mbank/flow.mp4", poster: "/images/projects/mbank/flow-poster.jpg", thumb: "/images/projects/mbank/thumbs/flow.webp", alt: "Mobile Banking — pay a contact, start to finish" },
      { bare: true, src: "/images/projects/mbank/slide-hero.webp", thumb: "/images/projects/mbank/thumbs/slide-hero.webp", alt: "Mobile Banking — my cards" },
      { bare: true, src: "/images/projects/mbank/slide-cover.webp", thumb: "/images/projects/mbank/thumbs/slide-cover.webp", alt: "Mobile Banking — account statement" },
      { bare: true, src: "/images/projects/mbank/slide-callouts.webp", thumb: "/images/projects/mbank/thumbs/slide-callouts.webp", alt: "Mobile Banking — card controls" },
      { kind: "phones", src: "/images/projects/mbank/autopay.webp", thumb: "/images/projects/mbank/thumbs/trio.webp", alt: "Mobile Banking — auto-pay, rewards & deposits", screens: [{ src: "/images/projects/mbank/autopay.webp", label: "Auto-pay" }, { src: "/images/projects/mbank/rewards.webp", label: "Rewards" }, { src: "/images/projects/mbank/fixed-deposits.webp", label: "Fixed deposits" }] },
    ],
    mockup: "mobile-app",
  },
  {
    "id": "core-banking",
    "name": "Core Banking Solution (CBS)",
    "category": "Banking back-office · Web",
    "overview": "A core banking workspace for bank employees, connecting customer profiles, staff records, head-office masters, locker services and daily transactions.",
    "role": "UI/UX Designer · IDSSPL Technologies",
    "technologies": [
      "Figma",
      "Information Architecture",
      "Design System",
      "Interactive Prototyping",
      "Desktop UI Design"
    ],
    "problem": "Bank employees work across detailed records, configuration modules and transaction tasks. Dense tables and long forms need clear navigation, visible context and consistent controls.",
    "solution": "A shared desktop interface combines structured tables, module shortcuts, grouped bilingual forms and a customer overview with clear status indicators.",
    "features": [
      "User Master with staff roles, status and branch assignments",
      "Head-office master directory with search and recently used modules",
      "Locker details grouped by locker, linked account and customer information",
      "Transaction shortcuts for cash, RTGS, transfers and loan-related tasks",
      "Customer overview with account relationships, KYC, alerts and activity",
      "English and Marathi labels across operational screens"
    ],
    "outcomes": [
      "Designed five connected operational views for branch and head-office staff",
      "Organized dense records and forms into consistent tables, cards and sections",
      "Made customer status, KYC alerts and account relationships visible in one profile"
    ],
    "mockup": "data-table",
    "screenshots": [
      {
        "kind": "screen",
        "screenAspectRatio": 1.7777777778,
        "src": "/images/projects/cbs/user-master.webp",
        "thumb": "/images/projects/cbs/thumbs/user-master.webp",
        "alt": "User Master",
        "description": "Review staff contact details, account status, roles and branch assignments in one structured table.",
        "presentation": {
          "eyebrow": "Staff administration",
          "headline": "Every user.\nA clear role.",
          "layout": "split",
          "calloutLabel": "USER MASTER",
          "calloutValue": "Status · Role · Branch"
        }
      },
      {
        "kind": "screen",
        "screenAspectRatio": 1.7777777778,
        "src": "/images/projects/cbs/head-office-masters.webp",
        "thumb": "/images/projects/cbs/thumbs/head-office-masters.webp",
        "alt": "Head Office Masters",
        "description": "Find head-office configuration modules through search, All Masters and Recently Used shortcuts.",
        "presentation": {
          "eyebrow": "Head-office configuration",
          "headline": "Find the master.\nKeep work moving.",
          "layout": "center",
          "calloutLabel": "MASTER DIRECTORY",
          "calloutValue": "Search. Browse. Open."
        }
      },
      {
        "kind": "screen",
        "screenAspectRatio": 1.7777777778,
        "src": "/images/projects/cbs/locker-account.webp",
        "thumb": "/images/projects/cbs/thumbs/locker-account.webp",
        "alt": "Locker Account Details",
        "description": "Group locker identifiers, linked customer accounts, contact details and nominee options in a bilingual form.",
        "presentation": {
          "eyebrow": "Locker services",
          "headline": "Every locker detail,\nin one place.",
          "layout": "split",
          "calloutLabel": "LINKED INFORMATION",
          "calloutValue": "Locker + customer"
        }
      },
      {
        "kind": "screen",
        "screenAspectRatio": 1.7777777778,
        "src": "/images/projects/cbs/transactions.webp",
        "thumb": "/images/projects/cbs/thumbs/transactions.webp",
        "alt": "Transaction Workspace",
        "description": "Choose daily branch tasks such as cash deposits, withdrawals, RTGS, transfers and loan-related transactions.",
        "presentation": {
          "eyebrow": "Branch transactions",
          "headline": "Daily banking,\nwithin easy reach.",
          "layout": "split",
          "calloutLabel": "TRANSACTION WORKSPACE",
          "calloutValue": "One clear starting point"
        }
      },
      {
        "kind": "screen",
        "screenAspectRatio": 1.7777777778,
        "src": "/images/projects/cbs/customer-profile.webp",
        "thumb": "/images/projects/cbs/thumbs/customer-profile.webp",
        "alt": "Customer Profile",
        "description": "Bring customer identity, account relationships, locker details, KYC status, alerts and recent activity into one overview.",
        "presentation": {
          "eyebrow": "Customer overview",
          "headline": "The whole customer.\nOne clear view.",
          "layout": "center",
          "calloutLabel": "CUSTOMER CONTEXT",
          "calloutValue": "Accounts · KYC · Alerts"
        }
      }
    ],
    "story": {
      "mobileCardHeight": 600,
      "role": {
        "org": "IDSSPL Technologies",
        "lead": "UI/UX Designer for CBS — designing staff records, head-office masters, locker forms, transaction entry points and customer profiles.",
        "steps": [
          "Information architecture",
          "UI design",
          "Design system",
          "Prototyping"
        ]
      },
      "techCaption": "Designed in Figma with reusable components, desktop layouts and interactive prototypes.",
      "problem": {
        "meta": "Daily banking operations",
        "lead": "Bank staff need to move through detailed records and operational tasks while keeping the customer, branch and status in view.",
        "points": [
          "Dense tables with many record attributes",
          "Long forms covering several types of information",
          "Frequent switching between modules and customer details"
        ]
      },
      "solution": {
        "meta": "One consistent workspace",
        "lead": "A shared navigation system connects structured records, grouped forms and clear entry points for everyday banking work.",
        "meterLabel": "Operational screen areas",
        "meterRight": "5 connected views",
        "meterValue": 100,
        "ops": [
          "Staff records",
          "Master modules",
          "Locker services",
          "Customer overview"
        ],
        "note": "Bilingual English and Marathi labels, breadcrumbs and visible status indicators."
      },
      "features": [
        {
          "label": "Staff roles, status and branch records",
          "icon": "list"
        },
        {
          "label": "Searchable head-office master directory",
          "icon": "search"
        },
        {
          "label": "Grouped locker account form",
          "icon": "onboard"
        },
        {
          "label": "Daily transaction entry points",
          "icon": "transfer"
        },
        {
          "label": "Customer accounts and relationships",
          "icon": "card"
        },
        {
          "label": "KYC summary, alerts and recent activity",
          "icon": "tracking"
        }
      ],
      "outcomes": [
        "Designed five operational views for branch and head-office staff",
        "Used a consistent hierarchy for tables, forms and module cards",
        "Consolidated customer relationships, KYC and alerts in one overview"
      ]
    },
    "flows": [
      {
        "title": "Review a customer profile",
        "steps": [
          "Open Customer → Customer Profile",
          "Check identity, branch and account relationships",
          "Review KYC status and customer alerts",
          "Use the detail tabs or activity history for more context"
        ]
      },
      {
        "title": "Review staff access",
        "steps": [
          "Open MIS Activity → User Master",
          "Find the staff record in the table",
          "Check the user role, status and assigned branch",
          "Use the available record actions or filter controls"
        ]
      },
      {
        "title": "Find a head-office master",
        "steps": [
          "Open MIS Activity → Head Office Master",
          "Browse All Masters or Recently Used",
          "Find the required module through search or the directory",
          "Choose Open on the relevant master card"
        ]
      },
      {
        "title": "Prepare locker account details",
        "steps": [
          "Open Clerk → Locker → Locker Issue",
          "Enter cupboard, locker type, locker number and key details",
          "Link the savings account and customer record",
          "Complete contact, operation and nominee details"
        ]
      }
    ]
  },
  {
    id: "pigmy-agents",
    name: "Pigmy Agents App",
    category: "Field-agent mobile app",
    overview:
      "A mobile app for pigmy (daily deposit) agents who visit customers every day to collect small savings deposits — from onboarding a new customer to collecting cash, issuing a receipt and handing the day's cash over to the bank.",
    role: "UI/UX Designer · IDSSPL Technologies",
    technologies: ["Figma", "Mobile-First Design", "User Flows", "Design System", "Prototyping"],
    problem:
      "Pigmy agents work on the move, visiting dozens of shops and homes in a day. Every rupee they collect has to be recorded correctly, the customer needs instant proof of payment, and the cash in hand must match what reaches the bank. Paper registers and scattered tools made it hard to know who is pending, who was missed and how much cash is still with the agent.",
    solution:
      "I designed the app around the agent's real day. The home screen shows today's collection against the daily target, with one-tap quick operations — Scan QR, Manual Cash, Add Customer, Cash Handover, Cash Summary and the Pigmy Calculator. Every collection ends in a clear receipt that can be shared or printed, and a guided handover flow reconciles the cash before it is submitted to the bank. Large touch targets, plain-language status chips and a multilingual start make it usable in the field.",
    features: [
      "Secure sign-in — language choice, phone & OTP verification, 6-digit MPIN and fingerprint login",
      "Home dashboard with today's collection, daily target progress and recent collections",
      "Today's collection list with Pending, Collected and Missed status, plus one-tap Collect Cash",
      "Collect by scanning the customer's QR code or by manual cash entry, with a missed-collection reason",
      "Instant transaction receipt — share on WhatsApp or print",
      "Customer onboarding: a new customer with KYC in 3 steps, or link an existing bank customer and choose a pigmy scheme",
      "Cash handover — verify and reconcile cash, then submit it to the bank",
      "Reports, targets, commission and incentives so agents can track their own performance",
    ],
    outcomes: [
      "End-to-end flows designed for login, collection, customer onboarding and cash handover",
      "A consistent mobile design system — cards, status chips, inputs and bottom navigation reused across every screen",
      "Light and dark versions of the onboarding and login screens",
    ],
    story: {
      role: {
        org: "IDSSPL Technologies",
        lead: "UI/UX Designer for the pigmy agent mobile app — shaping how field agents sign in, collect deposits, onboard customers and hand over cash.",
        steps: ["User flows", "UI design", "Design system", "Prototyping"],
      },
      techCaption: "Designed and prototyped end to end in Figma, mobile-first.",
      problem: {
        lead: "Agents collect cash on the move — every rupee has to be recorded, receipted and reconciled with the bank.",
        points: ["Paper registers and scattered tools", "No clear view of who is pending or missed", "Cash in hand hard to match with the bank"],
      },
      solution: {
        lead: "An app built around the agent's real day, with today's collection always in view.",
        meta: "Built around the agent's day",
        meterLabel: "Today's collection",
        ops: ["Scan QR", "Manual cash", "Add customer", "Cash handover"],
        note: "A receipt after every collection · a guided, reconciled cash handover",
      },
      features: [
        { label: "Secure MPIN & fingerprint login", icon: "login" },
        { label: "Today's list: pending, collected, missed", icon: "list" },
        { label: "Collect by QR scan or cash entry", icon: "collect" },
        { label: "Instant receipt — share or print", icon: "receipt" },
        { label: "Customer onboarding with KYC", icon: "onboard" },
        { label: "Cash handover, reports & targets", icon: "handover" },
      ],
      outcomes: [
        "End-to-end flows for login, collection, customer onboarding and cash handover",
        "One consistent mobile design system reused across every screen",
        "Light and dark versions of the onboarding and login screens",
      ],
    },
    flows: [
      { title: "Daily collection", steps: ["Open Today's Collection", "Pick a pending customer", "Scan QR or enter cash", "Confirm the amount", "Share or print the receipt"] },
      { title: "Add a new customer", steps: ["Enter personal details", "Upload KYC documents", "Choose a pigmy scheme", "Review and submit"] },
      { title: "Existing bank customer", steps: ["Look up the customer", "Customer found — KYC verified", "Select a deposit scheme", "Confirm and link the account"] },
      { title: "Cash handover", steps: ["See cash awaiting handover", "Verify cash by denomination", "Reconcile with collections", "Submit cash to the bank"] },
    ],
    screenshots: [
      { kind: "video", bare: true, src: "/images/projects/pigmy/flow-v2.mp4", poster: "/images/projects/pigmy/flow-poster-v2.jpg", thumb: "/images/projects/pigmy/thumbs/flow.webp", alt: "Pigmy Agents — flow from first launch to shared receipt" },
      { bare: true, src: "/images/projects/pigmy/slide-hero-v2.webp", thumb: "/images/projects/pigmy/thumbs/slide-hero.webp", alt: "Pigmy Agents — reports" },
      { bare: true, src: "/images/projects/pigmy/slide-cover-v2.webp", thumb: "/images/projects/pigmy/thumbs/slide-cover.webp", alt: "Pigmy Agents — MPIN login" },
      { bare: true, src: "/images/projects/pigmy/slide-callouts-v2.webp", thumb: "/images/projects/pigmy/thumbs/slide-callouts.webp", alt: "Pigmy Agents — select deposit scheme" },
      { kind: "phones", src: "/images/projects/pigmy/my-customers.webp", thumb: "/images/projects/pigmy/thumbs/customers.webp", alt: "Pigmy Agents — customers & onboarding", screens: [{ src: "/images/projects/pigmy/my-customers.webp", label: "My customers" }, { src: "/images/projects/pigmy/new-customer.webp", label: "New customer" }, { src: "/images/projects/pigmy/customer-found.webp", label: "Customer found" }] },
    ],
    mockup: "list-app",
  },
];
