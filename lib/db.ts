import { Pool } from "pg";
import { PrismaClient } from "./generated/prisma/client";
import {PrismaPg} from '@prisma/adapter-pg'


// globalThis doesn't create prisma -> it only tells ts -> property names prisma may exist here
const globalForPrisma = globalThis as unknown as {
    prisma: PrismaClient | undefined
}

const pool = new Pool({
    connectionString: process.env.DATABASE_URL
})

const adapter = new PrismaPg(pool)

export const prisma = new PrismaClient({
    adapter: adapter
})

// it save prisma client to global box -> if first client is created
if(process.env.NODE_ENV !== 'production'){
    globalForPrisma.prisma = prisma
}


// Why we make prisma client global in development?
// Because in productn, npm start instead of npm run -> no faster refresh -> server start once -> So singleton or global appraoch is required to avoid multiple instances during development






/*

# 
import { PrismaClient } from "./generated/prisma/client";
import {PrismaPg} from '@prisma/adapter-pg'

export const prisma = new PrismaClient({
    adapter: new PrismaPg({connectionString: process.env.DATABASE_URL})
})

We can use only this but in productn, If we make a prisma client using this appraoch then whenevr my app reload or hot reload it creates a new prisma client everytime which will lead to lot of concurrent connectn with db or it creates bunch of client after multiple reload OR Every client opens its own db connectn-> 
But we only need one connectn -> so for that we save connnectn in memory and after reloading we check memory if we have then we use that else we create new

Hot reload - Whenvr we make changes inside our app -> nextjs only reload changed module -> to sync changes instantly -> no need to stop & start again -> But it creates new client -> whenevr module reloads -> many db connectns

Without hot reload : App started -> Prisma client created once -> And done -> Means Singleton client created -> evry call use that client -> So we use globalThis to create client

Singleton - There should only evr be one instance of an object throughout the applicatn

globalThis - global object in js that survues module reloads during development


*/