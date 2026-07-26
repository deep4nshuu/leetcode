import { Pool } from "pg";
import { PrismaClient } from "./generated/prisma/client";
import {PrismaPg} from '@prisma/adapter-pg'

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


if(process.env.NODE_ENV !== 'production'){
    globalForPrisma.prisma = prisma
}








/*

# 
import { PrismaClient } from "./generated/prisma/client";
import {PrismaPg} from '@prisma/adapter-pg'

export const prisma = new PrismaClient({
    adapter: new PrismaPg({connectionString: process.env.DATABASE_URL})
})

We can use only this but in productn, If we make a prisma client using this appraoch then whenevr my app reload or hot reload it creates a new prisma client everyttime which will lead to lot of concurrent connectn with db or it creates bunch of client after multiple reload -> 
But we only need one connectn -> so for that we save connnectn in memory and after reloading we check memory if we have then we use that else we create new

Hot reload - Whenvr we mae changes inside our app -> nextjs server will restart -> to sync changes


*/