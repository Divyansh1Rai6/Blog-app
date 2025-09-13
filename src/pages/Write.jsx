import React, { useEffect } from 'react'
import { useEditor, EditorContent, Editor, isActive } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import Link from '@tiptap/extension-link'
import Underline from '@tiptap/extension-underline'
import Image from '@tiptap/extension-image'
import ResizeImage from 'tiptap-extension-resize-image'
import Color from '@tiptap/extension-color'
import { saveBlog } from '../utils/LocalStorage'
import { useState } from 'react'
import { TextStyle } from '@tiptap/extension-text-style'

export default function Write() {
  const [update, setupdate] = useState(0)
  const editor = useEditor({
    extensions: [StarterKit, Image.configure({
      inline: false,
      allowBase64: true,
      HTMLAttributes: {
        class: 'mx-auto my-2 rounded-md max-w-full',
      },
    }), ResizeImage,
      TextStyle, Color.configure({ types: ['textStyle'] }),
    ],
  });
  useEffect(() => {
    if (!editor) return
    editor.on('transaction', () => setupdate(x => x + 1))
  }, [editor])
  if (!editor)
    return null
  const addImage = () => {
    const url = prompt("Enter Image Url")
    if (url)
      editor.chain().focus().setImage({
        src: url.trim(),
        alt: "Inserted image",
        width: 300
      }).run()
  }
  return (
    <div className='p-auto w-full flex mt-40 mx-auto justify-center'>
      <div className=' w-full mx-2 my-2'>
        <h2 className='text-center text-cyan-100 font-bold text-2xl mb-4'>Write your own blog</h2>
        <div className='flex flex-wrap gap-2 px-2 py-2 mb-4 border-2 rounded-xl border-cyan-100'>
          <button onClick={() => editor.chain().focus().toggleBold().run()} className={editor.isActive('bold') ? 'bg-cyan-600 ml-2 text-white rounded px-4 py-2 whitespace-nowrap' : 'bg-gray-200 px-4 py-2 whitespace-nowrap ml-2 rounded'}><strong>B</strong></button>
          <button onClick={() => editor.chain().focus().toggleItalic().run()} className={editor.isActive('italic') ? 'bg-cyan-600 text-white rounded px-4 py-2 whitespace-nowrap ' : 'bg-gray-200 rounded px-4 py-2 whitespace-nowrap'}><em>I</em></button>
          <button onClick={() => editor.chain().focus().toggleUnderline().run()} className={editor.isActive('underline') ? 'bg-cyan-600 text-white rounded px-4 py-2 whitespace-nowrap ' : 'bg-gray-200 rounded px-4 py-2 whitespace-nowrap'}><u>U</u></button>
          <button onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()} className={editor.isActive('heading', { level: 1 }) ? 'bg-cyan-600 text-white rounded px-4 py-2 whitespace-nowrap' : 'bg-gray-200 rounded px-4 py-2 whitespace-nowrap'}>Title</button>
          <button
            onClick={() => {
              if (editor.isActive('bulletList'))
                editor.chain().focus().toggleBulletList().toggleOrderedList().run()
              else if (editor.isActive('orderedList'))
                editor.chain().focus().toggleOrderedList().toggleBulletList().run()
              else
                editor.chain().focus().toggleBulletList().run()
            }}
            className={editor.isActive('bulletList') || editor.isActive('orderedList') ? ' px-4 py-2 whitespace-nowrap rounded bg-cyan-600 text-white' : ' px-4 py-2 whitespace-nowrap rounded bg-gray-200'}
          >List</button>
          <button onClick={addImage} className={editor.isActive('image') ? ' rounded bg-cyan-600 text-white px-4 py-2 whitespace-nowrap' : 'px-4 py-2 whitespace-nowrap rounded bg-gray-200'}>Add Image</button>

          <label className={editor.isActive('textStyle', { color: editor.getAttributes('textStyle').color }) ? ' px-4 py-2 whitespace-nowrap rounded bg-cyan-600 text-white' : 'px-4 py-2 whitespace-nowrap rounded bg-gray-200'}> <input type='color' className='hidden justify-center' onInput={e => editor.chain().focus().setColor(e.target.value).run()}></input>Set Colour</label>

        </div>
        <div className='border-2 rounded-2xl bg-gradient-to-br from-white to bg-green-100 shadow-lg p-4 min-h-[120px] w-full text-black mx-auto'>
          <EditorContent editor={editor} className='focus:outline-none border-0 w-full  prose prose-invert [&_ol]:list-decimal [&_ol]:pl-6 [&_h1]:text-4xl [&_h1]:font-bold [&_h1]:text-cyan-300 [&_h1]:text-center'></EditorContent>
        </div>
        <button onClick={() => {
          const BlogContent = editor.getHTML()
          saveBlog({ content : BlogContent,  createdAt: Date.now() })
        }} className='border-none rounded-xl w-full bg-cyan-300 text-cyan-900 h-14 font-bold text-3xl mt-7'>Post</button>
      </div>
    </div>
  )
}
