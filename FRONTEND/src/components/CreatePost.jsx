import React from 'react'
import { ImagePlus, Send } from 'lucide-react';
import axios from 'axios'
import {useNavigate} from "react-router-dom"

const CreatePost = () => {

  const navigate = useNavigate()
  const handleSubmit = async(e)=>{
    e.preventDefault()

    const formData = new FormData(e.target)

    axios.post("http://localhost:3000/api/create-post", formData)

    navigate("/feed")
  }
  return (
     <section className="w-full max-w-md bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-100">
      
      {/* Header */}
      <div className="bg-white p-6 border-b border-slate-100">
        <h1 className="text-2xl font-bold text-slate-900">Create Post</h1>
        <p className="text-slate-500 text-sm mt-1">Share your moments with the world.</p>
      </div>

      {/* Form Layout - Static Design */}
      <form className="p-6 space-y-6" onSubmit={handleSubmit}>
        
        {/* Image Upload Area */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Photo
          </label>
          
          <div className="relative group">
            <label className="flex flex-col items-center justify-center w-full aspect-video border-2 border-dashed border-slate-300 rounded-xl cursor-pointer bg-slate-50 hover:bg-slate-100 hover:border-indigo-400 transition-all duration-200">
              <div className="flex flex-col items-center justify-center pt-5 pb-6">
                <div className="p-3 bg-indigo-50 rounded-full mb-3 text-indigo-500 group-hover:scale-110 transition-transform duration-200">
                  <ImagePlus size={24} />
                </div>
                <p className="mb-1 text-sm text-slate-700 font-medium">Click to upload image</p>
                <p className="text-xs text-slate-500">SVG, PNG, JPG or GIF</p>
              </div>
              <input type="file" name="image" className="hidden" />
            </label>
          </div>
        </div>

        {/* Caption Input */}
        <div className="space-y-2">
          <label htmlFor="caption" className="block text-sm font-medium text-slate-700">
            Caption
          </label>
          <input
            id="caption"
            type="text"
            name="caption"
            placeholder="Write a caption..."
            className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all duration-200 outline-none text-slate-800 placeholder:text-slate-400"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-lg text-white font-medium bg-indigo-600 hover:bg-indigo-700 hover:shadow-lg hover:shadow-indigo-500/30 active:scale-[0.98] transition-all duration-200"
        >
          <span>Post</span>
          <Send size={18} />
        </button>

      </form>
    </section>

  )
}

export default CreatePost