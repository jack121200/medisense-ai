const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function main() {
  const patients = await prisma.patient.findMany({
    select: {
      id: true,
      patientCode: true,
      isSeeded: true
    }
  });

  console.table(patients);
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
