import axios from 'axios'

export function getJudge0LanguageId(language:string){
    const languageMap = {
        "PYTHON": 71,
        "JAVASCRIPT": 63,
        "JAVA": 62
    }

    return languageMap[language.toUpperCase() as keyof typeof languageMap] 
}

export function getLanguageName(languageId: number){
    const LANGUAGE_NAMES = {
        74: "TypeScript",
        63: "JavaScript",
        71: "Python",
        62: "Java"
    }

    return LANGUAGE_NAMES[languageId as keyof typeof LANGUAGE_NAMES] || "Unknown"
}


// create fn to submit all testcases in batch
export async function submitBatch(submissions:any){
    try {
        const options = {
        method: 'POST',
        url: 'https://ce.judge0.com/submissions/batch',
        params: {
            base64_encoded: false
        },
        headers: {
            Accept: "application/json",
            "Content-Type": "application/json"
        },
        data: {
            submissions: submissions
        }
    };

    const {data} = await axios.request(options)

    return data;
    } catch (error:any) {
        console.error("Judge0 error:", error.response?.data || error.message);
        throw error;
    }
}


// fn to get poll results in batch or toens
export async function pollBatchResults(
    tokens: string[],
    intervalMs = 1000,
    timeoutMs = 30000
){
    const startTime = Date.now();

    while(true){
        const options = {
            method: 'GET',
            url: 'https://ce.judge0.com/submissions/batch',
            params: {
                tokens: tokens.join(','),
                base64_encoded: 'false',
                fields: '*'
            },
            headers: {
                Accept: "application/json",
                "Content-Type": "application/json"
            }
        };

        const {data} = await axios.request(options);

        const results = data.submissions;

        const isAllDone = results.every(
            (r:any) => r.status.id !== 1 && r.status.id !==2
        );

        if(isAllDone) return results;

        if (Date.now() - startTime > timeoutMs) {
            throw new Error("Polling timed out before all submissions completed.");
        }

        await sleep(1000);
    }
}

export const sleep = (ms:number) => new Promise((resolve) => setTimeout(resolve, ms));