import { NextRequest, NextResponse } from "next/server";
import prismaClient from "@/app/lib/db";

export async function POST(req: NextRequest) {
    const data = await req.json();

    await prismaClient.user.create({
        data: {
            username: data.username,
            password: data.password
        }
    });
    // return a json to the client with a message that the user has been signed up
    return NextResponse.json({
        message: "you have been signed up"
    });
}

export async function GET(req: NextRequest){
    const user = await prismaClient.user.findFirst();
    return NextResponse.json({
        user
    })
}