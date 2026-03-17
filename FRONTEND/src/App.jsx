import React from 'react'
import {BrowserRouter, Routes, Route} from 'react-router-dom'
import CreatePost from './components/CreatePost'
import Feed from './components/Feed'
const App = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4 font-sans text-slate-800">
      <BrowserRouter>
      <Routes>

          <Route path='/create-post' element = {<CreatePost />}/>

          <Route path='/feed' element = {<Feed />} />

      </Routes>
     </BrowserRouter>
    </div>

    
  )
}

export default App