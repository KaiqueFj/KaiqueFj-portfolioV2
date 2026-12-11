import type { Project } from "@/app/types/Project-type";

const atendeFlowSource = "https://github.com/KaiqueFj/AI---Chatbot/blob/3e5aeb55889fc5af95b6f8a67383f970d110c8ac";

const projectsBySlug = {
  atendeflow: {
    slug: "atendeflow",
    title: "AtendeFlow",
    description:
      "A Python scheduling assistant with one booking engine for the browser and WhatsApp, with explicit confirmation, availability checks at write time, and safe replay of keyed requests.",
    status: "Independent prototype",
    stack: ["Python", "FastAPI", "SQLite / PostgreSQL"],
    repository: "https://github.com/KaiqueFj/AI---Chatbot",
    context:
      "Appointment-based businesses need to answer routine questions and book services in the same conversation. I built AtendeFlow so someone could ask about a service in Brazilian Portuguese, see available times, and confirm a booking from the browser or a WhatsApp message. Both channels use the same catalog, schedule, and appointment records.",
    decision:
      "The model interprets the request. Deterministic backend rules store the proposal and require explicit confirmation before changing an appointment. The booking transaction checks for customer and professional conflicts again before writing. For a retry with the same request and key, the backend returns the stored response without applying the change again.",
    evidence:
      "Tests cover concurrent bookings for the same slot and keyed retries across app instances and restarts. Local tests simulate the Meta API to exercise transient delivery failures. A controlled Meta test-phone rehearsal confirmed a fictional booking. Replaying the confirmation against a database snapshot left the booking and reply counts unchanged. A customer pilot is pending.",
    replay: [
      "Confirm the 10:00 booking. The app saves one appointment and returns a confirmation.",
      "Restart the app and propose an 11:00 booking in the same conversation.",
      "Retry the original confirmation with the same request key. The app returns the original response, and the appointment count stays at one.",
    ],
    evidenceLinks: [
      { label: "Booking transaction", href: `${atendeFlowSource}/app/booking.py#L201-L217` },
      { label: "Confirmation replay test", href: `${atendeFlowSource}/tests/test_durable_chat.py#L106-L126` },
      { label: "PostgreSQL concurrency tests", href: `${atendeFlowSource}/tests/test_postgres_app.py#L85-L125` },
      { label: "Request replay after restart", href: `${atendeFlowSource}/tests/test_durable_chat.py#L49-L76` },
      { label: "WhatsApp delivery retry test", href: `${atendeFlowSource}/tests/test_whatsapp_http.py#L153-L195` },
      { label: "Meta test-phone rehearsal", href: `${atendeFlowSource}/docs/PILOT_ONBOARDING.md#live-meta-test-phone-rehearsal` },
    ],
    diagram: {
      src: "/diagrams/atendeflow.svg",
      alt: "Browser and WhatsApp requests go through AI interpretation to a shared booking engine that requires confirmation, rechecks availability, and handles retries.",
      caption: "Both channels share one booking engine, from availability checks through confirmation and retry handling.",
    },
  },
  "medguard-ai": {
    slug: "medguard-ai",
    title: "MedGuard AI",
    description:
      "A multimodal monitoring prototype that brings synthetic vital signs, video motion, and audio transcripts into one FastAPI and Streamlit workflow.",
    status: "FIAP team project",
    stack: ["FastAPI", "PostgreSQL", "Streamlit"],
    repository: "https://github.com/mo1sess/tech-challenge-fiap-fase-4",
    context:
      "For a FIAP team project, we built a prototype that brings several kinds of monitoring evidence into one review workflow. Synthetic vital signs, short video clips, and audio transcripts go through different processors, but a reviewer can inspect the resulting events and the supporting evidence from a single dashboard.",
    decision:
      "The team kept the processing modules in FastAPI and used Streamlit as a separate client. The API stores structured events in PostgreSQL and serves them to the dashboard. I implemented the workflow that turns audio findings into review events and added an endpoint that correlates those events with vital-sign alerts.",
    evidence:
      "The repository documents the data flow and includes tests for the API, synthetic-data safeguards, alerts, and uploads. The examples use synthetic inputs in an academic setting. The outputs are demonstrative review signals and have had no clinical deployment or validation.",
    evidenceLinks: [
      { label: "Audio event workflow and tests", href: "https://github.com/mo1sess/tech-challenge-fiap-fase-4/commit/891a7255db3bfb81187997b4dae0c394ec095b1d" },
      { label: "Vital-sign alert correlation endpoint", href: "https://github.com/mo1sess/tech-challenge-fiap-fase-4/commit/6f494e2ccdae92cf78fc9ced972da7552c72b5e3" },
      { label: "Read the repository architecture", href: "https://github.com/mo1sess/tech-challenge-fiap-fase-4#arquitetura" },
    ],
    diagram: {
      src: "/diagrams/medguard.svg",
      alt: "Vital signs, video motion, and audio transcripts feed FastAPI. It writes events to PostgreSQL and returns stored results to the Streamlit dashboard.",
      caption: "FastAPI processes inputs and stores events in PostgreSQL. Streamlit reads those events through the API.",
    },
  },
  "super-chat": {
    slug: "super-chat",
    title: "Super Chat",
    description:
      "A Node.js messaging app with one-to-one and group chat, real-time delivery over Socket.IO, and persistent message history in MongoDB.",
    status: "Personal project",
    stack: ["Node.js", "Socket.IO", "MongoDB"],
    repository: "https://github.com/KaiqueFj/Super-chat",
    context:
      "I built Super Chat to connect two parts of a messaging app that have to agree with each other. Active conversations should update when people send messages, and someone who opens a conversation later needs to see the same messages in history. The app supports both direct conversations and groups.",
    decision:
      "The Node.js server handles incoming Socket.IO events and uses rooms to route updates to the relevant conversation. For direct messages, the handler saves a new record in MongoDB before emitting the update. Separate history requests read the stored messages when someone opens a conversation. This gives connected clients a live update and gives a returning client a durable record to load.",
    evidence:
      "The direct-message handler in the chat controller shows the write and emit steps, alongside the handler that retrieves conversation history. That code demonstrates persistence and live delivery in the app. The project has no published throughput, latency, or production traffic figures.",
    evidenceLinks: [{ label: "Inspect the chat controller", href: "https://github.com/KaiqueFj/Super-chat/blob/main/Controllers/chatController.js" }],
    diagram: {
      src: "/diagrams/super-chat.svg",
      alt: "A client sends a message event to the Socket.IO server. The server saves it in MongoDB, then emits an update to the room. Conversation history also comes from MongoDB.",
      caption: "For direct messages, the server writes the message before emitting to the room. Conversation history reads from the same store.",
    },
  },
  "sneakers-store": {
    slug: "sneakers-store",
    title: "Sneakers Store",
    description: "A Next.js storefront prototype with product filters, account sign-in, and a cart that survives a page refresh.",
    status: "Personal project",
    stack: ["Next.js", "NextAuth", "Supabase"],
    repository: "https://github.com/KaiqueFj/Sneaker-store",
    context:
      "I built Sneakers Store as a full-stack practice project for the workflows behind an online shop. A shopper can narrow the catalog, choose a size, and build a cart before signing in. The interesting part was deciding which state belongs in the browser and when checkout needs the server to take over.",
    decision:
      "I kept the cart in browser storage so refreshing the page preserves selections on that device. When the shopper places an order, a Next.js server action requires an authenticated session and takes the shopper’s identity from that session. The order repository passes the cart items and address into one Supabase database call. That gives order creation one server-side entry point.",
    evidence:
      "The cart context shows how selections are restored on reload. The order action and repository show where the session is required and how order data reaches Supabase. The implementation illustrates checkout through order creation. Payment processing and live fulfillment are outside the scope of this case study.",
    evidenceLinks: [{ label: "Inspect the order action", href: "https://github.com/KaiqueFj/Sneaker-store/blob/main/actions/order-action.ts" }],
    diagram: {
      src: "/diagrams/sneakers-store.svg",
      alt: "Browser storage retains cart selections. On checkout, a Next.js server action requires a session and sends order data to Supabase.",
      caption: "The cart stays in the browser until checkout hands it to the authenticated order action.",
    },
  },
  "crypto-tracker": {
    slug: "crypto-tracker",
    title: "Crypto Tracker",
    description: "A server-rendered dashboard that groups cryptocurrency market data from CoinGecko.",
    status: "Personal project",
    stack: ["Node.js", "Express", "Pug"],
    repository: "https://github.com/KaiqueFj/Crypto-currency",
    context:
      "I built Crypto Tracker to explore how a server-rendered app can turn a market data feed into something easy to scan. The overview lets a visitor compare currencies in one place. A coin detail page lets them focus on one result and request a specific quote currency.",
    decision:
      "The Express controller fetches market data from CoinGecko when a page is requested and passes the response to a Pug template. The overview requests results ordered by market cap. The detail route requests the chosen coin and quote currency. The same controller also decides which page to render when an upstream request fails or a coin lookup returns no result.",
    evidence:
      "The public view controller contains both handlers. It shows the market request, how each response becomes template data, and the separate error paths for an empty lookup and a failed API call. Both views depend on CoinGecko being reachable at request time.",
    evidenceLinks: [{ label: "Inspect the market data controller", href: "https://github.com/KaiqueFj/Crypto-currency/blob/main/controllers/viewController.js" }],
    diagram: {
      src: "/diagrams/crypto-tracker.svg",
      alt: "CoinGecko provides market data to the Express view controller. The controller renders a Pug overview, coin detail, or error page.",
      caption: "The view controller fetches market data on the server and selects the Pug template for the result.",
    },
  },
} satisfies Record<string, Project>;

const featuredSlugs = ["atendeflow", "medguard-ai", "super-chat"] as const;

export const featuredProjects: Project[] = featuredSlugs.map((slug) => projectsBySlug[slug]);
export const archivedProjects: Project[] = [projectsBySlug["sneakers-store"], projectsBySlug["crypto-tracker"]];
export const projects = [...featuredProjects, ...archivedProjects];
