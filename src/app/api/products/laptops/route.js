import LaptopModel from "@/app/utils/models/Laptop";
import { DBconnection } from "@/app/utils/config/db";
import { NextResponse } from "next/server";
const ConnectDB = async () => {
  await DBconnection();
};
ConnectDB();

export async function GET() {
  const laptopData = await LaptopModel.find({});
  return NextResponse.json(laptopData);
}
export async function POST(request) {
  const { name, laptopmodel, laptopprice } = await request.json();
  await LaptopModel.create({
    name,
    laptopmodel,
    laptopprice,
  });

  return Response.json({ Success: "laptops added successfully" });
}
export async function PUT(request) {
  const laptopId = request.nextUrl.searchParams.get("id");
  const { name, laptopmodel, laptopprice } = await request.json();
  await LaptopModel.findByIdAndUpdate(laptopId, {
    name,
    laptopmodel,
    laptopprice,
  });
  return Response.json({ Success: "Laptop updated successfully" });
}
export async function DELETE(request) {
  const laptopId = request.nextUrl.searchParams.get("id");
  await LaptopModel.findByIdAndDelete(laptopId);
  return Response.json({ Success: "Laptop data deleted successfully" });
}
