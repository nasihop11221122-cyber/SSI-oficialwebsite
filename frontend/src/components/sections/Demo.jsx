import React from 'react'
import { ArrowBtn } from '../layout/ArrowBtn'
import { UseInViewWrapper } from '../layout/UseInViewWrapper'
import { TEAM } from '../../constants/teamdata.js'
import {HoverRevealCard} from '../layout/HoverRevilCard.jsx'

const Demo = () => {


    return (
        <>
            <div className='my-20 mx-auto w-full min-h-screen'>
                <ArrowBtn
                    label='learn more'
                    iconBg='bg-black'
                    textColor='text-white'
                    hoverTextColor='text-green'
                />
            </div>

            <div className='w-full h-[90vh]'>
                Lorem ipsum, dolor sit amet consectetur adipisicing elit. Nulla culpa quod doloremque, velit facere eum ratione expedita laudantium incidunt reiciendis debitis commodi? Itaque tempore voluptate mollitia temporibus perferendis, repudiandae sequi.
            </div>

            <div className='my-20'>
                <UseInViewWrapper delay={100}
                    duration={800}
                    distance={50}
                    className="my-class">

                    <h1 className='text-7xl text-center'>Testing while In view</h1>

                </UseInViewWrapper>
            </div>

            <div className='my-20 w-full flex flex-wrap'>
                <h1 className='text-7xl text-center'>Team Section</h1>
                {
                    TEAM.map(
                        (member, index) => (
                            <HoverRevealCard
                                key={member.id}
                                {...member}
                                animDelay={index * 150}
                            />
                        )
                    )

                }
            </div>


        </>
    )
}

export default Demo