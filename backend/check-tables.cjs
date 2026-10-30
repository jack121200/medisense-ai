
const { Prisma } = require("@prisma/client");
const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

async function main() {
  console.log("\n========== ENUM VALUES ==========");

  for (const item of Prisma.dmmf.datamodel.enums) {
    console.log(`\n${item.name}:`);
    console.log(item.values.map(v => v.name).join(", "));
  }

  console.log("\n========== EXISTING USERS ==========");

  const users = await prisma.user.findMany({
    select: {
      id: true,
      email: true,
      firstName: true,
      lastName: true,
      role: true,
      department: true,
      specialization: true,
      isActive: true
    }
  });

  console.table(users);
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
