import NewsDetailComments from './comments/NewsDetailComments'
import NewsDetailContent from './content/NewsDetailContent'
import NewsDetailHeader from './header/NewsDetailHeader'

const NewsDetail = () => {
return (
    <div className='max-w-6xl mx-auto px-4 py-8 flex flex-col gap-10 dark:text-white'>
        
         {/* header */}
        <NewsDetailHeader/>

        {/* content  */}
        <NewsDetailContent/>

        {/* comment */}
        <NewsDetailComments/> 
    </div>
)
}

export  {NewsDetail}