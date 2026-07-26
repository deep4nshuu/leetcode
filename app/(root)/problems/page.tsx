import { getCurrentUserData } from '@/modules/auth/actions'
import { getAllProblem } from '@/modules/problems/actions';
import ProblemsTable from '@/modules/problems/components/problems-table';
import React from 'react'

const ProblemPage = async() => {

  const user = await getCurrentUserData();

  const {data:problems, error} = await getAllProblem()

  if(error){
    return (
      <div className='flex items-center justify-center min-h-screen'>
        <p className='text-destructive'>Error loading problems: {error}</p>
      </div>
    )
  }

  return (
    <div className='container mx-auto py-32'>
      <ProblemsTable problems={problems} user={user} />
    </div>
  )
}

export default ProblemPage
