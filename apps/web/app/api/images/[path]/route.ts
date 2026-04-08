import {NextRequest, NextResponse} from "next/server";
import {env} from "@/env";

export const GET = async (
  req: NextRequest,
  { params }: { params: Promise<{ path: string[] }> },
) => {
  const { path } = await params;
  const url = `${env.NEXT_PUBLIC_API_URL}/uploads/${path}`;

  const res = await fetch(url);
  if (!res.ok) return NextResponse.error();

  const contentType = res.headers.get("content-type") || "image/png";
  const buffer = Buffer.from(await res.arrayBuffer());

  return new NextResponse(buffer, {
    status: 200,
    headers: { "Content-Type": contentType },
  });
};
