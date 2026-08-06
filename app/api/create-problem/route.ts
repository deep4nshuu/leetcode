import { prisma } from "@/lib/db";
import { UserRole } from "@/lib/generated/prisma/enums";
import { getJudge0LanguageId, pollBatchResults, submitBatch } from "@/lib/judge0";
import { currentUserRole, getCurrentUserData } from "@/modules/auth/actions/index";
import { NextRequest, NextResponse } from "next/server";


export async function POST(request: NextRequest){
    try {

        // 1. get current user and it's role

        const userRole = await currentUserRole();
        const user = await getCurrentUserData();

        // 2. validate user and it's role

        if(!user){
            return NextResponse.json({error:"User not found"},{ status: 404 });
        }

        if(userRole !== UserRole.ADMIN){
            return NextResponse.json({error:'Unauthorized user'}, {status: 401})
        }

        // 3. De-structure the request

        const {
            title,
            description,
            difficulty,
            tags,
            examples,
            constraints,
            testCases,
            codeSnippets,
            referenceSolutions

        } = await request.json();

        // 4. Check required field is present or not and also testcase is present or not

        if(!title || !description || !difficulty || !testCases || !codeSnippets || !referenceSolutions){
            return NextResponse.json(
                {error:'Missing required fields'}, 
                {status: 400}
            )
        }

        if(!Array.isArray(testCases) || testCases.length === 0){
            return NextResponse.json(
                {error:'At least one test case is required'}, 
                {status: 400}
            )
        }

        // 5. POST and GET request for judge0 submisn and executn

        for(const [language, solutionCode] of Object.entries(referenceSolutions)){
            
            // 1. Get judge0 lang id for current lang -> judge0.ts -> to identify lang, judge0 does it by using lang_id
            const languageId = getJudge0LanguageId(language);

            // 2. Prepare judge0 submissions for all test cases
            /* 
                submisn = [
                {
                    souce_code:..,
                    lang_id:63,
                    stdin:'1 2',
                    expected_output:'3'
                },
                {
                ...},
                {...}]
            */
            const submissions = testCases.map(({input, output}) => ({
                source_code: solutionCode,
                language_id: languageId,
                stdin: input,
                expected_output: output
            }))

            // 3. Submit all testcases in one batch
            const submissionResults = await submitBatch(submissions);

            // 4. Extract tokens(they will help to match GET & POST req) from response
            const tokens = submissionResults.map((res:any) => res.token);

            // 5. Poll(repeatitive GET req) judge0 untill all submissions are done
            const results = await pollBatchResults(tokens);

            // 6. Verify each testcases passed -> if any failed: send error with testcase
            for(let i=0; i<results.length; i++){
                const result = results[i]

                if(result.status.id !==3){
                    return NextResponse.json(
                        {
                            error: `Validation failed for ${language}`,
                            testCases: {
                                input: submissions[i].stdin,
                                expectedOutput: submissions[i].expected_output,
                                actualOutput: result.stdout,
                                error: result.stderr || result.compile_output
                            },
                            details: result,
                        },
                        {status: 400}
                    )
                }
            }
        }

        // 6. Create the problem with specifc info

        const newProblem = await prisma.problem.create({
            data: {
                title,
                description,
                difficulty,
                tags,
                examples,
                constraints,
                testCases,
                codeSnippets,
                referenceSolutions,
                // @ts-ignore
                userId: user?.id
            }
        })

        // 7. Return the response

        return NextResponse.json({
            success: true,
            message: "Problem created successfully",
            data: newProblem
        }, {status: 201})

    } catch (error) {
        console.error("Db error", error);
        return NextResponse.json(
            { error: "Failed to save problem to db"},
            { status: 500}
        )
    }
}







/* 

# Complete Flow of Problem creatn:

Admin clicks "Create Problem"

        │
        ▼
Next.js POST /create-problem

        │
        ▼
Validate request

        │
        ▼
For each language
(JS, Python, Java)

        │
        ▼
Create submissions for every testcase

        │
        ▼
POST /submissions/batch
        │
        ▼
Judge0 queues execution
        │
        ▼
Returns Tokens
        │
        ▼
GET /submissions/batch?tokens=...
(repeated polling)
        │
        ▼
Judge0 finishes execution
        │
        ▼
Returns outputs
        │
        ▼
Verify every testcase passed
        │
        ▼
Save Problem in Database





*/
