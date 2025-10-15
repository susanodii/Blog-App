import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import type { PostWithUser } from '../types/type';
import { api } from '../service/api';
import LoadingSpinner from '../Component/LoadingSpinner';


interface TopStoriesProps {
  currentPostId?: string;
  limit?: number;
}

const TopStories = ({ currentPostId, limit = 8 }: TopStoriesProps) => {
  const [posts, setPosts] = useState<PostWithUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const fetchTopStories = async () => {
      try {
        setLoading(true);
        const allPosts = await api.getPostsWithUsers();
        
        const filteredPosts = allPosts
          .filter(post => post.id.toString() !== currentPostId)
          .slice(0, limit);
        setPosts(filteredPosts);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch stories');
      } finally {
        setLoading(false);
      }
    };

    fetchTopStories();
  }, [currentPostId, limit]);

  
  useEffect(() => {
    if (posts.length > 0) {
      const interval = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % posts.length);
      }, 5000); // Change slide every 5 seconds

      return () => clearInterval(interval);
    }
  }, [posts.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % posts.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + posts.length) % posts.length);
  };

  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Top Stories</h2>
        <LoadingSpinner />
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Top Stories</h2>
        <p className="text-red-600 text-sm">Failed to load stories</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden">
      {/* Header */}
      <div className="border-b border-gray-100 px-6 py-4">
        <h2 className="text-xl font-bold text-gray-900 flex items-center">
          <span className="w-1 h-6 bg-red-600 rounded mr-3"></span>
          Top Stories
        </h2>
      </div>

      {/* Slider Container */}
      <div className="relative">
        {/* Slides */}
        <div className="overflow-hidden">
          <div 
            className="flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
          >
            {posts.map((post, index) => (
              <div key={post.id} className="w-full flex-shrink-0">
                <div className="p-6">
                  {/* Story Number */}
                  <div className="flex items-center mb-3">
                    <span className="bg-red-100 text-red-700 text-sm font-bold px-2 py-1 rounded">
                      #{index + 1}
                    </span>
                    <span className="text-xs text-gray-500 ml-2">
                      {new Date().toLocaleDateString('en-US', { 
                        month: 'short', 
                        day: 'numeric' 
                      })}
                    </span>
                  </div>

                  {/* Story Title */}
                  <h3 className="font-bold text-gray-900 mb-3 leading-tight line-clamp-2 hover:text-red-700 transition-colors duration-200">
                    <Link to={`/post/${post.id}`}>
                      {post.title}
                    </Link>
                  </h3>

                  {/* Story Excerpt */}
                  <p className="text-gray-600 text-sm mb-4 leading-relaxed line-clamp-3">
                    {post.body.replace(/\n/g, ' ').substring(0, 100)}...
                  </p>

                  {/* Read More */}
                  <Link
                    to={`/post/${post.id}`}
                    className="inline-flex items-center text-red-700 hover:text-red-800 font-medium text-sm transition-colors duration-200"
                  >
                    Read Full Story
                    <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        
        {posts.length > 1 && (
          <>
            <button
              onClick={prevSlide}
              className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 rounded-full p-2 shadow-lg transition-all duration-200 hover:scale-110"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 rounded-full p-2 shadow-lg transition-all duration-200 hover:scale-110"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </>
        )}

        
        {posts.length > 1 && (
          <div className="flex justify-center space-x-2 pb-4">
            {posts.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === currentSlide ? 'bg-red-600 w-4' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
        )}
      </div>


      <div className="border-t border-gray-100 px-6 py-4">
        <Link
          to="/"
          className="flex items-center justify-center text-gray-600 hover:text-red-700 font-medium text-sm transition-colors duration-200"
        >
          View All Stories
          <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </Link>
      </div>
    </div>
  );
};

export default TopStories;