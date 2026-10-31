import { useParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { Fragment, useEffect, useRef } from 'react'
import toast from 'react-hot-toast'
import CoursesDetailComments from './comments/CoursesDetailComments'
import CoursesDetailContent from './content/CoursesDetailContent'
import CoursesDetailHeader from './header/CoursesDetailHeader'
import { getCoursesFilterPage } from '../../../services/api/get-data/CoursesDetail'
import OtherCourses from './comments/OtherCourses'
import { CoursesList } from '../courses/content/coursesList/CoursesList'
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const CoursesDetail = () => {


    const layoutRef = useRef(null);

    useGSAP(() => {
    gsap.from(layoutRef.current, {
    opacity: 0,
    y: 30,
    duration: 0.8,
    ease: "power2.out",
    });
}, { scope: layoutRef });

    const {id}= useParams()

    const params = {
        CourseId: id ? id : undefined,
    }
    const {data , isPending , isError} = useQuery({
            queryKey:["coursesList" , params ],
            queryFn: () => getCoursesFilterPage(params),
    })

    useEffect(() => {
        if (isError) return toast.error("خطایی رخ داده است")
        console.log(data , isPending , isError )
    }, [isPending , isError , data ,])
    

return (
    <div className='max-w-6xl mx-auto px-4 py-8 flex flex-col gap-10 [&_*]:max-w-full'>
        
        {isPending ?
        <div className='mx-auto my-10 w-50 h-50 rounded-full border-b-2 border-dotted animate-spin'></div> :
        <Fragment ref={layoutRef}>
            {/* header */}
            <CoursesDetailHeader coursesData={data}/>

            {/* content  */}
            <CoursesDetailContent coursesData={data}/>

            {/* comment */}
            <CoursesDetailComments coursesData={data}/>

            {/* OtherCourses */}
            <OtherCourses courses={CoursesList} />
        </Fragment>
        
        } 
    </div>
)
}

export  {CoursesDetail}