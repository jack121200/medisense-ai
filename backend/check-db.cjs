const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

async function main() {
  const models = [
    "user",
    "patient",
    "admission",
    "clinicalSnapshot",
    "alert",
    "mlPrediction"
  ];

  for (const model of models) {
    try {
      console.log(`${model}:`, await prisma[model].count());
    } catch (error) {
      console.log(`${model}: ERROR - ${error.message}`);
    }
  }
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
