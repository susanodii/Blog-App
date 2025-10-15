import { Link } from 'react-router-dom';
import type { PostWithUser } from '../types/type';


interface NewsPostCardProps {
  post: PostWithUser;
}

const NewsPostCard = ({ post }: NewsPostCardProps) => {
  
  const formattedDate = new Date().toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });

  return (
    <article className="bg-white border-b border-gray-200 pb-6 mb-6 last:border-b-0 last:mb-0">
      
      <h2 className="text-xl font-bold text-gray-900 mb-3 leading-tight hover:text-red-700 transition-colors duration-200">
        {post.title}
      </h2>
      
      
      <div className="flex items-center mb-3">
        <span className="text-red-600 text-sm font-medium">
          {formattedDate}
        </span>
      </div>
      
      
      <p className="text-gray-700 mb-4 leading-relaxed line-clamp-3">
        {post.body}
      </p>
      
    
      <div className="flex justify-between items-center">
        {post.user && (
          <span className="text-sm text-gray-500">
            By {post.user.name}
          </span>
        )}
        <Link
          to={`/post/${post.id}`}
          className="text-red-700 hover:text-red-800 font-medium text-sm uppercase tracking-wide transition-colors duration-200 flex items-center"
        >
          Read More
          <svg 
            className="w-4 h-4 ml-1" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2} 
              d="M9 5l7 7-7 7" 
            />
          </svg>
        </Link>
      </div>
    </article>
  );
};

export default NewsPostCard;