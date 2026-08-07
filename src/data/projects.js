// src/data/projects.js
// Source of truth for the Projects section + individual project detail pages.

const projects = [
  {
    id: 1,
    slug: 'gearup',
    name: 'GearUp',
    tagline: 'Rent Sports & Outdoor Gear Instantly',
    gradient: 'from-emerald-500 to-teal-700',
    stack:
      'Next.js 16, TypeScript, Tailwind CSS v4, shadcn/ui, TanStack Query, Zustand, React Hook Form + Zod, Stripe.js — Node.js, Express, PostgreSQL, Prisma, JWT, Stripe',
    desc: 'A three-role (Customer, Provider, Admin) marketplace for renting sports and outdoor equipment. Providers list gear and manage inventory, customers browse and check out with Stripe, and admins moderate the platform. The Next.js frontend talks to a fully typed Express + Prisma + PostgreSQL API secured with JWT.',
    live: 'https://gearup-frontend-theta.vercel.app',
    githubClient: 'https://github.com/GeorgeBlaize/gearup-frontend',
    githubServer: 'https://github.com/GeorgeBlaize/gearup-backend',
    challenges:
      "Keeping the JWT auth cookie in sync with Next.js 16's proxy.ts middleware (the renamed middleware.ts) so protected /dashboard/** routes gate correctly across three different roles, while reconciling Stripe's confirmCardPayment flow with order state on the backend without race conditions between the payment webhook and the client's optimistic UI update.",
    future:
      'Add real-time order status updates via WebSockets, automated payouts for providers, and a review/rating system for rented gear.',
  },
  {
    id: 2,
    slug: 'greennest',
    name: 'GreenNest',
    tagline: 'A Gardening Community & Resource Hub',
    gradient: 'from-lime-500 to-green-700',
    stack:
      'React 19, React Router 7, Tailwind CSS 4 + DaisyUI 5, Firebase Auth, Axios, Swiper, React Awesome Reveal — Node.js, Express 5, MongoDB',
    desc: 'A community platform for gardening enthusiasts to share tips, discover local growers, and connect over composting, hydroponics, and balcony gardening. Members publish and manage their own tips from a personal dashboard, like tips they find useful, and browse a live-updating feed of trending content pulled from MongoDB.',
    live: 'https://greennest-georgeblaize.netlify.app',
    githubClient: 'https://github.com/GeorgeBlaize/greennest-client',
    githubServer: 'https://github.com/GeorgeBlaize/greennest-server',
    challenges:
      "Building reload-safe private routes so refreshing a protected page never bounces a signed-in user back to the login screen while Firebase's auth state is still resolving, and keeping like/unlike counts consistent in MongoDB under concurrent toggles from multiple users.",
    future:
      'Add threaded comments on tips, a follow system for favorite gardeners, and push notifications when a followed gardener posts a new tip.',
  },
  {
    id: 3,
    slug: 'food-sharing',
    name: 'FoodShare',
    tagline: 'A Community Food Sharing Website',
    gradient: 'from-amber-500 to-orange-700',
    stack:
      'React 19, Vite, React Router, Tailwind CSS v4 + DaisyUI, Firebase Auth, TanStack Query, Axios, Framer Motion — Express, MongoDB, JWT',
    desc: "A community food-sharing platform where people list surplus food and others request it before it expires, cutting down food waste. Donors post food with a pickup location and expiry time; the JWT-secured API keeps update/delete access scoped to the donor who owns each listing.",
    live: 'https://food-sharing-client.netlify.app',
    githubClient: 'https://github.com/GeorgeBlaize/food-sharing-client',
    githubServer: 'https://github.com/GeorgeBlaize/food-sharing-server',
    challenges:
      "Attaching a JWT to every private Axios call via a useAxiosSecure interceptor while keeping public browsing (search/sort available foods) usable without login, and making sure a food's status flips to 'requested' and disappears from the available list atomically so two users can't request the same listing.",
    future:
      'Add geolocation-based sorting so nearby listings surface first, in-app messaging between donor and requester, and expiry push reminders.',
  },
  {
    id: 4,
    slug: 'blood-donation',
    name: 'BloodConnect',
    tagline: 'A MERN Blood Donation Platform',
    gradient: 'from-rose-500 to-red-800',
    stack:
      'React (Vite), React Router, TanStack Query, React Hook Form, Tailwind CSS + DaisyUI, Firebase Auth, Axios, Stripe, Jodit React, Recharts — Node.js, Express 5, MongoDB, JWT, Stripe',
    desc: 'A MERN blood donation platform connecting donors with people in need, with role-based dashboards for donors, volunteers, and admins. It covers the full donation request lifecycle, a searchable public donor directory, a blog with a draft/publish workflow, and Stripe-powered fundraising.',
    live: 'https://bloodconnect-bd.netlify.app',
    githubClient: 'https://github.com/GeorgeBlaize/blood-donation-client',
    githubServer: 'https://github.com/GeorgeBlaize/blood-donation-server',
    challenges:
      'Implementing role-based access control across three roles (donor, volunteer, admin) sharing one dashboard shell, where permissions like blocking users or promoting roles had to be enforced identically on both the React UI and the Express middleware, on top of keeping the httpOnly-cookie JWT auth gate from bouncing users out on a page reload.',
    future:
      'Add SMS/email alerts to nearby matching donors when a new urgent request is posted, and a donation-history-based eligibility countdown (56-day rule) shown directly on a donor profile.',
  },
  {
    id: 5,
    slug: 'tourist-guide',
    name: 'The Tourist Guide',
    tagline: 'A Tourism Management System for Bangladesh',
    gradient: 'from-cyan-500 to-blue-700',
    stack:
      'React (Vite), React Router, Tailwind CSS + DaisyUI, Firebase Auth, TanStack Query, Axios, React Hook Form, Stripe, Framer Motion, Swiper — Node.js, Express, MongoDB, JWT, Stripe',
    desc: 'A full-featured tourism management system for exploring, booking, and sharing travel experiences across Bangladesh, with role-based dashboards for Tourist, Tour Guide, and Admin. Tourists browse packages, book tours with Stripe checkout, and share travel stories; guides review and act on assigned bookings; admins manage packages, users, and platform-wide stats.',
    live: 'https://tourist-guide-georgeblaize.netlify.app',
    githubClient: 'https://github.com/GeorgeBlaize/tourist-guide-client',
    githubServer: 'https://github.com/GeorgeBlaize/tourist-guide-server',
    challenges:
      "Coordinating a booking status pipeline (pending → in-review → accepted/rejected) across three roles so a tour guide's accept/reject action, a Stripe payment webhook, and the tourist's dashboard view all stay in sync, while also keeping Firebase-authenticated private routes from bouncing users to login on a page reload.",
    future:
      'Add real-time in-app messaging between tourists and tour guides, itinerary sharing/export, and a review-and-rating system for completed tours.',
  },
];

export default projects;
