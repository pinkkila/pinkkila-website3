import type { StaticImageData } from "next/image"

import onlineStoreCover from "@/assets/projects/online-store/cover.png"
import onlineStoreFrontPage from "@/assets/projects/online-store/front-page.png"
import onlineStoreCart from "@/assets/projects/online-store/cart.png"
import bffPatternCover from "@/assets/projects/bff-pattern/cover.png"
import substituteSchedulingCover from "@/assets/projects/substitute-scheduling/cover.png"
import substituteSchedulingSelectSubstitute from "@/assets/projects/substitute-scheduling/select-substitute.png"
import substituteSchedulingLog from "@/assets/projects/substitute-scheduling/log.png"
import electricityDataDashboardCover from "@/assets/projects/electricity-data-dashboard/cover.png"
import electricityDataDashboardChart from "@/assets/projects/electricity-data-dashboard/chart.png"
import roomReservationApiCover from "@/assets/projects/room-reservation-api/cover.png"
import ciCdPipelineAwsCover from "@/assets/projects/ci-cd-pipeline-aws/cover.png"
import vocabularyPracticeAppCover from "@/assets/projects/vocabulary-practice-app/cover.png"
import configurationManagementCover from "@/assets/projects/configuration-management/cover.png"
import linuxServersCover from "@/assets/projects/linux-servers/cover.png"
import penetrationTestingCover from "@/assets/projects/penetration-testing/cover.png"
import networkAttacksCover from "@/assets/projects/network-attacks/cover.png"

// All project data of the site. The texts are written and reviewed in
// docs/content/projects-text.md and copied here.

type ProjectGroup = "project" | "coursework"

type ProjectImage = {
  src: StaticImageData
  // One sentence that says what the picture shows.
  alt: string
}

type ProjectLink = {
  label: string
  href: string
}

type Project = {
  // The last part of the URL: /projects/<slug>
  slug: string
  title: string
  // One or two sentences, at most 140 characters. Also the page description.
  summary: string
  // One to three paragraphs.
  description: string[]
  // The "What I built" bullets.
  highlights?: string[]
  // The order matters: the first three are shown on the card.
  tech: string[]
  // Always 16:9. Used on the card and at the top of the project page.
  cover: ProjectImage
  // More screenshots on the project page, in any ratio.
  gallery?: ProjectImage[]
  github: string
  // The note is shown after the button, for example "desktop only".
  liveDemo?: { href: string; note?: string }
  // Extra links, such as the thesis.
  links?: ProjectLink[]
  group: ProjectGroup
  // Shown on Home.
  selected?: boolean
}

// The groups of the Projects page, in the order they are shown.
const projectGroups: { id: ProjectGroup; heading: string }[] = [
  { id: "project", heading: "Projects" },
  { id: "coursework", heading: "Coursework" },
]

// The order of this list is the order on the Projects page inside each group,
// and the order of the previous and next links on a project page.
const projects: Project[] = [
  {
    slug: "online-store",
    title: "Full-stack Online Store",
    summary:
      "Online store with Spring Boot backend services and a Next.js frontend. Login with OAuth 2.0 and OpenID Connect, using the BFF pattern.",
    description: [
      "A customer-facing online store with a Next.js frontend and Spring Boot backend services. Customers browse products by category, filter them by price, sort them, fill a cart and place orders.",
      "The frontend combines Next.js server components with TanStack Query. A page is rendered on the server together with its data. After that the browser keeps the data cached, shows a loading state while new data is fetched and offers a retry if a request fails.",
      "Login uses OAuth 2.0 and OpenID Connect with the Backend for Frontend pattern. The browser holds only an HttpOnly session cookie, so JavaScript on the page can never read a token. The pattern itself is the subject of my separate BFF project.",
    ],
    highlights: [
      "Built the frontend with Next.js, shadcn/ui and Tailwind CSS, combining server components with TanStack Query: product data is prefetched on the server, cached in the browser and fetched again when a filter or the sort order changes.",
      'Added a loading skeleton to each data view and an error state with a "Try again" button.',
      "Built a REST API for products, carts and orders with filtering by category and price, sorting and pagination, protected by access tokens and scopes.",
      "Built the category pages with a price filter and a sort menu that use the filtering and sorting of the API.",
      "Built an authorization server with Spring Authorization Server that handles registration and login and issues tokens with OAuth 2.0 and OpenID Connect.",
      "Built a Backend for Frontend (BFF) server that acts as a confidential OAuth 2.0 client. The access and refresh tokens stay server-side in the session, and the BFF requires a CSRF token on every state-changing request.",
      "Added a reverse proxy that serves the frontend and the BFF from the same origin, which removes CORS issues and allows secure SameSite cookies.",
    ],
    tech: [
      "Java",
      "TypeScript",
      "Next.js",
      "Spring Boot",
      "OAuth 2.0",
      "OpenID Connect",
      "Spring Security",
      "Spring Authorization Server",
      "Spring Cloud Gateway",
      "Spring Data JDBC",
      "PostgreSQL",
      "RabbitMQ",
      "TanStack Query",
      "Tailwind CSS",
      "shadcn/ui",
    ],
    cover: {
      src: onlineStoreCover,
      alt: "The PinkkStore category page for nature pictures, with a price filter, a sort menu and three products.",
    },
    gallery: [
      {
        src: onlineStoreFrontPage,
        alt: "The PinkkStore front page with three banners and the product categories Fruits, Animals and Nature.",
      },
      {
        src: onlineStoreCart,
        alt: "The PinkkStore shopping cart with two products, quantity buttons and the total price.",
      },
    ],
    github: "https://github.com/pinkkila/pinkkstore",
    group: "project",
    selected: true,
  },
  {
    slug: "bff-pattern",
    title: "Backend for Frontend (BFF)",
    summary:
      "A full-stack implementation of the BFF pattern, built to RFC 10017, the IETF's Best Current Practice for OAuth 2.0 in browser-based apps.",
    description: [
      "A full-stack implementation of the Backend for Frontend (BFF) pattern, built to the requirements of RFC 10017, the IETF's Best Current Practice for OAuth 2.0 in browser-based apps. A React single-page app signs users in with OAuth 2.0 and OpenID Connect, but the access and refresh tokens stay on a Spring Boot BFF. The browser authenticates with an HttpOnly session cookie.",
      "The project covers the whole OAuth setup, not only the client. The authorization server, the BFF and the resource server are three separate Spring Boot services, so login is not handed to a hosted identity provider. A small message board is the demo application, which keeps the focus on the security architecture.",
      "The project is part of my bachelor's thesis. Its README explains the design decisions and compares the implementation with each BFF requirement of the RFC, including the ones that the local setup does not meet.",
    ],
    highlights: [
      "Built a BFF that is a confidential OAuth 2.0 client and an API gateway: it keeps the access and refresh tokens server-side, relays the access token to the API and refreshes it when it expires.",
      "Built an authorization server with Spring Authorization Server that handles login, consent and logout and issues signed JWTs.",
      "Built a stateless resource server that validates the issuer, audience and scopes of each JWT and limits each user to their own data.",
      "Implemented login with PKCE, state and nonce, and a logout that ends both the BFF session and the login session of the authorization server.",
      "Protected requests with CSRF tokens and restrictive CORS.",
      "Wrote tests with JUnit, MockMvc, Testcontainers and WireMock.",
      "Documented the design decisions and compared the implementation with the requirements of RFC 10017.",
    ],
    tech: [
      "Spring Boot",
      "React",
      "OAuth 2.0",
      "Java",
      "Spring Security",
      "OpenID Connect",
      "Spring Authorization Server",
      "Spring Cloud Gateway",
      "Spring Data JDBC",
      "PostgreSQL",
      "TypeScript",
      "TanStack Query",
      "JUnit",
      "Mockito",
      "Testcontainers",
      "WireMock",
      "Docker",
    ],
    cover: {
      src: bffPatternCover,
      alt: "Sequence diagram of the login flow between the browser, the BFF, the authorization server and the resource server.",
    },
    github: "https://github.com/pinkkila/bff-pattern",
    links: [
      {
        label: "Bachelor's thesis (in Finnish)",
        href: "https://urn.fi/URN:NBN:fi:amk-2026051211455",
      },
    ],
    group: "project",
    selected: true,
  },
  {
    slug: "substitute-scheduling",
    title: "Substitute Scheduling Demo",
    summary:
      "Scheduling demo that helps a supervisor rearrange the day when an employee is absent. Spring Boot REST API and React frontend.",
    description: [
      "A demo application that helps a cleaning company's supervisor rearrange the day when a cleaner is absent. Reporting an absence opens the cleaner's visits. For each open visit the app lists the possible substitutes in order of suitability with the reasons, and tells why the other cleaners cannot take it. If nobody can, it suggests the next suitable times. After a visit is reassigned, moved or cancelled, the app drafts a message for the customer.",
      "I built the demo with agentic coding, using Claude Code and JetBrains Air. I wrote the plan and the working rules that the agents followed, and reviewed their output in small, focused changes.",
      "The project was built as an assignment, and all of its data is fictional. The user interface is in Finnish.",
    ],
    highlights: [
      "Built the app with agentic coding (Claude Code and JetBrains Air): wrote the plan and the working rules the agents followed, and reviewed their output in small, focused changes.",
      "Built a Spring Boot REST API that ranks the possible substitutes for each open visit, shows the reasons, explains why the other cleaners cannot take it and suggests the next suitable times if nobody can.",
      "Prevented double bookings with PostgreSQL exclusion constraints and optimistic locking, and returned errors as Problem Details (RFC 9457) that never expose internal details.",
      "Built a React frontend for desktop and mobile with TanStack Query, shadcn/ui and Zod.",
      "Tested with JUnit, Testcontainers, Vitest and Playwright. GitHub Actions runs the tests on every push and publishes a Docker image from the main branch, which runs on AWS EC2 behind an HTTPS reverse proxy.",
    ],
    tech: [
      "Java",
      "TypeScript",
      "React",
      "Spring Boot",
      "Claude Code",
      "JetBrains Air",
      "Spring Data JDBC",
      "PostgreSQL",
      "Flyway",
      "TanStack Query",
      "Zod",
      "Tailwind CSS",
      "shadcn/ui",
      "JUnit",
      "Testcontainers",
      "Vitest",
      "Playwright",
      "Docker",
      "GitHub Actions",
      "AWS",
    ],
    cover: {
      src: substituteSchedulingCover,
      alt: "The day view of the scheduling demo after an absence is reported, with two open visits marked in red and listed on the right.",
    },
    gallery: [
      {
        src: substituteSchedulingSelectSubstitute,
        alt: "The dialog of an open visit, with two possible substitutes ranked with reasons and four cleaners who are not available.",
      },
      {
        src: substituteSchedulingLog,
        alt: "The change log of the scheduling demo, with entries for absences, substitutes and moved visits.",
      },
    ],
    github: "https://github.com/pinkkila/shift-cover",
    liveDemo: { href: "https://shift-cover.pinkkila.com", note: "in Finnish" },
    group: "project",
    selected: true,
  },
  {
    slug: "electricity-data-dashboard",
    title: "REST API and Dashboard for Electricity Data",
    summary:
      "Dashboard for exploring electricity production, consumption and prices. A PostgreSQL view computes the daily statistics from hourly data.",
    description: [
      "A full-stack app for exploring electricity production, consumption and price data. The dashboard lists daily statistics with filters, sorting and paging, and a single-day view shows the hourly prices as a chart.",
      "The daily statistics are computed in the database. A PostgreSQL view aggregates the hourly data into daily values and finds the longest run of consecutive negative-price hours of each day.",
      "The project is my solution to a public coding exercise, which I completed as practice.",
    ],
    highlights: [
      "Built a Spring Boot REST API with filtering, sorting and pagination, and validation of the filter parameters.",
      "Wrote a PostgreSQL view that aggregates hourly data into daily statistics and uses window functions to find the longest run of consecutive negative-price hours per day.",
      "Wrote unit tests, Spring slice tests (web, data, JSON) and integration tests against PostgreSQL with Testcontainers.",
      "Built a React dashboard with filters, pagination and a single-day view with charts, using TanStack Query for caching, loading states and error handling.",
      "Deployed the backend to EC2 and the frontend to S3 behind CloudFront.",
    ],
    tech: [
      "Spring Boot",
      "PostgreSQL",
      "React",
      "Java",
      "TypeScript",
      "TanStack Query",
      "Tailwind CSS",
      "shadcn/ui",
      "JUnit",
      "Mockito",
      "Testcontainers",
      "AWS",
      "Linux",
    ],
    cover: {
      src: electricityDataDashboardCover,
      alt: "The daily statistics page of the dashboard, with filters on the left, a table of daily values and paging controls.",
    },
    gallery: [
      {
        src: electricityDataDashboardChart,
        alt: "The single-day view of the dashboard, with the totals of the day and a bar chart of the hourly electricity prices.",
      },
    ],
    github: "https://github.com/pinkkila/dev-academy-spring-2025-exercise",
    liveDemo: { href: "https://dev.pinkkila.com", note: "desktop only" },
    group: "project",
  },
  {
    slug: "room-reservation-api",
    title: "Room Reservation API",
    summary:
      "Spring Boot REST API for managing room reservations. Validation, database constraints, Problem Details errors and four layers of tests.",
    description: [
      "A Spring Boot REST API for managing room reservations, built with Spring Data JDBC and PostgreSQL. It creates, lists and deletes reservations, with filtering by room, pagination and sorting. It rejects reservations in the past, reservations that end before they start and overlapping reservations for the same room.",
      "The API is tested in four layers, from unit tests to full integration tests that run through HTTP against a real PostgreSQL database.",
      "The project was an assignment in which using AI tools and documenting their use was part of the task. I developed it with JetBrains Junie and AI Assistant, and the README describes how they were used.",
    ],
    highlights: [
      "Built endpoints for creating, listing and deleting reservations, with filtering by room, pagination and sorting.",
      "Validated the input in the application and backed the rules with database constraints. A PostgreSQL exclusion constraint stops overlapping reservations of the same room.",
      "Returned every error as Problem Details (RFC 9457) with its own error type, without exposing internal details.",
      "Wrote tests in four layers: unit tests of the service with Mockito, web slice tests of the controller and the error handling with MockMvc, repository tests and full integration tests through HTTP.",
      "Ran the repository and integration tests against a real PostgreSQL database in Testcontainers, so the database constraints are tested as well as the application code.",
      "Tested every error response, and edge cases such as a reservation that starts exactly when the previous one ends.",
    ],
    tech: [
      "Java",
      "Spring Boot",
      "Spring Data JDBC",
      "PostgreSQL",
      "JUnit",
      "Mockito",
      "Testcontainers",
      "Docker",
    ],
    cover: {
      src: roomReservationApiCover,
      alt: "A POST request to the reservations API and its 409 Conflict response in the Problem Details format.",
    },
    github: "https://github.com/pinkkila/room-reservation-api",
    group: "project",
  },
  {
    slug: "ci-cd-pipeline-aws",
    title: "CI/CD Pipeline to AWS",
    summary:
      "GitHub Actions pipeline that tests, builds and deploys a Spring Boot app to AWS ECS on Fargate. Documented as a step-by-step guide.",
    description: [
      "The purpose of the project was to build a CI/CD pipeline and to document the process. The documentation is a step-by-step guide to building the pipeline for a containerized Spring Boot application with GitHub Actions and deploying the application to Amazon ECS on Fargate.",
      "The guide also covers the infrastructure around the application: the database in Amazon RDS, the database credentials in AWS Secrets Manager with automatic rotation, and authentication between GitHub Actions and AWS with OpenID Connect.",
    ],
    highlights: [
      "Built a GitHub Actions pipeline that runs the tests, builds a Docker image, pushes it to Amazon ECR and deploys it to ECS on Fargate.",
      "Used OpenID Connect between GitHub Actions and AWS, so no long-lived AWS credentials are stored in GitHub.",
      "Set up the infrastructure: a VPC with private subnets, RDS PostgreSQL, an HTTPS load balancer and database credentials in Secrets Manager with automatic rotation through Lambda.",
    ],
    tech: [
      "AWS",
      "GitHub Actions",
      "Docker",
      "OpenID Connect",
      "Spring Boot",
      "PostgreSQL",
    ],
    cover: {
      src: ciCdPipelineAwsCover,
      alt: "Architecture diagram of the AWS setup, with an ECS cluster in a VPC that has public, application and data subnets in two availability zones.",
    },
    github: "https://github.com/pinkkila/stories",
    group: "project",
  },
  {
    slug: "vocabulary-practice-app",
    title: "Vocabulary Practice App",
    summary:
      "React Native app for practicing vocabulary, with word lists from CSV files and translations from the OpenAI API.",
    description: [
      "A React Native app for practicing vocabulary in a simple, game-like way. Users import word lists as CSV files and either use their own translations or generate them with the OpenAI API.",
      'The app is built with Expo, stores its data locally in SQLite and is designed for iOS. The styling has a "joke" in it: the normal game looks plain, and the game looks modern when ChatGPT is turned on.',
    ],
    highlights: [
      "Built the app with React Native and Expo, with Expo Router for navigation.",
      "Imported word lists from CSV files with Expo DocumentPicker and FileSystem.",
      "Stored the word lists locally in SQLite.",
      "Generated translations with the OpenAI API.",
    ],
    tech: ["React Native", "Expo", "TypeScript", "SQLite", "OpenAI API"],
    cover: {
      src: vocabularyPracticeAppCover,
      alt: "Two phone screens of the app: the normal game with grey answer buttons and the ChatGPT game with glowing answer buttons.",
    },
    github: "https://github.com/pinkkila/words",
    group: "project",
  },
  {
    slug: "linux-servers",
    title: "Linux-palvelimet - Homework Reports",
    summary:
      "Homework reports from a Linux server course: a public web server on AWS with Apache, SSH, a firewall, DNS and HTTPS.",
    description: [
      "Homework reports for the course Linux-palvelimet (Linux Servers), taught by Tero Karvinen. The reports are written in Finnish.",
      "The main thread of the course was setting up a public web server. In the reports I set up a Debian server on AWS EC2 with SSH key login and a firewall, serve websites with Apache virtual hosts, point a domain to the server with DNS records and add HTTPS with a Let's Encrypt certificate. The finished site got an A rating in the SSL Labs test.",
      "The reports also cover installing Arch Linux on a MacBook, reading server logs, file permissions and shell scripts.",
    ],
    tech: ["Linux", "Apache", "AWS", "OpenSSH", "Let's Encrypt", "UFW", "DNS"],
    cover: {
      src: linuxServersCover,
      alt: "An excerpt of an Apache configuration file with a virtual host that serves a website over HTTPS with a TLS certificate.",
    },
    github: "https://github.com/pinkkila/linux-palvelimet",
    group: "coursework",
  },
  {
    slug: "configuration-management",
    title: "Palvelinten hallinta - Homework Reports",
    summary:
      "Homework reports on infrastructure as code for Linux servers. The final project installs the online store's backend services with Salt.",
    description: [
      "Homework reports for the course Palvelinten hallinta (Configuration Management Systems), taught by Tero Karvinen. The reports are written in Finnish.",
      "The course was about infrastructure as code and automation in Linux system administration. In the reports I configure Linux servers and services with Salt and build reproducible environments with Vagrant. The final mini project installs the backend services of my online store on virtual machines with Salt.",
      "The work follows the main ideas of configuration management: idempotency and a single source of truth.",
    ],
    tech: ["IaC", "Linux", "Salt", "Vagrant"],
    cover: {
      src: configurationManagementCover,
      alt: "An excerpt of a Salt state file that copies a JAR file to a server and keeps its systemd service running.",
    },
    github: "https://github.com/pinkkila/palvelinten-hallinta",
    group: "coursework",
  },
  {
    slug: "penetration-testing",
    title: "Tunkeutumistestaus - Homework Reports",
    summary:
      "Homework reports from a penetration testing course: web vulnerabilities, fuzzing and password cracking in a lab.",
    description: [
      "Homework reports for the course Tunkeutumistestaus (Penetration Testing), taught by Tero Karvinen. The reports are written in Finnish.",
      "The exercises covered vulnerability scanning, the enumeration of networks and services, and testing for common web application vulnerabilities such as XSS, SQL injection, path traversal, IDOR, SSRF and SSTI. They also covered testing through a proxy, traffic analysis, automated fuzzing, password and hash cracking and writing an exploit.",
      "All exercises were done against practice targets in a controlled environment.",
    ],
    tech: [
      "Kali Linux",
      "OWASP ZAP",
      "Metasploit",
      "ffuf",
      "nmap",
      "Hashcat",
      "John the Ripper",
      "mitmproxy",
      "masscan",
      "msfvenom",
      "pencode",
    ],
    cover: {
      src: penetrationTestingCover,
      alt: "A terminal session in which the ffuf tool finds a hidden log file on a local practice target.",
    },
    github: "https://github.com/pinkkila/tunkeutumistestaus",
    group: "coursework",
  },
  {
    slug: "network-attacks",
    title: "Verkkoon tunkeutuminen ja tiedustelu - Homework Reports",
    summary:
      "Homework reports from a network attacks course: traffic analysis with Wireshark and attacks in emulated networks.",
    description: [
      "Homework reports for the course Verkkoon tunkeutuminen ja tiedustelu (Network Attacks and Reconnaissance), taught by Tero Karvinen and Lari Iso-Anttila. The reports are written in Finnish.",
      "The course covered the TCP/IP protocol suite, network traffic analysis with Wireshark and attacks in emulated network environments. The exercises included ICMP spoofing, a man-in-the-middle attack with ARP cache poisoning, TCP session hijacking and denial-of-service attacks.",
      "The reports also cover credential harvesting with Evilginx2, radio-frequency analysis with software-defined radio, and the security of NFC and RFID.",
    ],
    tech: ["Wireshark", "nmap", "mininet", "Kali Linux", "Evilginx2"],
    cover: {
      src: networkAttacksCover,
      alt: "A Wireshark packet list of an ARP cache poisoning attack, and the details of one packet with a warning about a duplicate IP address.",
    },
    github: "https://github.com/pinkkila/verkkoon-tunkeutuminen",
    group: "coursework",
  },
]

function getProject(slug: string) {
  return projects.find((project) => project.slug === slug)
}

function getProjectsByGroup(group: ProjectGroup) {
  return projects.filter((project) => project.group === group)
}

// The projects on Home, in the order of the list.
function getSelectedProjects() {
  return projects.filter((project) => project.selected)
}

// The projects before and after a project. The first project has no previous
// one and the last project has no next one.
function getAdjacentProjects(slug: string) {
  const index = projects.findIndex((project) => project.slug === slug)
  if (index === -1) {
    return { previous: undefined, next: undefined }
  }
  return {
    previous: index > 0 ? projects[index - 1] : undefined,
    next: index < projects.length - 1 ? projects[index + 1] : undefined,
  }
}

export {
  getAdjacentProjects,
  getProject,
  getProjectsByGroup,
  getSelectedProjects,
  projectGroups,
  projects,
}
export type { Project, ProjectGroup, ProjectImage, ProjectLink }
