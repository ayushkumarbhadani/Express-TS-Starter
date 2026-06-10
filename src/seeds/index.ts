import { connectDB } from "../config/db";

import { seedAdmin } from "./admin.seed";

const run = async () => {
  try {
    await connectDB();

    await seedAdmin();

    console.log(
      "Seeding completed",
    );

    process.exit(0);
  } catch (error) {
    console.error(error);

    process.exit(1);
  }
};

void run();