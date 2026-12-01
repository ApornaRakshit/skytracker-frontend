import { useEffect, useRef } from 'react';
import $ from 'jquery';
import 'summernote/dist/summernote-lite.min.css';
import './SummernoteEditor.css';
import api from '../services/api';

export default function SummernoteEditor({ value = '', onChange, placeholder = 'Write page content here...', height = 320 }) {
  const editorRef = useRef(null);
  const onChangeRef = useRef(onChange);
  const isInternalChange = useRef(false);

  useEffect(() => {
    onChangeRef.current = onChange;
  }, [onChange]);

  useEffect(() => {
    let mounted = true;
    const el = editorRef.current;
    if (!el) return;

    if (!$.now) {
      $.now = () => Date.now();
    }
    window.$ = window.jQuery = $;

    import('summernote/dist/summernote-lite.min.js').then(() => {
      if (!mounted || !el) return;

      const $el = $(el);
      if ($el.next('.note-editor').length) {
        $el.summernote('destroy');
      }

      $el.summernote({
        placeholder,
        height,
        dialogsInBody: true,
        toolbar: [
          ['style', ['style']],
          ['font', ['bold', 'italic', 'underline', 'strikethrough', 'clear']],
          ['fontname', ['fontname']],
          ['fontsize', ['fontsize']],
          ['color', ['color']],
          ['para', ['ul', 'ol', 'paragraph']],
          ['table', ['table']],
          ['insert', ['link', 'picture', 'video', 'hr']],
          ['view', ['fullscreen', 'codeview', 'help']],
        ],
        callbacks: {
          onChange: (contents) => {
            isInternalChange.current = true;
            onChangeRef.current?.(contents);
          },
          onImageUpload: async (files) => {
            for (const file of files) {
              const fd = new FormData();
              fd.append('image', file);
              fd.append('section', 'pages');
              try {
                const res = await api.post('/admin/homepage/upload', fd, {
                  headers: { 'Content-Type': 'multipart/form-data' },
                });
                const rawUrl = res.data?.url || res.data?.file?.file_path;
                if (rawUrl) {
                  let fullUrl = rawUrl;
                  if (rawUrl.startsWith('/') && import.meta.env.VITE_API_URL) {
                    try {
                      fullUrl = new URL(import.meta.env.VITE_API_URL).origin + rawUrl;
                    } catch {
                      fullUrl = rawUrl;
                    }
                  }
                  $el.summernote('focus');
                  $el.summernote('insertImage', fullUrl);
                } else {
                  alert('Upload succeeded but no image URL was returned.');
                }
              } catch (err) {
                console.error('Image upload failed:', err);
                alert(err.response?.data?.message || 'Image upload failed. Please make sure you are logged in.');
              }
            }
          },
        },
      });

      $el.summernote('code', value || '');
    });

    return () => {
      mounted = false;
      const $el = $(el);
      if ($el.next('.note-editor').length) {
        $el.summernote('destroy');
      }
    };
    // Initialize once on mount; external value updates are synced below
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (isInternalChange.current) {
      isInternalChange.current = false;
      return;
    }
    const el = editorRef.current;
    if (!el) return;
    const $el = $(el);
    if ($el.next('.note-editor').length) {
      const current = $el.summernote('code');
      if (current !== (value || '')) {
        $el.summernote('code', value || '');
      }
    }
  }, [value]);

  return (
    <div className="summernote-wrapper rounded-lg overflow-hidden border border-[#E5E7EB] bg-white text-[#202124] [&_.note-editable_*]:!max-w-full [&_.note-editable_div]:!w-full [&_.note-editable_p]:!w-full">
      <textarea ref={editorRef} defaultValue={value} className="hidden" />
    </div>
  );
}
