import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import type { PostWithUser } from '../types/type';
import { api } from '../service/api';
import LoadingSpinner from '../Component/LoadingSpinner';
import TopStories from './TopStories';


const DetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const [post, setPost] = useState<PostWithUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPost = async () => {
      if (!id) return;

      try {
        setLoading(true);
        setError(null);
        const postData = await api.getPostWithUser(id);
        setPost(postData);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch post');
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="container mx-auto px-4">
          <LoadingSpinner />
        </div>
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="container mx-auto px-4">
          <div className="bg-red-100 border border-red-400 text-red-700 px-6 py-4 rounded-lg text-center max-w-2xl mx-auto">
            <h2 className="text-xl font-bold mb-3 text-red-900">Error Loading Post</h2>
            <p className="mb-4">{error || 'Post not found'}</p>
            <Link
              to="/"
              className="inline-block bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg transition-colors duration-200 font-medium"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Back Navigation */}
        <Link
          to="/"
          className="inline-flex items-center text-gray-600 hover:text-red-700 mb-8 transition-colors duration-200 font-medium group"
        >
          <svg className="w-5 h-5 mr-2 transform group-hover:-translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to All Posts
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <article className="bg-white rounded-xl shadow-lg overflow-hidden">
              {/* Article Header */}
              <div className="p-8 border-b border-gray-100">
                <div className="flex items-center text-sm text-red-600 font-medium mb-4">
                  <span>FEATURED STORY</span>
                  <span className="mx-2">•</span>
                  <span>{new Date().toLocaleDateString('en-US', { 
                    month: 'long', 
                    day: 'numeric', 
                    year: 'numeric' 
                  })}</span>
                </div>
                
                <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 leading-tight">
                  {post.title}
                </h1>
                
                {post.user && (
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-red-600 rounded-full flex items-center justify-center">
                        <span className="text-white font-bold text-sm">
                          {post.user.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">{post.user.name}</p>
                        <p className="text-sm text-gray-500">@{post.user.username}</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Article Body */}
              <div className="p-8">
                <div className="prose max-w-none">
                  <p className="text-gray-700 text-lg leading-relaxed whitespace-pre-line">
                    {post.body}
                  </p>
                </div>

                {/* Article Footer */}
                <div className="mt-8 pt-6 border-t border-gray-100">
                  <div className="flex flex-wrap items-center justify-between text-sm text-gray-500">
                    <div className="flex items-center space-x-4">
                      <span>Post ID: {post.id}</span>
                      <span>•</span>
                      <span>User ID: {post.userId}</span>
                    </div>
                    <div className="flex items-center space-x-2 mt-2 sm:mt-0">
                      <button className="hover:text-red-600 transition-colors duration-200">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h.01M12 12h.01M19 12h.01M6 12a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0z" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          </div>

          {/* Sidebar with Top Stories */}
          <div className="lg:col-span-1">
            <div className="sticky top-8">
              <TopStories currentPostId={post.id.toString()} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailPage;