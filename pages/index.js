import { useState } from 'react';

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [videoUrl, setVideoUrl] = useState('');

  const generateVideo = async () => {
    setLoading(true);
    setVideoUrl('');
    try {
      const res = await fetch('/api/generate');
      const data = await res.json();
      setVideoUrl(data.url);
    } catch (e) {
      alert('Generate failed: ' + e.message);
    }
    setLoading(false);
  };

  return (
    <div style={{ padding: 20, textAlign: 'center', fontFamily: "'Noto Sans Myanmar', sans-serif" }}>
      <h1>MLBB Funny Video Generator</h1>
      <p>မြန်မာ ဟာသ အသံနဲ့ MLBB short clips auto-generate (starter)</p>
      <button onClick={generateVideo} disabled={loading} style={{ padding: '10px 18px', fontSize: 16 }}>
        {loading ? 'Generating...' : 'Generate Funny Video'}
      </button>

      {videoUrl && (
        <div style={{ marginTop: 20 }}>
          <video src={videoUrl} controls style={{ maxWidth: '100%' }} />
          <p>Right-click → Save video to download</p>
        </div>
      )}

      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+Myanmar&display=swap');
        body { margin: 0; padding: 0; background: #f6f8fa; }
      `}</style>
    </div>
  );
}
