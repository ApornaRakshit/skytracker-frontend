import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../../services/api';

export default function DynamicPage() {
  const { slug } = useParams();
  const [page, setPage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    setLoading(true);
    setNotFound(false);
    api
      .get(`/public/pages/${slug}`)
      .then((res) => setPage(res.data.page))
      .catch(() => setNotFound(true))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-[60vh] bg-black text-gray-400 flex items-center justify-center text-sm">
        Loading...
      </div>
    );
  }

  if (notFound || !page) {
    return (
      <div className="min-h-[60vh] bg-black text-white flex flex-col items-center justify-center px-4 text-center">
        <h1 className="text-4xl font-bold text-[#ED1725]">404</h1>
        <p className="text-gray-400 mt-2 text-sm">Page not found or not published yet.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#3a3a3c] text-white py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold">{page.title}</h1>
          {page.excerpt && <p className="text-gray-400 mt-2 text-base">{page.excerpt}</p>}
        </div>

        <div className="space-y-6">
          {page.sections?.map((sec) => (
            <div key={sec.id} className="bg-[#171717] border border-white/10 rounded-xl p-6 sm:p-8">
              {sec.section_title && sec.section_title !== page.title && (
                <h2 className="text-xl font-semibold mb-3">{sec.section_title}</h2>
              )}
              <div className="text-gray-300 text-sm sm:text-base leading-relaxed whitespace-pre-wrap">
                {sec.content?.body || ''}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
