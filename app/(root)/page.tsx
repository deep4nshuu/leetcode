import Image from "next/image";
import {Button} from '@/components/ui/button'
import { UserButton } from "@clerk/nextjs";
import { onBoardUser } from "@/modules/auth/actions";
import { Badge } from "@/components/ui/badge";
import {ChevronRight, Code2, Play, Star, Trophy, Users, Zap} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default async function Home() {

  await onBoardUser();

  const features = [
    {
      icon: <Code2 className="w-6 h-6" />,
      title: "Interactive Coding",
      description:
        "Practice with real-world coding challenges and get instant feedback on your solutions.",
    },
    {
      icon: <Trophy className="w-6 h-6" />,
      title: "Track Progress",
      description:
        "Monitor your improvement with detailed analytics and achievement systems.",
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Global Community",
      description:
        "Learn from thousands of developers worldwide and share your knowledge.",
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Real-time Feedback",
      description:
        "Get instant feedback on your solutions with detailed explanations.",
    },
  ];

  const stats = [
    { number: "50K+", label: "Problems Solved" },
    { number: "10K+", label: "Active Developers" },
    { number: "25+", label: "Programming Languages" },
    { number: "98%", label: "Success Rate" },
  ];

  const problemCategories = [
    {
      level: "Beginner",
      title: "Easy Problems",
      description:
        "Perfect for getting started with basic programming concepts and syntax.",
      count: "500+ Problems",
      color: "amber",
    },
    {
      level: "Intermediate",
      title: "Medium Problems",
      description:
        "Challenge yourself with data structures and algorithm problems.",
      count: "800+ Problems",
      color: "indigo",
    },
    {
      level: "Advanced",
      title: "Hard Problems",
      description:
        "Master complex algorithms and compete in programming contests.",
      count: "300+ Problems",
      color: "amber",
    },
  ];

  return (
    <div className="min-h-screen  transition-colors mt-24">

      {/* Hero Section */}
      <section className="min-h-screen flex flex-col justify-center items-center px-4 pt-16">
        <div className="max-w-6xl mx-auto text-center">
          {/* Badge */}
          <Badge
            variant="secondary"
            className="mb-8 bg-amber-50 dark:bg-amber-950 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800 hover:bg-amber-100 dark:hover:bg-amber-900"
          >
            <Star className="w-4 h-4 mr-2" />
            Join 10,000+ developers already coding
          </Badge>

          {/* Main Heading */}
          <h1 className="text-2xl md:text-5xl lg:text-6xl font-black text-gray-900 dark:text-white leading-tight mb-8">
            Master{" "}
            <span className="relative inline-block">
              <span className="px-6 py-3 bg-amber-500 dark:bg-amber-400 text-white dark:text-gray-900 rounded-2xl transform -rotate-1 inline-block shadow-lg">
                Problem
              </span>
            </span>{" "}
            Solving
            <br />
            with{" "}
            <span className="relative inline-block">
              <span className="px-6 py-3 bg-indigo-600 dark:bg-indigo-500 text-white rounded-2xl transform rotate-1 inline-block shadow-lg">
                Code
              </span>
            </span>
          </h1>

          {/* Subheading */}
          <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-12 leading-relaxed">
            Challenge yourself with thousands of coding problems, compete with
            developers worldwide, and accelerate your programming journey with
            real-time feedback and expert solutions.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <Button
              size="lg"
              className="bg-amber-500 hover:bg-amber-600 dark:bg-amber-400 dark:hover:bg-amber-500 text-white dark:text-gray-900 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all"
            >
              <Play className="w-5 h-5 mr-2" />
              Start Coding Now
              <ChevronRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-2 border-indigo-300 dark:border-indigo-600 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-50 dark:hover:bg-indigo-950"
            >
              Browse Problems
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 dark:text-gray-400 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section
        id="features"
        className="py-24 bg-gray-50 dark:bg-neutral-900/50"
      >
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
              Everything you need to{" "}
              <span className="text-amber-600 dark:text-amber-400">excel</span>
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Our platform provides comprehensive tools and resources to help
              you become a better programmer
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card
                key={index}
                className="hover:shadow-lg transition-shadow duration-200 border-gray-200 dark:border-gray-700"
              >
                <CardHeader>
                  <div
                    className={`w-12 h-12 ${
                      index % 2 === 0
                        ? "bg-amber-100 dark:bg-amber-900"
                        : "bg-indigo-100 dark:bg-indigo-900"
                      } rounded-xl flex items-center justify-center ${
                      index % 2 === 0
                        ? "text-amber-600 dark:text-amber-400"
                        : "text-indigo-600 dark:text-indigo-400"
                    } mb-4`}
                  >
                    {feature.icon}
                  </div>
                  <CardTitle className="text-gray-900 dark:text-white">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600 dark:text-gray-300">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Problem Categories */}
      <section id="problems" className="py-24">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
              Choose your{" "}
              <span className="text-indigo-600 dark:text-indigo-400">
                challenge
              </span>
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              From beginner-friendly puzzles to advanced algorithmic challenges
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {problemCategories.map((category, index) => (
              <Card
                key={index}
                className={`border-2 hover:shadow-lg transition-all duration-200 ${
                  category.color === "amber"
                    ? "bg-amber-50 dark:bg-amber-950/30 border-amber-200 dark:border-amber-800 hover:border-amber-300 dark:hover:border-amber-700"
                    : "bg-indigo-50 dark:bg-indigo-950/30 border-indigo-200 dark:border-indigo-800 hover:border-indigo-300 dark:hover:border-indigo-700"
                }`}
              >
                <CardHeader>
                  <Badge
                    variant="secondary"
                    className={`w-fit ${
                      category.color === "amber"
                        ? "bg-amber-100 dark:bg-amber-900 text-amber-700 dark:text-amber-300"
                        : "bg-indigo-100 dark:bg-indigo-900 text-indigo-700 dark:text-indigo-300"
                    }`}
                  >
                    {category.level}
                  </Badge>
                  <CardTitle className="text-gray-900 dark:text-white">
                    {category.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <CardDescription className="text-gray-600 dark:text-gray-300">
                    {category.description}
                  </CardDescription>
                  <div
                    className={`font-semibold ${
                      category.color === "amber"
                        ? "text-amber-600 dark:text-amber-400"
                        : "text-indigo-600 dark:text-indigo-400"
                    }`}
                  >
                    {category.count}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-linear-to-r from-amber-600 to-amber-300  dark:from-amber-600 dark:to-indigo-600 rounded-md">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to start your coding journey?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Join thousands of developers who are improving their skills everyday
          </p>
          <Button
            size="lg"
            className="bg-white text-gray-900 hover:bg-gray-100 shadow-lg"
          >
            Get Started for Free
          </Button>
        </div>
      </section>

    </div>
  );
}





/*

Lib/utils contains  cn fn which hlp to merge two diff tail css classes into one

This leetcode project have 4 pages:
1. All problems page -> we can fetch problems from leetcode here
2. Create problem page(Admin)
3. Problem with id or specific problem page
4. Profile page -> We can show heatmap & streaks & badges on this page
5. We can create about page


# Project setup

# Chapter 1: Install nextjs & shadcn

Step1: Installing nextjs and shadcn ui

# Chapter 2: Db setup using prisma

Step 2: Setting up prisma inside app and set up postgres db with docker
npm i -D prisma -> npm i @prisma -> npx prisma init

we can setup postgres db in 2 ways:
1. With Neon -> spin up db and cpy url
Go to Neon and create project and cpy prisma ur;

2. Using docker compose
create a docker-compose.yml file inside that we write basic config to tell docer to spin a image or to pull postgree image and spin me a container so that i can use
5432 is docker port as it runs in isolated container

now got to package.json and inside script dev add this: 'docker compose up -d &&'  so that whenvr we run npm run dev, it first run docker image and then run app

Also change DB_url as : "postgresql://db:dbPass@port/postgresdbval" Ex:DATABASE_URL="postgresql://postgres:postgres123@localhost:5439/leetcode"

Step3: Create a test model inside schema -> npx prisma generate -> npx migration dev

Step 4: Create db.ts file and setup prisma client(16.10) and 19.42
If we make a prisma client using older appraoch then whenevr my app reload or hot reload it creates a new prisma client and it creates bunch of client after multiple reload -> So we only need one connectn -> so for that we save connnectn in memory and after reloading we check memory if we have then we use that else we create new -> 21.48

# Chapter 3: Authentication using Clerk

Step 5: Now setup Auth using clerk
Go to clerk dashboard and create applicatn ->
npm install @clerk/nextjs
cpy clerk keys and paste into env
create root proxy.ts file and add code from site to grant user auth throughout app
now add clerk provider inside layout file

Step 6: Create signin page as: app/sign-in/[[...sign-in]]/page.tsx
and paste code
Update proxy.ts file

Add env vars from there

Step 7: create layout file for auth folder
update root page

# Chapter 4: User onboarding with prisma
Saving user data into db, by creating user model and server action to save user into db whenevr user redirect to homepage

Step 8: Create user model in schema

Step 9: Create server action to save user to db as modules/auth/actions/index.ts file
inside server actn, we use currentUser fn to get curr user and upsert fn to create a user once and use that when it login again
create these fn : onBoardUser, currentUserRole
And use fn made inside actn in page

# Chapter 5: Creating Ui of navbar

Step 10: Create (root) and add root page.tsx inside that

Step 11: Now create a layout file and create ui

Step 12: Create home/components/navbar.tsx file for navbar

Step 13: Now to create any user as Admin -> go to prisma studio(npx prisma studio) -> change role to admin -> then save changes -> user become admin

Step 14: Now to add mode functionality -> go to shadcn -> search dar mode -> install theme
-> then create providers/theme-providers.tsx file & paste copied code
-> wrap root layout using themeprovider

Step 15: Create components/mode-toggle.tsx to add toogle btn by cpy-pasting code
install lucide-react


# Chapter 6: Judge-0 setup: setup locally or cloud integratn with Postman Api network
Judge 0 provides a isolated sandbox env to execute or run code 

# Chapter 7: Create problem -> Defining prisma schema & linking with admin user

# Flow of Problem Creatn
Let say:
Admin want to create a problem --> Problem will have title,desc,testCAses,sample,etc  --> then it goes to backend  --> to make it productn level app  -->  we don't store it directly into db  ->  instead we execute this once using judge0  --> If all test cases pass   --->  We will save to db

Also let say platform support  -> js, java, c++  --> then it will have starter code(codeSnippet)   -->   reference soln after submitting soln  --> which we will send to judge0 with testcase --> if passed save to db

So Flow will be : 
When we want to create problem -> it will have codeSnippet, examples, referenceSoln, testcase -> so we will send codeSnippet,referenceSoln with testcases in batch -> judge arrange them in queue -> And send tokens in respone -> then we make GET req or pollbatch -> where we send tokens -> then it start executing -> We ask is it done repeatedly by polling -> if all done -> collect stdout -> Compare expected output -> if true -> then create entry in db

IF user is fetching problem  --> then it will see only problem and starter code

Step 16: Create Problem model in schema file

# Chapter 7: Creating Backend routes

Step 17: Create api/create-problem/route.ts to create api route

Step 18: Create lib/judge0.ts file to get judge0 languages and their id
npm install axios -> to create

# Search judge0 docs about post batch submissns
-> While woring with judge0, we need : source_code(referenceSoln), lang_id, stdin(input of tescase), expected_output(output of testcase)

Step 19: Create a fn to submit all testcases in batch
Also fn to poll testcases

Polling : GET -> finished? -> No -> sleep(1s) -> GET again -> finished? -> No -> sleep(1s) -> GET again -> finished? -> Yes -> Return

tokens goes to GET submisn batch route -> And we keep on hitting till all our executn completes -> Or we get tokens one by one with status id when we constantly hit route till id is 1/2 -> so with every res tokens we get status id -> If id >3 : something is wrong -> If =< 3 : req processing
Status id : 1(in queue), 2(processing), 3(accepted), 4(wrong ans),...14


# Chapter 8: Role based access and ui for problem creatn form with sample problems
Step : Create create-problem page for only admins

Step 20: Create modules/problems/components/create-problem-form/index.ts to mae a problem creating form

Flow of Problem creatn:
User opens create problm page -> useForm() is created -> defaultFormVals are loaded -> Form field are displayed -> User types vals -> React hook form stores vals -> User clicks submit -> zodResolver(problemSchema) allow to use zod schema -> Zod validates every field : Invalid -> Show error OR Valid -> onSubmit() executes

Step 21: Create modules/problems/components/create-problem-form/form-header.tsx file to create form header component which will contain all header imp fields

Step 22: Create a hook for using create problem as hook/use-create-problem.ts 
npm i react-hook-form
npm i @hookform/resolvers
npm i zod -> to make schema, we use zod

Step 23: Create a problem resolver schema to be used in use-create-problem hook as modules/problems/schema/index.ts using zod

Step 24: Create modules/problems/constants/sample-problems.ts file which contains sample problem and use them in use-create-problem hook

Step 25: Create another component which allow to add basic info as modules/problems/components/create-problem-form/basic-info-section.tsx 

Step 26: Create another component which contains tags info and allow to add tags as modules/problems/components/create-problem-form/tags-section.tsx 

Step 27: Create component which allow to add multiple testcases  as modules/problems/components/create-problem-form/test-cases-section.tsx 

Step 28: Create another component create-problem-form/language-section.tsx which will contains info about lang or allow to add diff lang

Step 29: Now to add editor, we install this:
npm i @monaco-editor/react
And create a component as create-problem-form/code-editor.tsx file

Step 30: Create additional info section as create-problem-form/additional-info-section.tsx

Step 31: In create problem form fn, at last make a submit btn which contains a submit fn which need to be made there

# CHapter 9: Problem Route Page: Fetching all problems with Table ui, filters & search

Step 32: Create problem page inside (root)/problem to show all problems created by admin

Step 33: Create a action as modules/problems/actions/index.ts to get all the problems of specific admin

Step 34: Now create a component which contains problem table as: modules/problems/component/problem-table.tsx 

Step 35: Also create a component problem header which contains problem playlist as : modules/problems/component/problems-headers.tsx 

Step 36: Now create a hook which will contains all the filter for problem page as : modules/problems/hook/use-problem-filters.ts 

Step 37: Also create a component to show all the filters as : modules/problems/components/problem-filters.tsx 

Step 38: Also create a const vals file which contains constant files as : modules/problems/constants/index.ts 

Step 39: Create another hoo which will contains detaols about pagination or pages to be displayed on as: modules/problems/hoo/use-pagination.ts 

Step 40: Create two components, one which contains problem row and another problem empty as modules/problems/components/problem-row or problem-empty.tsx 

Step 41: Create a component to show btn of pagination which will be used in problem table for problem page as: modules -> components/problems-pagination.tsx


# Chapter 10: Problem solving page: Fetch by id with header, left/right sections & full layout
In this chapter, user will code and submit their problem solution or we create specific problem page where user code and submit its solution and code run there

Step 42: Create specific problem page with id as: app/problem/[id]/page.tsx 

# To create dynamic route fr client compo -> use useParams hook -> A Client Component hook that lets you read a route's dynamic params filled in by the current URL.

Step 43: create a server action inside problem/hook/index.ts to get problem by id

Step 44: Create a hook to use or fetch the problems data as problem/hooks/use-problem.ts 

Step 45: Now to make header of problem id page, Create a component which contain proble header such as title,tags,difficulty for the specific problem or problem by id page as module -> component/problem-header.tsx 

Step 46: Now to create the left side panel of problem id page which contain descriptn such as examples & constraints, create a component as : module -> component/problem-description.tsx 

Step 47: now for problem id page, create a compoent which contains example section for specific lang with input,output & explanatn as: module -> component/example-section.tsx 

Step 48: Now create the constraints section which contains all the contrains for specific problem a/c to id as : modules -> components/constraint-section.tsx to be used in problem-des sectn

# After adding constraints, left -side panel completed & only thing left in this side is to show problem tabs

Step 49: For adding problem tabs inside problem id page after problem descriptn, create a component as: problem-tabs.tsx -> they will contains submission, editorial & hints details

Step 50: Now left side panel is completed, So create the right side panel. IN right side we need submission data, so to grab data create a hook as: modules -> use-editor.ts to be used in code editor panel which allow to set boilerplate code for specific/choosen lang

Step 51: Create code editor panel which shows code editor with specific lang as modules with run and submit btn -> code-editor-panel.tsx 

Step 52: Now to show test cases on problem id page below code editor, create component for that as : modules -> compo/testcases-panel.tsx

-> code editor contains a term names readline(Js) which required by judge0 to accept testcase


# Chapter 11: Submissions & TestCases: Prisma Schema for storing execution data

Step 53: Now create problem submission schema(this is overall submisn means they too this much of time, is it accepted or not, etc) and test cases result(this i the detailed breadown of testcase) schema and solved problem schema in schema.prisma file
Run migrate and generate cmd

# User solves -> Problem -> We get -> Overall Submissn Result with status,time&memory -> But if we want to show individual testcases -> we show it -> And if all testcases accepted -> Mark the Current Problem for currently logged in user as DOne

Step 54: Create execute code fn to excute the code in index.ts problem actions And also create a get lang name fn to get lang name using id inside lib/judge0

Step 55: Now implement the onSubmit & onRun fns which will run when we submit or run code on code editor in use-editor file

Step 56: Now to show execution results in submission results panel, create a execution result component inside module

Step 57: This execution result component will show 2 another component to show submisn details & testcase table

Step 58: Now to sync or get the submission data and display on ui, we create a component as submission-history which contain subisn history

Step 59: To pass submissn history to problem tab, we create another hook as : use-submissn-history.ts

Step 60: Now to get all submissn of curnt user problem, create a fn to be used in this hook to fetch in index.ts problem actn

# Chapter 12 : Prisma Schema & Backend Endpt for creating playlists and adding problems

Step 61: Now create the playlist feature where we can make sheets, playlist,etc. So for that create Playlist schema model

Step 62: Now to create playlist routes, we can create a server actn or route/endpt. So we create a playlist endpt and it contains two route: one for adding problem and creating the playlist

Step 63: So create api/playlist/add-problem/route -> to add problem in playlist & api/playlist/route -> to create playlist which contains 2 request as GET and POST

# Chapter 13: Playlist Management: Create Playlist and Add Problems via modal with proper logic

Step 64: Create playlist folder which contains components as: modules/playlist/component/create-playlist.tsx 

Step 65: Create playlist/hooks/use-playlist-action.ts to create playlist related actn -> which contains handle create playlist fn

Step 66: Now import this hook inside problem table to create add playlist functionality there and when clic on create playlist btn redirect to playlist page , we add field inside problem header as onCreatePlaylist

-> Till now we are able to create playlist successfully, And now we want that whenever we clic on save btn on problem page -> it open another model -> which will fetch existing playlist and current problem -> add that problem in playlist

Step 67: So for that create add playlist components inside playlist component as add-to-playlist.tsx 

Step 68: After creating add to playlist modal, import in problem table & use it in problem table onSave field

# Chapter 14: Profile page ui: fetch user info,submisn,stats & playlists

Step 69: Create profile page as root/profile/page.tsx 

Step 70: For displaying user info, create a component as modules/profile/components/user-info-card.tsx  

Step 71: For showing profile stats, create a component as: profile-stats.tsx 

Step : To show solved problems of user, create solved problem component

Step : Now to show user created playlist, create component as playlist-section.tsx 

We can add heatmap & streaks on profile page



*/