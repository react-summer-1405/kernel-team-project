import { useParams } from 'react-router-dom'
import NewsDetailComments from './comments/NewsDetailComments'
import NewsDetailContent from './content/NewsDetailContent'
import NewsDetailHeader from './header/NewsDetailHeader'
import { useQuery } from '@tanstack/react-query'
import { getNewsDetailPage } from '../../../services/api/get-data/GetNews'
import { Fragment, useEffect } from 'react'
import toast from 'react-hot-toast'

const NewsDetail = () => {

    const {id}= useParams()

    const params = {
        Id: id ? id : undefined,
    }
    const {data , isPending , isError} = useQuery({
            queryKey:["coursesList" , params ],
            queryFn: () => getNewsDetailPage(params),
    })

    useEffect(() => {
        if (isError) return toast.error("خطایی رخ داده است")
        console.log(data , isPending , isError )
    }, [isPending , isError , data ,])
    

return (
    <div className='max-w-6xl mx-auto px-4 py-8 flex flex-col gap-10 '>
        
        {isPending ?
        <div className='mx-auto my-10 w-50 h-50 rounded-full border-b-2 border-dotted animate-spin'></div> :
        <Fragment>
            {/* header */}
            <NewsDetailHeader newsData={data?.detailsNewsDto}/>

            {/* content  */}
            <NewsDetailContent newsData={data?.detailsNewsDto}/>

            {/* comment */}
            <NewsDetailComments newsData={data?.commentDtos}/>
        </Fragment>
        
        } 
    </div>
)
}

export  {NewsDetail}