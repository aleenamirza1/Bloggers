import React, { useEffect, useRef, useState } from 'react'
import { assets, blogCategories } from '../../assets/assets'
import Quill from 'quill'
import { useAppContext } from '../../context/AppContext'
import toast from 'react-hot-toast'
import { parse } from 'marked'



const AddBlog = () => {

  const { axios } = useAppContext()
  const [isAdding, setIsAdding] = useState(false)
  const [loading, setLoading] = useState(false)


  const editorRef = useRef(null);
  const quillRef = useRef(null);

  const [image, setImage] = useState(null);
  const [title, setTitle] = useState('');
  const [subTitle, setSubTitle] = useState('');
  const [category, setCategory] = useState('Startup');
  const [isPublished, setIsPublished] = useState(false);


  const generateContent = async () => {
    if (!title || title.trim().length < 3) {
      return toast.error('Please enter a proper title (minimum 3 characters)');
    }

    try {
      setLoading(true);

      // Clear previous content
      quillRef.current.root.innerHTML = '<p>Generating content... ⏳</p>';

      const { data } = await axios.post('/api/blog/generate', {
        prompt: title
      });

      if (data.success) {
        // Parse markdown to HTML
        quillRef.current.root.innerHTML = parse(data.content);
        toast.success('Content generated successfully! ✨');
      } else {
        toast.error(data.message || 'Failed to generate content');

        // Show fallback content
        if (data.message.includes('quota') || data.message.includes('API')) {
          quillRef.current.root.innerHTML = `
          <h3>⚠️ API Limit Reached</h3>
          <p>Please:</p>
          <ol>
            <li>Check your OpenAI billing at <a href="https://platform.openai.com/usage" target="_blank">platform.openai.com</a></li>
            <li>Or manually write your content below</li>
            <li>Or try again later</li>
          </ol>
        `;
        }
      }

    } catch (error) {
      console.error("Generation Error:", error);
      toast.error(error.response?.data?.message || error.message);

      // Fallback mock content
      quillRef.current.root.innerHTML = `
      <h2>${title}</h2>
      <p><strong>Introduction:</strong> This is a sample introduction for your blog post about "${title}".</p>
      
      <h3>Key Points to Cover:</h3>
      <ul>
        <li>Explain the main concept clearly</li>
        <li>Provide real-world examples</li>
        <li>Discuss benefits and challenges</li>
        <li>Include statistical data if available</li>
        <li>Add a compelling conclusion</li>
      </ul>
      
      <h3>Tips for Writing:</h3>
      <p>• Use simple, clear language<br>
      • Break content into sections with subheadings<br>
      • Add bullet points for readability<br>
      • Include relevant images or diagrams<br>
      • End with a call-to-action</p>
      
      <p><em>Note: AI generation is currently unavailable. Please write your content manually.</em></p>
    `;

    } finally {
      setLoading(false);
    }
  }
  const onSubmitHandler = async (e) => {
    try {
      e.preventDefault();
      setIsAdding(true)

      const blog = {
        title, subTitle, description: quillRef.current.root.innerHTML, category, isPublished
      }
      const formData = new FormData();
      formData.append('blog', JSON.stringify(blog))
      formData.append('image', image)

      const { data } = await axios.post('/api/blog/add', formData);

      if (data.success) {
        toast.success(data.message);
        setImage(false)
        setTitle('')
        setSubTitle('')
        quillRef.current.root.innerHTML = ''
        setCategory('Startup')
      }

    } catch (error) {
      toast.error(error.message)
    } finally {
      setIsAdding(false)
    }
  }

  useEffect(() => {
    if (!quillRef.current && editorRef.current) {
      quillRef.current = new Quill(editorRef.current, { theme: 'snow' })
    }
  })

  return (
    <form onSubmit={onSubmitHandler} className='flex-1 bg-blue-50/50 text-gray-600 h-full overflow-scroll'>
      <div className='bg-white w-full max-w-3xl p-4 md:p-10 sm:m-10 shadow rounded'>
        <p>
          Upload Thumbnail
        </p>
        <label htmlFor="image">
          <img src={!image ? assets.upload_area : URL.createObjectURL(image)} alt="" className='mt-2 h-16 rounded cursor-pointer' />
          <input type="file" onChange={(e) => setImage(e.target.files[0])} id='image' hidden required />
        </label>
        <p className='mt-4'>Blog title</p>
        <input type="text" placeholder='Type here' required className='w-full max-w-lg mt-2 p-2 border border-gray-300 outline-none rounded' onChange={e => setTitle(e.target.value)} value={title} />
        <p className='mt-4'>Sub title</p>
        <input type="text" placeholder='Type here' required className='w-full max-w-lg mt-2 p-2 border border-gray-300 outline-none rounded' onChange={e => setSubTitle(e.target.value)} value={subTitle} />
        <p className='mt-4'>Blog description</p>
        <div className='max-w-lg h-74 pb-16 sm:pb-10 pt-2 relative'>
          <div ref={editorRef}></div>

          {
            loading && (
              <div className='absolute right-0 top-0 bottom-0 left-0 flex items-center justify-center bg-black/10 mt-2'>
                <div className='w-8 h-8 rounded-full border-2 border-t-white animate-spin'>
                </div>
              </div>
            )
          }
          <button disabled={loading} type='button' onClick={generateContent} className='absolute bottom-1 right-2 ml-2 text-xs text-white bg-black/70 px-4 py-1.5 rounded hover:underline cursor-pointer'>Generate with AI</button>
        </div>

        <p className='mt-4'>Blog category</p>
        <select name="category" onChange={e => setCategory(e.target.value)} className='mt-2 px-3 py-2 border text-gray-500 border-gray-300 outline-none rounded' >
          <option value="">Select category</option>
          {blogCategories.map((item, index) => {
            return <option key={index} value={item}>{item}</option>
          })}
        </select>

        <div className='flex gap-2 mt-4'>
          <p>Publish Now</p>
          <input type="checkbox" checked={isPublished} className='scale-125 cursor-pointer' onChange={e => setIsPublished(e.target.checked)} />
        </div>
        <button disabled={isAdding} type='submit' className='mt-8 w-40 h-10 bg-primary text-white rounded cursor-pointer text-sm'>
          {isAdding ? 'Adding...' : 'Add Blog'}
        </button>

      </div>


    </form>
  )
}

export default AddBlog