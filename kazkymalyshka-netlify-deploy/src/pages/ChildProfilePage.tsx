import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../stores';
import { useT } from '../hooks/useT';
import { TRAIT_KEYS } from '../i18n';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { PageTransition } from '../components/PageTransition';
import { Upload, ArrowLeft } from 'lucide-react';

export function ChildProfilePage() {
  const T = useT();
  const navigate = useNavigate();
  const addChild = useAppStore((s) => s.addChild);
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [traits, setTraits] = useState<string[]>([]);
  const [photo, setPhoto] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const fileRef = useRef<HTMLInputElement>(null);

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setPhoto(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const toggleTrait = (trait: string) => {
    setTraits((prev) =>
      prev.includes(trait) ? prev.filter((t) => t !== trait) : [...prev, trait]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append('name', name);
      formData.append('age', age);
      formData.append('traits', JSON.stringify(traits));
      if (photo) formData.append('photo', photo);

      await addChild(formData);
      navigate('/dashboard');
    } catch (err) {
      setError(err instanceof Error ? err.message : T('error'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageTransition className="min-h-screen pt-24 pb-12 px-4 bg-gradient-to-b from-brand-50/50 to-white">
      <div className="max-w-lg mx-auto">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-500 hover:text-gray-700 mb-6 transition-colors">
          <ArrowLeft className="w-4 h-4" />{T('back')}
        </button>

        <h1 className="font-display text-2xl font-bold text-gray-900 mb-6">{T('addChild')}</h1>

        <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 space-y-5">
          {error && <div className="p-3 bg-red-50 text-red-600 rounded-xl text-sm">{error}</div>}

          {/* Photo upload */}
          <div className="flex flex-col items-center">
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="w-28 h-28 rounded-2xl border-2 border-dashed border-gray-200 hover:border-brand-300 flex items-center justify-center overflow-hidden transition-colors bg-gray-50"
            >
              {preview ? (
                <img src={preview} alt="Preview" className="w-full h-full object-cover" />
              ) : (
                <div className="text-center">
                  <Upload className="w-8 h-8 text-gray-300 mx-auto" />
                  <span className="text-xs text-gray-400 mt-1 block">{T('uploadPhoto')}</span>
                </div>
              )}
            </button>
            <input ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp" className="hidden" onChange={handlePhotoChange} />
            <p className="text-xs text-gray-400 mt-2">{T('uploadHint')}</p>
          </div>

          <Input label={T('childName')} value={name} onChange={(e) => setName(e.target.value)} required />
          <Input label={T('childAge')} type="number" min={1} max={18} value={age} onChange={(e) => setAge(e.target.value)} required />

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">{T('traits')}</label>
            <div className="flex flex-wrap gap-2">
              {TRAIT_KEYS.map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => toggleTrait(key)}
                  className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
                    traits.includes(key)
                      ? 'bg-brand-500 text-white shadow-sm'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {T(key)}
                </button>
              ))}
            </div>
          </div>

          <Button type="submit" className="w-full" loading={loading}>{T('save')}</Button>
        </form>
      </div>
    </PageTransition>
  );
}
