import { DBconnection } from "@/app/utils/config/db";
import LaptopModel from "@/app/utils/models/Laptop";
import { NextResponse } from "next/server";

const ConnectDB = async () => {
  await DBconnection();
};
ConnectDB();
export async function GET(request, { params }) {
  const id = params.id;

  const productId = await LaptopModel.findById(id);
  return NextResponse.json({ productId });
}
