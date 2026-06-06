import "dotenv/config";
import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaNeon } from "@prisma/adapter-neon";

const adapter = new PrismaNeon({ connectionString: process.env.DATABASE_URL! });
const db = new PrismaClient({ adapter });

// Rich 6-month dataset: Jan–Jun 2026, 7–9 transactions per month
const seedData = [
  // ── January 2026 ──
  { title: "January Salary",       amount: 75000, type: "income",  category: "Salary",        date: new Date("2026-01-01") },
  { title: "Freelance Logo Work",  amount: 12000, type: "income",  category: "Freelance",     date: new Date("2026-01-10") },
  { title: "Rent",                 amount: 18000, type: "expense", category: "Rent",          date: new Date("2026-01-01") },
  { title: "Grocery Run",          amount: 3800,  type: "expense", category: "Food",          date: new Date("2026-01-05") },
  { title: "Electricity Bill",     amount: 1600,  type: "expense", category: "Utilities",     date: new Date("2026-01-08") },
  { title: "Zomato Orders",        amount: 1200,  type: "expense", category: "Food",          date: new Date("2026-01-15") },
  { title: "Metro Recharge",       amount: 500,   type: "expense", category: "Transport",     date: new Date("2026-01-18") },
  { title: "Online Course",        amount: 2999,  type: "expense", category: "Education",     date: new Date("2026-01-22") },

  // ── February 2026 ──
  { title: "February Salary",      amount: 75000, type: "income",  category: "Salary",        date: new Date("2026-02-01") },
  { title: "Stock Dividend",       amount: 4200,  type: "income",  category: "Investment",    date: new Date("2026-02-14") },
  { title: "Rent",                 amount: 18000, type: "expense", category: "Rent",          date: new Date("2026-02-01") },
  { title: "Grocery Run",          amount: 4100,  type: "expense", category: "Food",          date: new Date("2026-02-06") },
  { title: "Doctor Visit",         amount: 800,   type: "expense", category: "Healthcare",    date: new Date("2026-02-12") },
  { title: "Valentine Dinner",     amount: 2400,  type: "expense", category: "Food",          date: new Date("2026-02-14") },
  { title: "Internet Bill",        amount: 999,   type: "expense", category: "Utilities",     date: new Date("2026-02-18") },
  { title: "Amazon Shopping",      amount: 3200,  type: "expense", category: "Shopping",      date: new Date("2026-02-22") },
  { title: "Cab Rides",            amount: 1100,  type: "expense", category: "Transport",     date: new Date("2026-02-26") },

  // ── March 2026 ──
  { title: "March Salary",         amount: 75000, type: "income",  category: "Salary",        date: new Date("2026-03-01") },
  { title: "Freelance Project",    amount: 18000, type: "income",  category: "Freelance",     date: new Date("2026-03-15") },
  { title: "Rent",                 amount: 18000, type: "expense", category: "Rent",          date: new Date("2026-03-01") },
  { title: "Grocery Run",          amount: 3600,  type: "expense", category: "Food",          date: new Date("2026-03-04") },
  { title: "Gym Membership",       amount: 1500,  type: "expense", category: "Healthcare",    date: new Date("2026-03-07") },
  { title: "Electricity Bill",     amount: 1800,  type: "expense", category: "Utilities",     date: new Date("2026-03-10") },
  { title: "Clothes Shopping",     amount: 4500,  type: "expense", category: "Shopping",      date: new Date("2026-03-20") },
  { title: "Movie Night",          amount: 800,   type: "expense", category: "Entertainment", date: new Date("2026-03-24") },
  { title: "Metro Recharge",       amount: 500,   type: "expense", category: "Transport",     date: new Date("2026-03-28") },

  // ── April 2026 ──
  { title: "April Salary",         amount: 75000, type: "income",  category: "Salary",        date: new Date("2026-04-01") },
  { title: "Gift from Family",     amount: 5000,  type: "income",  category: "Gift",          date: new Date("2026-04-10") },
  { title: "Rent",                 amount: 18000, type: "expense", category: "Rent",          date: new Date("2026-04-01") },
  { title: "Grocery Run",          amount: 3900,  type: "expense", category: "Food",          date: new Date("2026-04-03") },
  { title: "Flight Ticket",        amount: 8500,  type: "expense", category: "Transport",     date: new Date("2026-04-08") },
  { title: "Hotel Stay",           amount: 6000,  type: "expense", category: "Entertainment", date: new Date("2026-04-12") },
  { title: "Internet Bill",        amount: 999,   type: "expense", category: "Utilities",     date: new Date("2026-04-18") },
  { title: "Books",                amount: 1200,  type: "expense", category: "Education",     date: new Date("2026-04-22") },
  { title: "Pharmacy",             amount: 650,   type: "expense", category: "Healthcare",    date: new Date("2026-04-27") },

  // ── May 2026 ──
  { title: "May Salary",           amount: 75000, type: "income",  category: "Salary",        date: new Date("2026-05-01") },
  { title: "Freelance UI Work",    amount: 22000, type: "income",  category: "Freelance",     date: new Date("2026-05-20") },
  { title: "Mutual Fund Return",   amount: 3800,  type: "income",  category: "Investment",    date: new Date("2026-05-25") },
  { title: "Rent",                 amount: 18000, type: "expense", category: "Rent",          date: new Date("2026-05-01") },
  { title: "Grocery Run",          amount: 4200,  type: "expense", category: "Food",          date: new Date("2026-05-05") },
  { title: "Electricity Bill",     amount: 2100,  type: "expense", category: "Utilities",     date: new Date("2026-05-10") },
  { title: "Zomato Orders",        amount: 1800,  type: "expense", category: "Food",          date: new Date("2026-05-15") },
  { title: "Headphones",           amount: 5999,  type: "expense", category: "Shopping",      date: new Date("2026-05-18") },
  { title: "Cab Rides",            amount: 950,   type: "expense", category: "Transport",     date: new Date("2026-05-26") },

  // ── June 2026 ──
  { title: "June Salary",          amount: 75000, type: "income",  category: "Salary",        date: new Date("2026-06-01") },
  { title: "Freelance Logo Work",  amount: 15000, type: "income",  category: "Freelance",     date: new Date("2026-06-05") },
  { title: "Dividend",             amount: 3500,  type: "income",  category: "Investment",    date: new Date("2026-06-06") },
  { title: "Rent",                 amount: 18000, type: "expense", category: "Rent",          date: new Date("2026-06-01") },
  { title: "Grocery Run",          amount: 3200,  type: "expense", category: "Food",          date: new Date("2026-06-02") },
  { title: "Electricity Bill",     amount: 1800,  type: "expense", category: "Utilities",     date: new Date("2026-06-03") },
  { title: "Doctor Visit",         amount: 800,   type: "expense", category: "Healthcare",    date: new Date("2026-06-03") },
  { title: "Zomato",               amount: 650,   type: "expense", category: "Food",          date: new Date("2026-06-04") },
  { title: "Metro Recharge",       amount: 500,   type: "expense", category: "Transport",     date: new Date("2026-06-05") },
  { title: "Amazon Shopping",      amount: 2400,  type: "expense", category: "Shopping",      date: new Date("2026-06-06") },
];

async function main() {
  console.log("Clearing existing data...");
  await db.transaction.deleteMany();

  console.log(`Seeding ${seedData.length} transactions across 6 months...`);
  for (const tx of seedData) {
    await db.transaction.create({ data: tx });
  }
  console.log("Done.");
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(() => db.$disconnect());
