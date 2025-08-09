export default async function handler(req, res) {
  // Simple stub: returns a sample video in /public.
  // Replace this function with real ffmpeg composition logic on a server with ffmpeg,
  // or call an external video API (Cloudinary, Runway, etc.)
  const sampleUrl = '/sample_output.mp4';
  res.status(200).json({ url: sampleUrl });
}
