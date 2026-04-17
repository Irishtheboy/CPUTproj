import { Task } from "./types";

export const sampleTasks: Omit<Task, "id" | "createdAt">[] = [
  {
    title: "Handle a Difficult Hotel Guest",
    description:
      "A guest arrives at the front desk furious because their room is not ready at 2 PM, even though check-in is at 3 PM. They have an important business meeting in 2 hours and demand immediate access. How do you handle this situation professionally while maintaining hotel standards?",
    difficulty: "medium",
    type: "scenario",
  },
  {
    title: "Restaurant Overbooking Crisis",
    description:
      "Your restaurant is fully booked for a Friday evening. A VIP guest (a regular who spends heavily) arrives without a reservation and expects a table immediately. Three other reserved tables are running late. Describe your step-by-step approach to resolve this without losing any customer.",
    difficulty: "hard",
    type: "scenario",
  },
  {
    title: "Food Safety & Hygiene Quiz",
    description:
      "Answer the following: (1) What is the danger zone temperature range for food? (2) How long can cooked food safely sit at room temperature? (3) What does FIFO stand for in food storage? (4) Name three signs of food spoilage. Provide clear, accurate answers.",
    difficulty: "easy",
    type: "quiz",
  },
  {
    title: "Event Planning Simulation",
    description:
      "You are coordinating a corporate dinner for 80 guests at a 4-star hotel. The client wants a 3-course meal, live music, and branded table settings. Budget is R45,000. Create a detailed event plan including timeline, vendor coordination, and contingency measures.",
    difficulty: "hard",
    type: "simulation",
  },
  {
    title: "Guest Complaint Resolution",
    description:
      "A guest posts a 1-star review online: 'Terrible service, cold food, rude staff.' You are the hotel manager. Write a professional public response to this review that acknowledges the complaint, apologizes appropriately, and invites the guest back.",
    difficulty: "easy",
    type: "scenario",
  },
  {
    title: "Upselling Techniques",
    description:
      "A couple checks in for a standard room on their anniversary. Describe three specific upselling opportunities you would present, the exact language you would use, and how you would handle a polite refusal while still leaving the guest feeling valued.",
    difficulty: "medium",
    type: "simulation",
  },
];
