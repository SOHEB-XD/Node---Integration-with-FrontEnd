import axios from 'axios';
import { MoreHorizontal, User } from 'lucide-react';
import { useEffect } from 'react';
import { useState } from 'react';

const Feed = () => {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:3000/api/post').then((res)=>{
      
      setPosts(res.data)
      
    })
  })
  

  return (
    <section className="w-full max-w-md space-y-6">

      {/* Feed Header */}
      <div className="flex items-center justify-between px-2">
        <h1 className="text-xl font-bold text-slate-800">Feed</h1>
        <span className="text-xs font-medium text-slate-500 bg-slate-200 px-2 py-1 rounded-full">{posts.length} New</span>
      </div>

      {posts.length > 0 ? (
        posts.map((post) => (
          <article key={post._id} className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition-shadow duration-200">
            
            {/* Post Header */}
            <div className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600">
                  <User size={20} />
                </div>
                
              </div>
              <button className="text-slate-400 hover:text-slate-600">
                <MoreHorizontal size={20} />
              </button>
            </div>

            {/* Post Image */}
            <div className="w-full aspect-[4/3] bg-slate-100 relative">
              <img 
                src={post.image} 
                alt="Post content" 
                className="w-full h-full object-cover"
              />
            </div>



            {/* Caption */}
            <div className="px-4 pb-4">
              <p className="text-slate-700 text-sm leading-relaxed">
                {post.caption}
              </p>
            </div>
          </article>
        ))
      ) : (
        <div className="text-center py-10 bg-white rounded-2xl border border-dashed border-slate-300">
          <p className="text-slate-500">No posts available</p>
        </div>
      )}
    </section>
  );
};

export default Feed