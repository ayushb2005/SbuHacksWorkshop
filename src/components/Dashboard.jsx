import { useState, useEffect } from 'react'
import { supabase, STORAGE_BUCKET } from '../lib/supabase'

export default function Dashboard() {
  const [file, setFile] = useState(null)
  const [uploading, setUploading] = useState(false)
  const [images, setImages] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchImages()
  }, [])

  const fetchImages = async () => {

  }

  const handleUpload = async (e) => {

  }

  const handleDelete = async (name) => {

  }

  const handleLogout = async () => {
    await supabase.auth.signOut()
  }

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
        <h1>Image Gallery</h1>
        <button onClick={handleLogout}>Logout</button>
      </div>

      <div style={{ marginBottom: '30px', padding: '20px', border: '1px solid #ccc', borderRadius: '5px' }}>
        <h2>Upload Image</h2>
        <form onSubmit={handleUpload}>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setFile(e.target.files[0])}
            style={{ margin: '10px 0' }}
          />
          <button disabled={uploading || !file} style={{ padding: '10px 20px', margin: '10px 0' }}>
            {uploading ? 'Uploading...' : 'Upload'}
          </button>
        </form>
      </div>

      <div>
        <h2>Gallery</h2>
        {loading ? (
          <p>Loading...</p>
        ) : images.length === 0 ? (
          <p>No images yet. Upload one above!</p>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '20px' }}>
            {images.map((image) => (
              <div key={image.name} style={{ border: '1px solid #ccc', padding: '10px', borderRadius: '5px' }}>
                <img src={image.url} alt={image.name} style={{ width: '100%', height: '150px', objectFit: 'cover' }} />
                <button onClick={() => handleDelete(image.name)} style={{ marginTop: '10px', padding: '5px 10px' }}>
                  Delete
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
