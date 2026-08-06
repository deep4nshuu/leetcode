"use server";

import {prisma} from '@/lib/db'
import { currentUser } from '@clerk/nextjs/server'

export async function onBoardUser(){
    try {
        const user = await currentUser()

        if(!user){
            return {success: false, error: "No authenticated user exist"}
        }

        const {id, firstName, lastName, emailAddresses, imageUrl, username} = user;

        // here user can login & logout multiple times, so we use upsert instead of create
        const newUser = await prisma.user.upsert({
            where:{
                clerkId: id
            },
            update: {
                firstName: firstName || null,
                lastName: lastName || null,
                email: emailAddresses[0].emailAddress || "",
                username: username || "",
                imageUrl: imageUrl || null
            },
            create: {
                clerkId: id,
                firstName: firstName || null,
                lastName: lastName || null,
                username: username || "",
                email: emailAddresses[0].emailAddress || "",
                imageUrl: imageUrl || null
            },
        })
    } catch (error) {
        console.log(error)
    }
}


export async function currentUserRole(){
    try {
        const user = await currentUser();

        if(!user){
            return {success: false, error: "No authenticated user exist"}
        }

        const {id} = user;

        const userRole = await prisma.user.findUnique({
            where: {
                clerkId: id
            },
            select: {
                role: true
            }
        })

        return userRole?.role;
    } catch (error) {
        console.log(error)
    }
}

export const getCurrentUserData = async() => {
    try {
        const user = await currentUser();
        if(!user){
            return {success: false, error: "No authenticated user found"};
        }

        const data = await prisma.user.findUnique({
            where: {
                clerkId: user.id
            },
            include: {
                submissions: true,
                solvedProblems: true,
                playlists: true
            }
        })

        return data;
    } catch (error) {
        
    }
}