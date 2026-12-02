import { NextResponse } from "next/server";
import { LISTINGS } from "@/data/listings";

export const GET = () => NextResponse.redirect(LISTINGS.facebook.share, 301);
