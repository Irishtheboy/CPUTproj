import { Task } from "./types";

export const sampleTasks: Omit<Task, "id" | "createdAt">[] = [
  {
    title: "Handle a Difficult Hotel Guest",
    description:
      "🏨 SCENARIO: You are the Front Desk Manager at The Grand Meridian Hotel (4-star). It's 2:15 PM on a busy Friday. Mr. Harrison, a business traveler, storms up to your desk visibly angry. His room isn't ready despite check-in being at 3 PM — he claims he was told early check-in was available. He has a critical client meeting in 90 minutes and is threatening to post a negative review online. How do you de-escalate the situation, resolve his concern professionally, and turn this into a positive experience that earns a 5-star review?",
    difficulty: "medium",
    type: "scenario",
  },
  {
    title: "Restaurant Overbooking Crisis",
    description:
      "🍽️ SCENARIO: You are the Restaurant Manager at Saveur, a fine-dining establishment in a 5-star hotel. It's 7:30 PM on a Saturday — your busiest night. The restaurant is fully booked. Mr. & Mrs. Dlamini, VIP regulars who spend R8,000+ per visit, arrive without a reservation and expect a table immediately. Three reserved tables are running 20 minutes late. A birthday party of 8 is due in 15 minutes. Describe your step-by-step approach to resolve this without losing any customer, maintaining the restaurant's reputation, and ensuring all guests feel valued.",
    difficulty: "hard",
    type: "scenario",
  },
  {
    title: "Food Safety & Hygiene Assessment",
    description:
      "📋 KNOWLEDGE CHECK: As a hospitality professional, food safety knowledge is non-negotiable. Answer the following questions clearly and accurately: (1) What is the temperature danger zone for food, and why is it critical? (2) How long can cooked food safely sit at room temperature before it must be discarded? (3) What does FIFO stand for in food storage, and how do you implement it? (4) Name three visible signs of food spoilage you would look for before service. (5) What is the correct handwashing procedure before handling food?",
    difficulty: "easy",
    type: "quiz",
  },
  {
    title: "Corporate Event Planning Simulation",
    description:
      "📊 SIMULATION: You are the Events Coordinator at The Prestige Convention Centre. A corporate client has booked a formal dinner for 80 senior executives. Requirements: 3-course plated meal, live jazz quartet, branded table settings with company logo, AV setup for a 20-minute presentation, and a cocktail reception beforehand. Budget: R65,000. Timeline: 6 weeks. Create a comprehensive event plan including: detailed timeline with milestones, vendor coordination strategy, staffing plan, contingency measures for common issues (no-shows, AV failure, dietary restrictions), and how you will ensure the client's brand is reflected throughout.",
    difficulty: "hard",
    type: "simulation",
  },
  {
    title: "Responding to a Negative Online Review",
    description:
      "🌟 SCENARIO: You are the General Manager of The Harbour View Hotel. A guest has posted the following 1-star review on TripAdvisor: 'Absolutely terrible experience. Room was dirty, food was cold, and the staff were rude and dismissive when I complained. Will never return and will tell everyone I know to avoid this place.' This review is now visible to thousands of potential guests. Write a professional, empathetic public response that: acknowledges the complaint without being defensive, apologizes appropriately, explains what action you are taking, and invites the guest to give you another chance — all while protecting the hotel's reputation.",
    difficulty: "easy",
    type: "scenario",
  },
  {
    title: "Upselling & Revenue Maximisation",
    description:
      "💼 SIMULATION: You are a Front Desk Agent at The Royale Boutique Hotel. A couple checks in for a standard double room on their wedding anniversary. You can see from the booking notes that it's a special occasion. The hotel offers: a Superior Suite upgrade (R800 extra/night), a couples' spa package (R1,200), a romantic dinner package with champagne (R950), and a late checkout option (R300). Describe: (1) Three specific upselling opportunities you would present and the exact language you would use for each. (2) How you would handle a polite refusal while still leaving the guests feeling valued and excited about their stay. (3) How you would personalise the experience to make their anniversary unforgettable.",
    difficulty: "medium",
    type: "simulation",
  },
];
