import { DBconnection } from "@/app/utils/config/db";
import MobileModel from "@/app/utils/models/Mobile";
import { NextResponse } from "next/server";
const ConnectDB = async () => {
  await DBconnection();
};
ConnectDB();

export async function GET() {
  const mobileData = await MobileModel.find({});
  return NextResponse.json(mobileData);
}
export async function POST(request) {
  const { title, model, price } = await request.json();
  await MobileModel.create({
    title,
    model,
    price,
  });
  return NextResponse.json({ success: "Mobile added successfully" });
}
export async function PUT(request) {
  const mobileId = request.nextUrl.searchParams.get("id");
  const {
    newTitle: title,
    newModel: model,
    newPrice: price,
  } = await request.json();

  await MobileModel.findByIdAndUpdate(mobileId, { title, model, price });
  return NextResponse.json({ msg: "Mobile Product updated" });
}
