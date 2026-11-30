import type { CasePageContent } from './case-pages.es';

/* English version of the case pages (example content); same order as projectsSection.items. */
export const casePagesEn: Array<CasePageContent> = [
  {
    tagline: 'An online store that takes specialty coffee from the farm to the cup.',
    client: 'Tostadora Andina',
    services: 'Strategy · Web design · E‑commerce',
    duration: '10 weeks',
    challengeTitle: 'Selling online without losing the story of every bean.',
    challenge:
      'The roastery sold only through social media and messages. Every order was handled by hand, there was no way to subscribe, and the story of each farm —what makes the coffee special— got lost among posts. They needed their own store, easy to manage and as warm as their brand.',
    solutionTitle: 'A store that tells stories and sells on its own.',
    solution:
      'We designed a store where every coffee has its origin sheet, tasting notes and producer. We built a self-managed catalog, monthly subscriptions and a three-step checkout with payments and shipping built in.',
    captions: ['Origin sheet on mobile', 'Three-step checkout'],
    built: [
      { title: '3-step checkout', description: 'From cart to payment with no forced sign-up.' },
      { title: 'Self-managed catalog', description: 'The team publishes coffees and origins without technical help.' },
      { title: 'Subscriptions and shipping', description: 'Recurring payments and logistics connected to the store.' },
    ],
  },
  {
    tagline: 'An app for patients to book an appointment in seconds and for clinics to fill their schedule.',
    client: 'Ruta',
    services: 'UX/UI · Apps and platforms',
    duration: '14 weeks',
    challengeTitle: 'Booking an appointment shouldn’t take ten calls.',
    challenge:
      'The network’s clinics booked by phone and WhatsApp. Receptionists spent the day confirming times, patients forgot their appointments and one in five slots went empty. They needed a simple way to book, remind and reschedule.',
    solutionTitle: 'A schedule that fills and reminds itself.',
    solution:
      'We researched with patients and receptionists, and designed an app where you pick a specialist, see open times and book in three taps. Clinics manage their schedule from a dashboard and reminders go out on their own.',
    captions: ['Day schedule on mobile', 'Specialist profile'],
    built: [
      { title: 'Book in 3 taps', description: 'Specialist, time and confirmation, no calls.' },
      { title: 'Automatic reminders', description: 'Push and email reminders before every appointment.' },
      { title: 'Clinic dashboard', description: 'Schedule, patients and cancellations in one place.' },
    ],
  },
  {
    tagline: 'A dashboard that brings orders, inventory and deliveries together to make decisions in real time.',
    client: 'Atlas',
    services: 'Custom development · Integrations',
    duration: '16 weeks',
    challengeTitle: 'Five systems and no clear answer.',
    challenge:
      'The operations team checked orders in one system, inventory in another and deliveries in spreadsheets. Putting together the weekly report took a whole day, and problems surfaced late, once they were already affecting customers.',
    solutionTitle: 'Everything in one dashboard, up to date and with alerts.',
    solution:
      'We connected the ERP, the store and the carrier to a custom platform. We designed a dashboard with real-time metrics, alerts that prioritize themselves and reports generated with one click.',
    captions: ['Alerts that prioritize themselves', 'Reports ready to share'],
    built: [
      { title: 'Real-time data', description: 'Orders, inventory and deliveries synced every minute.' },
      { title: 'Smart alerts', description: 'A heads-up when something runs late, before the customer notices.' },
      { title: 'One-click reports', description: 'The weekly report went from a day to a minute.' },
    ],
  },
];
