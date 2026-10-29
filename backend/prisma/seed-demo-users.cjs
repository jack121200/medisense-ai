
const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcryptjs");

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash("MediSense@2024", 12);

  const users = [
    {
      email: "admin@medisense.ai",
      firstName: "Admin",
      lastName: "User",
      role: "ADMIN",
    },
    {
      email: "doctor@medisense.ai",
      firstName: "Dr. Sarah",
      lastName: "Chen",
      role: "DOCTOR",
    },
    {
      email: "nurse@medisense.ai",
      firstName: "Nurse Rahul",
      lastName: "Sharma",
      role: "NURSE",
    },
    {
      email: "analyst@medisense.ai",
      firstName: "Dr. Arjun",
      lastName: "Analytics",
      role: "ANALYST",
    },
    {
      email: "patient@medisense.ai",
      firstName: "Patient",
      lastName: "Demo",
      role: "PATIENT",
    },
  ];

  for (const user of users) {
    await prisma.user.upsert({
      where: { email: user.email },
      update: {
        passwordHash,
        role: user.role,
      },
      create: {
        ...user,
        passwordHash,
        department: "General Medicine",
      },
    });

    console.log(`Ready: ${user.email}`);
  }
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
