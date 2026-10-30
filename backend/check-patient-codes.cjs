const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function main() {
  const count = await prisma.patient.count({
    where: { patientCode: { startsWith: "PAT-" } }
  });
  console.log("Existing PAT- demo-style records:", count);
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
