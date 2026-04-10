import React from 'react'
import { SectionBtn } from '../UI/SectionBtn'
import { SecHeading } from '../UI/Secheading'

const Team = () => {


    return (
        <>
            <section className='min-h-screen w-full grid p-6 my-4 border'>

                <div className='p-5 flex flex-col items-center text-center lg:items-start lg:text-left'>
                    <SectionBtn
                        label='Our Team'
                        onClick={() => console.log('ourteam btn click')} />

                    <SecHeading title='Meet the experts'
                        subtitle='behind gence' />
                </div>

                

            </section>

        </>
    )
}

export default Team