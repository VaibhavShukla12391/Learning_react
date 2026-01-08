import React from 'react'

function Profile({pic,name,desc}) {
  return (
    < >
        <div className='flex flex-col items-center    '>
            <div className=' w-60 flex flex-col justify-evenly items-center my-4 bg-gradient-to-br from-orange-300 via-white to-green-300'>
                <img 
                src={pic}
                alt="Virat Kholi"
                
                className='rounded-full bg-red-200 w-52 h-52 flex items-center justify-center'
            />
            <h1 className='font-extrabold p-3 text-3xl'>
                {name}
            </h1>
            <p className='font-semibold p-1 text-xl'>
                {desc}
            </p>
            </div>
        </div>
    </>
  )
}

export default Profile