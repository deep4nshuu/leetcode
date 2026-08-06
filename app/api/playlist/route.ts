import { prisma } from "@/lib/db";
import { getCurrentUserData } from "@/modules/auth/actions";
import { NextRequest, NextResponse } from "next/server";



export async function GET(request: NextRequest){
    try {
        const user = await getCurrentUserData();

        if(!user){
            return NextResponse.json({
                success: false, error: "Unauthorized User"
            }, {status: 401})
        }

        // Get user's playlist
        const playlists = await prisma.playlist.findMany({
            where: {
                userId: user?.id
            },
            include: {
                problems: {
                    include: {
                        problem: {
                            select: {
                                id: true,
                                title: true,
                                difficulty: true
                            }
                        }
                    }
                }
            },
            orderBy: { createdAt: 'desc'}
        })

        return NextResponse.json({
            success: true,
            playlists
        })

    } catch (error) {
        return NextResponse.json({
            success: false, error: "Failed to fetch playlists"
        }, {status: 500})
    }
}


export async function POST(request: NextRequest){
    try {
        const user = await getCurrentUserData();

        if(!user){
            return NextResponse.json({
                success: false, error: "Unauthorized user"
            }, {status: 401})
        }

        const {name, description} = await request.json()

        if(!name){
            return NextResponse.json({
                success: false, error: "Name is required"
            }, {status: 400})
        }

        const playlist = await prisma.playlist.create({
            data : {
                name,
                description,
                userId: user?.id
            }
        })

        return NextResponse.json({
            success: true, 
            playlist
        })
    } catch (error) {
        return NextResponse.json({
            success: false, error: "Error creating Playlist"
        }, {status: 500})
    }
}