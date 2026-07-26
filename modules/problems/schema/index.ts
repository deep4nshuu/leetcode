import {z} from 'zod'

export const problemSchema = z.object({
    title: z.string().min(3, "Title must be atleast 3 chars"),
    description: z.string().min(10, "Description must be atleast 10 chars"),
    difficulty: z.enum(["EASY","MEDIUM","HARD"]).optional(),
    tags: z.array(z.string()).min(1, "Atleast one tag is required"),
    constraints: z.string().min(1, "Constraints is required"),
    hints: z.string().optional(),
    editorial: z.string().optional(),

    // this is structure of testcases
    testCases: z.array(
        z.object({
            input: z.string().min(1, "Input is required"),
            output: z.string().min(1, "Output is required")
        })
    ).min(1, "Atleast one testcase is required"),

    // example schema
    examples: z.object({
        JAVASCRIPT: z.object({
            input: z.string().min(1, "Input is required"),
            output: z.string().min(1, "Output is required"),
            explaination: z.string().optional()
        }),
        PYTHON: z.object({
            input: z.string().min(1, "Input is required"),
            output: z.string().min(1, "Output is required"),
            explaination: z.string().optional()
        }),
        JAVA: z.object({
            input: z.string().min(1, "Input is required"),
            output: z.string().min(1, "Output is required"),
            explaination: z.string().optional()
        }),
    }),

    // this is how codeSnippet or default code of particular lang look like
    codeSnippets: z.object({
        JAVASCRIPT: z.string().min(1, "JS code snippet is required"),
        PYTHON: z.string().min(1, "Python code snippet is required"),
        JAVA: z.string().min(1, "Java code snippet is required")
    }),

    referenceSolutions: z.object({
        JAVASCRIPT: z.string().min(1, "JS reference solution is required"),
        PYTHON: z.string().min(1, "Python reference solution is required"),
        JAVA: z.string().min(1, "Java reference solution is required"),
    })
})


// the above schema field will have some default vals which are->
export const defaultFormValues = {
    title: "",
    description: "",
    difficulty: undefined,
    tags: [''],
    constraints: "",
    hints: "",
    editorial: "",
    testCases: [{ input: "", output: ""}],

    examples: {
        JAVASCRIPT: { input: "", output: "", explaination: ""},
        PYTHON: { input: "", output: "", explaination: ""},
        JAVA: { input: "", output: "", explaination: ""}
    },

    codeSnippets: {
        JAVASCRIPT: "function solution() {\n // Write your code here\n}",
        PYTHON: "def solution():\n  #Write your code here\n     pass",
        JAVA: "public class solution {\n    public static void main(String[] args){\n code here\n     }\n}"
    },

    referenceSolutions : {
        JAVASCRIPT: "// Add your reference solution here",
        PYTHON: "# Add your reference solution here",
        JAVA: "// Add your reference solution here"
    }
}


export const LANGUAGES = ["JAVASCRIPT","PYTHON","JAVA"]

export const DIFFICULTY_OPTIONS = [
    {
        value: "EASY",
        label: "Easy",
        className: "bg-green-100 text-green-800"
    },
    {
        value: "MEDIUM",
        label: "Medium",
        className: "bg-amber-100 text-amber-800"
    },
    {
        value: "HARD",
        label: "Hard",
        className: "bg-red-100 text-red-800"
    }
]