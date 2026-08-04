import { prisma } from "@/lib/db";

export async function GET() {
  const data = await prisma.test.findMany();
  return Response.json(data);
}