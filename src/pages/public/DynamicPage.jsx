import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Render } from '@puckeditor/core';
import api from '../../services/api';
import { puckConfig } from '../../components/puck/puckConfig';
import { useSite } from '../../context/SiteContext';

export default function DynamicPage() {
  const { slug } = useParams();
  const { settings } = useSite();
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
        <h1 className="text-4xl font-bold text-[#22C55E]">404</h1>
        <p className="text-gray-400 mt-2 text-sm">Page not found or not published yet.</p>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen w-full text-[#202124] overflow-x-hidden"
      style={{ backgroundColor: settings?.theme?.custom_bg || '#ffffff' }}
    >
      <div className="w-full">
        {page.sections?.map((sec) => (
          <div key={sec.id} className="w-full">
            {sec.section_type === 'puck' ? (
              <Render config={puckConfig} data={sec.content} />
            ) : (
              <div
                className="flow-root w-full break-words text-sm sm:text-base leading-relaxed space-y-3 [&_*]:max-w-full [&_*]:box-border [&_*]:!h-auto [&_*]:!min-h-0 [&_*]:!static [&_div]:!w-full [&_p]:!w-full max-lg:[&_*]:!flex-col max-lg:[&_*]:!grid-cols-1 max-lg:[&_*]:!float-none max-lg:[&_*]:!w-full max-lg:[&_*]:!mx-0 max-lg:[&_img]:!w-auto max-lg:[&_img]:!max-w-full max-lg:[&_svg]:!w-5 max-lg:[&_svg]:!h-5 max-lg:[&_svg]:!shrink-0 max-lg:[&_*]:!text-left max-lg:[&_*:has(svg)]:!flex max-lg:[&_*:has(svg)]:!flex-row max-lg:[&_*:has(svg)]:!items-center max-lg:[&_*:has(svg)]:!gap-2 max-lg:[&_*:has(>svg)]:!w-auto max-lg:[&_a]:!w-auto [&_h1]:text-2xl [&_h1]:font-bold [&_h1]:!leading-tight [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:!leading-tight [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:!leading-snug [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:pl-6 [&_a]:text-[#22C55E] [&_a]:underline [&_img]:h-auto [&_iframe]:max-w-full [&_table]:block [&_table]:w-full [&_table]:overflow-x-auto [&_table]:border-collapse [&_th]:border [&_th]:border-[#E5E7EB] [&_th]:p-2 [&_td]:border [&_td]:border-[#E5E7EB] [&_td]:p-2"
                dangerouslySetInnerHTML={{ __html: sec.content?.body || '' }}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
