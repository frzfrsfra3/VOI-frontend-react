'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useDispatch } from 'react-redux';
import { addcontact } from '@/redux/Slices/contactSlice';
import type { AppDispatch } from '@/redux/store';

import toast, { Toaster } from 'react-hot-toast'
interface DayOption {
  label: string;
  value: number;
}

interface ContactFormData {
 
  content: string;
  name: string;
  email: string;
  message: string;
  subject: string;

}


export default function AddPostPage() {
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();

  const [token, setToken] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  
  const [name, setName] = useState('');
  
  const [email, setEmail] = useState('');
  
  const [message, setMessage] = useState('');
  
  const [subject, setSubject] = useState('');

  const [visibilityDays, setVisibilityDays] = useState<number[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    if (!storedToken) {
      router.push('/login');
    } else {
      setToken(storedToken);
    }
  }, [router]);

  const handleDayToggle = (value: number) => {
    setVisibilityDays(prev =>
      prev.includes(value)
        ? prev.filter(d => d !== value)
        : [...prev, value]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (!token) {
      setError('User not authenticated');
      setLoading(false);
      return;
    }

    // const formData: ContactFormData = {
    //  name,      email,message,subject
    // };

    try {
      const resultAction = await dispatch(addcontact({
        
        name,      email,message,subject
      }));

    //   if (createArticle.fulfilled.match(resultAction)) {
    //     router.push('/my-posts');
    //   } else {
    //     setError(resultAction.payload as string);
    //   }
    } catch (err) {
      setError('Unexpected error occurred');
    } finally {
        setContent('');
        setEmail('');
        setName('');
        setMessage('');
        setSubject('');
        toast.success('Your message has been sent! Thanks for contacting Us!', {
            style: { direction: 'rtl' },
          })
      setLoading(false);
    }
  };

  return (
    
      <div className="max-w-2xl mx-auto p-6">
      <Toaster position="top-left" />
        <h1 className="text-2xl font-bold mb-4">Send Us A Message ! </h1>

        {error && <div className="text-red-500 mb-4">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium">Name</label>
            <input
              type="text"
              className="w-full border p-2 rounded"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium">Email</label>
            <input
              type="email"
              className="w-full border p-2 rounded"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium">Subject</label>
            <input
              type="text"
              className="w-full border p-2 rounded"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium">message</label>
            <textarea
              className="w-full border p-2 rounded"
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
            />
          </div>

          <div>
            {/* <label className="block text-sm font-medium mb-2">Visibility Days</label> */}
            {/* <div className="grid grid-cols-2 gap-2">
              {daysOfWeek.map(({ label, value }) => (
                <label key={value} className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    checked={visibilityDays.includes(value)}
                    onChange={() => handleDayToggle(value)}
                  />
                  <span>{label}</span>
                </label>
              ))}
            </div> */}
          </div>

          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
            disabled={loading}
          >
            {loading ? 'Submitting...' : 'Submit'}
          </button>
        </form>
      </div>

  );
}
