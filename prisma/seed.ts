import { PrismaClient, Role } from "@prisma/client";

import { usersSeeder } from "./seeders/users";
import { quotationParamsSeeder } from "./seeders/quotation-params";
import { salesSeeder } from "./seeders/sales";
import { hash } from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  // Seed users
  console.log("Seeding users...");
  for (const user of usersSeeder) {
    const hashed = await hash(user.password, 12);
    await prisma.user.upsert({
      where: { email: user.email },
      update: {
        password: hashed,
      },
      create: {
        ...user,
        role: user.role as Role,
        password: hashed,
      },
    });
  }
  console.log(`✓ Seeded ${usersSeeder.length} users`);

  // Seed quotation params
  console.log("Seeding quotation parameters...");
  for (const param of quotationParamsSeeder) {
    await prisma.quotationParams.upsert({
      where: {
        brand_model: {
          brand: param.brand,
          model: param.model
        }
      },
      update: param,
      create: param,
    });
  }
  console.log(`✓ Seeded ${quotationParamsSeeder.length} quotation parameters`);

  // Seed sales
  console.log("Seeding sales...");
  for (const sale of salesSeeder) {
    await prisma.sale.upsert({
      where: { saleNumber: sale.saleNumber },
      update: sale,
      create: sale,
    });
  }
  console.log(`✓ Seeded ${salesSeeder.length} sales`);
}
main()
  .then(() => prisma.$disconnect())
  .catch(async (e) => {
    await prisma.$disconnect();
    process.exit(1);
  });
