import { useState, useEffect } from 'react';
import type { PostWithUser } from '../types/type';
import { api } from '../service/api';
import LoadingSpinner from '../Component/LoadingSpinner';
import SearchBar from '../Component/SearchBar';
import NewsPostCardProps from '../Component/NewsPostCard';
import ResponsiveAppBar from '../Component/Navbar';


const HomePage = () => {
  const [posts, setPosts] = useState<PostWithUser[]>([]);
  const [filteredPosts, setFilteredPosts] = useState<PostWithUser[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true);
        setError(null);
        const postsData = await api.getPostsWithUsers();
        console.log(postsData);
        console.log(filteredPosts, 'filteredPosts');
        setPosts(postsData);
        setFilteredPosts(postsData);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch posts');
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  useEffect(() => {
    
    const filtered = posts.filter(post =>
      post.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredPosts(filtered);
  }, [searchTerm, posts]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="container mx-auto px-4">
          <LoadingSpinner />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">

        <div className="container mx-auto px-4">
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg text-center">
            <h2 className="text-lg font-bold mb-2">Error Loading Posts</h2>
            <p>{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="mt-4 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-colors duration-200"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 ">
        < ResponsiveAppBar />
      <div className="container mx-auto px-4">
        <header className="text-center mb-12">
          <h1 className="text-4xl font-bold text-red-500 mb-4  mt-4">Suzy Blog Posts</h1>
          <p className="text-gray-600 text-lg">Discover amazing stories and insights</p>
        </header>

        <SearchBar
          value={searchTerm}
          onChange={setSearchTerm}
          placeholder="Search posts ....."
        />

        {filteredPosts.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No posts found matching your search.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPosts.map((post) => (
              <NewsPostCardProps key={post.id} post={post} />
            ))}
          </div>
        )}

       
      </div>
    </div>
  );
};

export default HomePage;