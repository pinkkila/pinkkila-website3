# Project texts

All text for the eleven projects. It is written and reviewed here, and copied into `lib/projects.ts` when the project data is created.

Project 1 was the pilot. All eleven projects are written in the same style and are approved.

## Rules

These rules were agreed with the pilot.

| Text | Rule |
| --- | --- |
| Summary | One or two sentences, at most 140 characters. It says what the project is and what is notable about it. A second sentence makes a separate point. No "I". |
| Description | One to three short paragraphs. They say what the project is and why it is built that way. Details go to "What I built". |
| What I built | Bullets that start with a verb in the past tense. They start from the CV bullets and are reordered or extended where the site stresses something else. Optional. |
| Tech | Technologies and standards, spelled as in the CV. A method is listed only when it is the subject of the project, such as Infrastructure as Code. Ordered by importance, because the first three are shown on the card. |
| Alt text | One sentence that says what the picture shows. It does not start with "Image of". |

**Each project shows a different skill.** Two projects do not stress the same thing.

| # | Project | What it shows |
| --- | --- | --- |
| 1 | Online store | A complete product: frontend and API working together |
| 2 | BFF | Security in depth, built against a standard |
| 3 | Substitute scheduling | Business rules, testing and delivery, built with agentic coding |
| 4 | Electricity dashboard | Data: SQL, filtering and a layered test suite |
| 5 | Room reservation API | A small API done carefully: validation, constraints, errors and tests |
| 6 | CI/CD pipeline | Cloud infrastructure and documentation |
| 7 | Vocabulary app | Mobile development |
| 8–11 | Coursework | Linux administration and security testing |

**Wording:**
- "Online store", not "webstore".
- "OAuth 2.0", not "OAuth2".
- "The access and refresh tokens stay on the BFF", not "the tokens", because the ID token leaves the BFF at logout.
- No comma before "and" in a list, as in the Home hero sentence and the bio.
- "Agentic coding", not "AI coding agents".

---

## 1. Full-stack Online Store

| Field | Value |
| --- | --- |
| Slug | `online-store` |
| GitHub | https://github.com/pinkkila/pinkkstore |
| Live demo | None |
| Extra links | None |
| Group | Projects |
| On Home | Yes |

### Summary

Online store with Spring Boot backend services and a Next.js frontend. Login with OAuth 2.0 and OpenID Connect, using the BFF pattern.

### Description

A customer-facing online store with a Next.js frontend and Spring Boot backend services. Customers browse products by category, filter them by price, sort them, fill a cart and place orders.

The frontend combines Next.js server components with TanStack Query. A page is rendered on the server together with its data. After that the browser keeps the data cached, shows a loading state while new data is fetched and offers a retry if a request fails.

Login uses OAuth 2.0 and OpenID Connect with the Backend for Frontend pattern. The browser holds only an HttpOnly session cookie, so JavaScript on the page can never read a token. The pattern itself is the subject of my separate BFF project.

### What I built

- Built the frontend with Next.js, shadcn/ui and Tailwind CSS, combining server components with TanStack Query: product data is prefetched on the server, cached in the browser and fetched again when a filter or the sort order changes.
- Added a loading skeleton to each data view and an error state with a "Try again" button.
- Built a REST API for products, carts and orders with filtering by category and price, sorting and pagination, protected by access tokens and scopes.
- Built the category pages with a price filter and a sort menu that use the filtering and sorting of the API.
- Built an authorization server with Spring Authorization Server that handles registration and login and issues tokens with OAuth 2.0 and OpenID Connect.
- Built a Backend for Frontend (BFF) server that acts as a confidential OAuth 2.0 client. The access and refresh tokens stay server-side in the session, and the BFF requires a CSRF token on every state-changing request.
- Added a reverse proxy that serves the frontend and the BFF from the same origin, which removes CORS issues and allows secure SameSite cookies.

### Tech

Java, TypeScript, Next.js, Spring Boot, OAuth 2.0, OpenID Connect, Spring Security, Spring Authorization Server, Spring Cloud Gateway, Spring Data JDBC, PostgreSQL, RabbitMQ, TanStack Query, Tailwind CSS, shadcn/ui

### Alt texts

| Picture | Alt text |
| --- | --- |
| `cover.png` | The PinkkStore category page for nature pictures, with a price filter, a sort menu and three products. |
| `front-page.png` | The PinkkStore front page with three banners and the product categories Fruits, Animals and Nature. |
| `cart.png` | The PinkkStore shopping cart with two products, quantity buttons and the total price. |

---

## 2. Backend for Frontend (BFF)

| Field | Value |
| --- | --- |
| Slug | `bff-pattern` |
| GitHub | https://github.com/pinkkila/bff-pattern |
| Live demo | None |
| Extra links | "Bachelor's thesis (in Finnish)": https://urn.fi/URN:NBN:fi:amk-2026051211455 |
| Group | Projects |
| On Home | Yes |

### Summary

A full-stack implementation of the BFF pattern, built to RFC 10017, the IETF's Best Current Practice for OAuth 2.0 in browser-based apps.

### Description

A full-stack implementation of the Backend for Frontend (BFF) pattern, built to the requirements of RFC 10017, the IETF's Best Current Practice for OAuth 2.0 in browser-based apps. A React single-page app signs users in with OAuth 2.0 and OpenID Connect, but the access and refresh tokens stay on a Spring Boot BFF. The browser authenticates with an HttpOnly session cookie.

The project covers the whole OAuth setup, not only the client. The authorization server, the BFF and the resource server are three separate Spring Boot services, so login is not handed to a hosted identity provider. A small message board is the demo application, which keeps the focus on the security architecture.

The project is part of my bachelor's thesis. Its README explains the design decisions and compares the implementation with each BFF requirement of the RFC, including the ones that the local setup does not meet.

### What I built

- Built a BFF that is a confidential OAuth 2.0 client and an API gateway: it keeps the access and refresh tokens server-side, relays the access token to the API and refreshes it when it expires.
- Built an authorization server with Spring Authorization Server that handles login, consent and logout and issues signed JWTs.
- Built a stateless resource server that validates the issuer, audience and scopes of each JWT and limits each user to their own data.
- Implemented login with PKCE, state and nonce, and a logout that ends both the BFF session and the login session of the authorization server.
- Protected requests with CSRF tokens and restrictive CORS.
- Wrote tests with JUnit, MockMvc, Testcontainers and WireMock.
- Documented the design decisions and compared the implementation with the requirements of RFC 10017.

### Tech

Spring Boot, React, OAuth 2.0, Java, Spring Security, OpenID Connect, Spring Authorization Server, Spring Cloud Gateway, Spring Data JDBC, PostgreSQL, TypeScript, TanStack Query, JUnit, Mockito, Testcontainers, WireMock, Docker

### Alt texts

| Picture | Alt text |
| --- | --- |
| `cover.png` | Sequence diagram of the login flow between the browser, the BFF, the authorization server and the resource server. |

---

## 3. Substitute Scheduling Demo

| Field | Value |
| --- | --- |
| Slug | `substitute-scheduling` |
| GitHub | https://github.com/pinkkila/shift-cover |
| Live demo | https://shift-cover.pinkkila.com, with the note "in Finnish" |
| Extra links | None |
| Group | Projects |
| On Home | Yes |

### Summary

Scheduling demo that helps a supervisor rearrange the day when an employee is absent. Spring Boot REST API and React frontend.

### Description

A demo application that helps a cleaning company's supervisor rearrange the day when a cleaner is absent. Reporting an absence opens the cleaner's visits. For each open visit the app lists the possible substitutes in order of suitability with the reasons, and tells why the other cleaners cannot take it. If nobody can, it suggests the next suitable times. After a visit is reassigned, moved or cancelled, the app drafts a message for the customer.

I built the demo with agentic coding, using Claude Code and JetBrains Air. I wrote the plan and the working rules that the agents followed, and reviewed their output in small, focused changes.

The project was built as an assignment, and all of its data is fictional. The user interface is in Finnish.

### What I built

- Built the app with agentic coding (Claude Code and JetBrains Air): wrote the plan and the working rules the agents followed, and reviewed their output in small, focused changes.
- Built a Spring Boot REST API that ranks the possible substitutes for each open visit, shows the reasons, explains why the other cleaners cannot take it and suggests the next suitable times if nobody can.
- Prevented double bookings with PostgreSQL exclusion constraints and optimistic locking, and returned errors as Problem Details (RFC 9457) that never expose internal details.
- Built a React frontend for desktop and mobile with TanStack Query, shadcn/ui and Zod.
- Tested with JUnit, Testcontainers, Vitest and Playwright. GitHub Actions runs the tests on every push and publishes a Docker image from the main branch, which runs on AWS EC2 behind an HTTPS reverse proxy.

### Tech

Java, TypeScript, React, Spring Boot, Claude Code, JetBrains Air, Spring Data JDBC, PostgreSQL, Flyway, TanStack Query, Zod, Tailwind CSS, shadcn/ui, JUnit, Testcontainers, Vitest, Playwright, Docker, GitHub Actions, AWS

### Alt texts

| Picture | Alt text |
| --- | --- |
| `cover.png` | The day view of the scheduling demo after an absence is reported, with two open visits marked in red and listed on the right. |
| `select-substitute.png` | The dialog of an open visit, with two possible substitutes ranked with reasons and four cleaners who are not available. |
| `log.png` | The change log of the scheduling demo, with entries for absences, substitutes and moved visits. |

---

## 4. REST API and Dashboard for Electricity Data

| Field | Value |
| --- | --- |
| Slug | `electricity-data-dashboard` |
| GitHub | https://github.com/pinkkila/dev-academy-spring-2025-exercise |
| Live demo | https://dev.pinkkila.com, with the note "desktop only" |
| Extra links | None |
| Group | Projects |
| On Home | No |

### Summary

Dashboard for exploring electricity production, consumption and prices. A PostgreSQL view computes the daily statistics from hourly data.

### Description

A full-stack app for exploring electricity production, consumption and price data. The dashboard lists daily statistics with filters, sorting and paging, and a single-day view shows the hourly prices as a chart.

The daily statistics are computed in the database. A PostgreSQL view aggregates the hourly data into daily values and finds the longest run of consecutive negative-price hours of each day.

The project is my solution to a public coding exercise, which I completed as practice.

### What I built

- Built a Spring Boot REST API with filtering, sorting and pagination, and validation of the filter parameters.
- Wrote a PostgreSQL view that aggregates hourly data into daily statistics and uses window functions to find the longest run of consecutive negative-price hours per day.
- Wrote unit tests, Spring slice tests (web, data, JSON) and integration tests against PostgreSQL with Testcontainers.
- Built a React dashboard with filters, pagination and a single-day view with charts, using TanStack Query for caching, loading states and error handling.
- Deployed the backend to EC2 and the frontend to S3 behind CloudFront.

### Tech

Spring Boot, PostgreSQL, React, Java, TypeScript, TanStack Query, Tailwind CSS, shadcn/ui, JUnit, Mockito, Testcontainers, AWS, Linux

### Alt texts

| Picture | Alt text |
| --- | --- |
| `cover.png` | The daily statistics page of the dashboard, with filters on the left, a table of daily values and paging controls. |
| `chart.png` | The single-day view of the dashboard, with the totals of the day and a bar chart of the hourly electricity prices. |

---

## 5. Room Reservation API

| Field | Value |
| --- | --- |
| Slug | `room-reservation-api` |
| GitHub | https://github.com/pinkkila/room-reservation-api |
| Live demo | None |
| Extra links | None |
| Group | Projects |
| On Home | No |

### Summary

Spring Boot REST API for managing room reservations. Validation, database constraints, Problem Details errors and four layers of tests.

### Description

A Spring Boot REST API for managing room reservations, built with Spring Data JDBC and PostgreSQL. It creates, lists and deletes reservations, with filtering by room, pagination and sorting. It rejects reservations in the past, reservations that end before they start and overlapping reservations for the same room.

The API is tested in four layers, from unit tests to full integration tests that run through HTTP against a real PostgreSQL database.

The project was an assignment in which using AI tools and documenting their use was part of the task. I developed it with JetBrains Junie and AI Assistant, and the README describes how they were used.

### What I built

- Built endpoints for creating, listing and deleting reservations, with filtering by room, pagination and sorting.
- Validated the input in the application and backed the rules with database constraints. A PostgreSQL exclusion constraint stops overlapping reservations of the same room.
- Returned every error as Problem Details (RFC 9457) with its own error type, without exposing internal details.
- Wrote tests in four layers: unit tests of the service with Mockito, web slice tests of the controller and the error handling with MockMvc, repository tests and full integration tests through HTTP.
- Ran the repository and integration tests against a real PostgreSQL database in Testcontainers, so the database constraints are tested as well as the application code.
- Tested every error response, and edge cases such as a reservation that starts exactly when the previous one ends.

### Tech

Java, Spring Boot, Spring Data JDBC, PostgreSQL, JUnit, Mockito, Testcontainers, Docker

### Alt texts

| Picture | Alt text |
| --- | --- |
| `cover.png` | A POST request to the reservations API and its 409 Conflict response in the Problem Details format. |

---

## 6. CI/CD Pipeline to AWS

| Field | Value |
| --- | --- |
| Slug | `ci-cd-pipeline-aws` |
| GitHub | https://github.com/pinkkila/stories |
| Live demo | None |
| Extra links | None |
| Group | Projects |
| On Home | No |

### Summary

GitHub Actions pipeline that tests, builds and deploys a Spring Boot app to AWS ECS on Fargate. Documented as a step-by-step guide.

### Description

The purpose of the project was to build a CI/CD pipeline and to document the process. The documentation is a step-by-step guide to building the pipeline for a containerized Spring Boot application with GitHub Actions and deploying the application to Amazon ECS on Fargate.

The guide also covers the infrastructure around the application: the database in Amazon RDS, the database credentials in AWS Secrets Manager with automatic rotation, and authentication between GitHub Actions and AWS with OpenID Connect.

### What I built

- Built a GitHub Actions pipeline that runs the tests, builds a Docker image, pushes it to Amazon ECR and deploys it to ECS on Fargate.
- Used OpenID Connect between GitHub Actions and AWS, so no long-lived AWS credentials are stored in GitHub.
- Set up the infrastructure: a VPC with private subnets, RDS PostgreSQL, an HTTPS load balancer and database credentials in Secrets Manager with automatic rotation through Lambda.

### Tech

AWS, GitHub Actions, Docker, OpenID Connect, Spring Boot, PostgreSQL

### Alt texts

| Picture | Alt text |
| --- | --- |
| `cover.png` | Architecture diagram of the AWS setup, with an ECS cluster in a VPC that has public, application and data subnets in two availability zones. |

---

## 7. Vocabulary Practice App

| Field | Value |
| --- | --- |
| Slug | `vocabulary-practice-app` |
| GitHub | https://github.com/pinkkila/words |
| Live demo | None |
| Extra links | None |
| Group | Projects |
| On Home | No |

### Summary

React Native app for practicing vocabulary, with word lists from CSV files and translations from the OpenAI API.

### Description

A React Native app for practicing vocabulary in a simple, game-like way. Users import word lists as CSV files and either use their own translations or generate them with the OpenAI API.

The app is built with Expo, stores its data locally in SQLite and is designed for iOS. The styling has a "joke" in it: the normal game looks plain, and the game looks modern when ChatGPT is turned on.

### What I built

- Built the app with React Native and Expo, with Expo Router for navigation.
- Imported word lists from CSV files with Expo DocumentPicker and FileSystem.
- Stored the word lists locally in SQLite.
- Generated translations with the OpenAI API.

### Tech

React Native, Expo, TypeScript, SQLite, OpenAI API

### Alt texts

| Picture | Alt text |
| --- | --- |
| `cover.png` | Two phone screens of the app: the normal game with grey answer buttons and the ChatGPT game with glowing answer buttons. |

---

## 8. Linux Palvelimet - Homework Reports

| Field | Value |
| --- | --- |
| Slug | `linux-servers` |
| GitHub | https://github.com/pinkkila/linux-palvelimet |
| Live demo | None |
| Extra links | None |
| Group | Coursework |
| On Home | No |

### Summary

Homework reports from a Linux server course: a public web server on AWS with Apache, SSH, a firewall, DNS and HTTPS.

### Description

Homework reports for the course Linux palvelimet (Linux Servers), taught by Tero Karvinen. The reports are written in Finnish.

The main thread of the course was setting up a public web server. In the reports I set up a Debian server on AWS EC2 with SSH key login and a firewall, serve websites with Apache virtual hosts, point a domain to the server with DNS records and add HTTPS with a Let's Encrypt certificate. The finished site got an A rating in the SSL Labs test.

The reports also cover installing Arch Linux on a MacBook, reading server logs, file permissions and shell scripts.

### What I built

None.

### Tech

Linux, Apache, AWS, OpenSSH, Let's Encrypt, UFW, DNS

### Alt texts

| Picture | Alt text |
| --- | --- |
| `cover.png` | An excerpt of an Apache configuration file with a virtual host that serves a website over HTTPS with a TLS certificate. |

---

## 9. Palvelinten Hallinta - Homework Reports

| Field | Value |
| --- | --- |
| Slug | `configuration-management` |
| GitHub | https://github.com/pinkkila/palvelinten-hallinta |
| Live demo | None |
| Extra links | None |
| Group | Coursework |
| On Home | No |

### Summary

Homework reports on infrastructure as code for Linux servers. The final project installs the online store's backend services with Salt.

### Description

Homework reports for the course Palvelinten hallinta (Configuration Management Systems), taught by Tero Karvinen. The reports are written in Finnish.

The course was about infrastructure as code and automation in Linux system administration. In the reports I configure Linux servers and services with Salt and build reproducible environments with Vagrant. The final mini project installs the backend services of my online store on virtual machines with Salt.

The work follows the main ideas of configuration management: idempotency and a single source of truth.

### What I built

None.

### Tech

IaC, Linux, Salt, Vagrant

### Alt texts

| Picture | Alt text |
| --- | --- |
| `cover.png` | An excerpt of a Salt state file that copies a JAR file to a server and keeps its systemd service running. |

---

## 10. Tunkeutumistestaus - Homework Reports

| Field | Value |
| --- | --- |
| Slug | `penetration-testing` |
| GitHub | https://github.com/pinkkila/tunkeutumistestaus |
| Live demo | None |
| Extra links | None |
| Group | Coursework |
| On Home | No |

### Summary

Homework reports from a penetration testing course: web vulnerabilities, fuzzing and password cracking in a lab.

### Description

Homework reports for the course Tunkeutumistestaus (Penetration Testing), taught by Tero Karvinen. The reports are written in Finnish.

The exercises covered vulnerability scanning, the enumeration of networks and services, and testing for common web application vulnerabilities such as XSS, SQL injection, path traversal, IDOR, SSRF and SSTI. They also covered testing through a proxy, traffic analysis, automated fuzzing, password and hash cracking and writing an exploit.

All exercises were done against practice targets in a controlled environment.

### What I built

None.

### Tech

Kali Linux, OWASP ZAP, Metasploit, ffuf, nmap, Hashcat, John the Ripper, mitmproxy, masscan, msfvenom, pencode

### Alt texts

| Picture | Alt text |
| --- | --- |
| `cover.png` | A terminal session in which the ffuf tool finds a hidden log file on a local practice target. |

---

## 11. Verkkoon tunkeutuminen ja tiedustelu - Homework Reports

| Field | Value |
| --- | --- |
| Slug | `network-attacks` |
| GitHub | https://github.com/pinkkila/verkkoon-tunkeutuminen |
| Live demo | None |
| Extra links | None |
| Group | Coursework |
| On Home | No |

### Summary

Homework reports from a network attacks course: traffic analysis with Wireshark and attacks in emulated networks.

### Description

Homework reports for the course Verkkoon tunkeutuminen ja tiedustelu (Network Attacks and Reconnaissance), taught by Tero Karvinen and Lari Iso-Anttila. The reports are written in Finnish.

The course covered the TCP/IP protocol suite, network traffic analysis with Wireshark and attacks in emulated network environments. The exercises included ICMP spoofing, a man-in-the-middle attack with ARP cache poisoning, TCP session hijacking and denial-of-service attacks.

The reports also cover credential harvesting with Evilginx2, radio-frequency analysis with software-defined radio, and the security of NFC and RFID.

### What I built

None.

### Tech

Wireshark, nmap, mininet, Kali Linux, Evilginx2

### Alt texts

| Picture | Alt text |
| --- | --- |
| `cover.png` | A Wireshark packet list of an ARP cache poisoning attack, and the details of one packet with a warning about a duplicate IP address. |
