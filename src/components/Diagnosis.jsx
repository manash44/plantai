import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useDropzone } from 'react-dropzone';
import { UploadCloud, Camera, CheckCircle, AlertTriangle, Loader, ChevronRight } from 'lucide-react';
import Webcam from 'react-webcam';

const Diagnosis = () => {
  const [activeTab, setActiveTab] = useState('upload'); // 'upload' or 'camera'
  const [file, setFile] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState(null);

  const onDrop = useCallback(acceptedFiles => {
    const selectedFile = acceptedFiles[0];
    if (selectedFile) {
      setFile(URL.createObjectURL(selectedFile));
      simulateAnalysis();
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({ 
    onDrop,
    accept: { 'image/*': ['.jpeg', '.jpg', '.png'] },
    multiple: false 
  });

  const simulateAnalysis = () => {
    setIsAnalyzing(true);
    setResult(null);
    setTimeout(() => {
      setIsAnalyzing(false);
      setResult({
        disease: 'Early Blight',
        confidence: 94.2,
        status: 'warning',
        description: 'Fungal disease caused by Alternaria solani. Commonly affects tomatoes and potatoes.',
        recommendations: [
          'Apply copper-based fungicides immediately',
          'Remove and burn infected leaves',
          'Improve air circulation between plants'
        ]
      });
    }, 3000); // Simulate 3s AI processing
  };

  const handleCapture = (imageSrc) => {
    setFile(imageSrc);
    simulateAnalysis();
  };

  return (
    <div className="dashboard-grid">
      <div className="grid-col-12" style={{ marginBottom: '1rem' }}>
        <h2 style={{ fontSize: '1.8rem', marginBottom: '0.5rem' }}>Plant Diagnosis System</h2>
        <p style={{ color: 'var(--text-muted)' }}>Upload an image or use your camera to detect diseases instantly.</p>
      </div>

      <div className="grid-col-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-panel" 
          style={{ padding: '2rem', minHeight: '400px', display: 'flex', flexDirection: 'column' }}
        >
          <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
            <button 
              className={`btn ${activeTab === 'upload' ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => { setActiveTab('upload'); setFile(null); setResult(null); }}
              style={{ flex: 1 }}
            >
              <UploadCloud size={18} /> Upload Image
            </button>
            <button 
              className={`btn ${activeTab === 'camera' ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => { setActiveTab('camera'); setFile(null); setResult(null); }}
              style={{ flex: 1 }}
            >
              <Camera size={18} /> Live Camera
            </button>
          </div>

          <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
            <AnimatePresence mode="wait">
              {file ? (
                <motion.div 
                  key="preview"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}
                >
                  <img src={file} alt="Plant specific" style={{ maxWidth: '100%', maxHeight: '400px', borderRadius: '12px', objectFit: 'contain' }} />
                  <button className="btn btn-outline" style={{ marginTop: '1.5rem' }} onClick={() => { setFile(null); setResult(null); }}>
                    Analyze Another Plant
                  </button>
                </motion.div>
              ) : activeTab === 'upload' ? (
                <motion.div 
                  key="upload"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  {...getRootProps()} 
                  style={{ 
                    width: '100%', 
                    height: '300px', 
                    border: `2px dashed ${isDragActive ? 'var(--primary-color)' : 'var(--glass-border)'}`,
                    borderRadius: '16px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    background: isDragActive ? 'rgba(0, 210, 255, 0.05)' : 'transparent',
                    transition: 'all 0.3s ease'
                  }}
                >
                  <input {...getInputProps()} />
                  <UploadCloud size={48} style={{ color: isDragActive ? 'var(--primary-color)' : 'var(--text-muted)', marginBottom: '1rem' }} />
                  <h3 style={{ marginBottom: '0.5rem' }}>{isDragActive ? "Drop image here" : "Drag & drop plant image"}</h3>
                  <p style={{ color: 'var(--text-muted)' }}>or click to browse from your device</p>
                </motion.div>
              ) : (
                <motion.div 
                   key="camera"
                   initial={{ opacity: 0 }}
                   animate={{ opacity: 1 }}
                   exit={{ opacity: 0 }}
                   style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}
                >
                  <Webcam
                    audio={false}
                    screenshotFormat="image/jpeg"
                    videoConstraints={{ facingMode: "environment" }}
                    style={{ width: '100%', borderRadius: '12px', maxHeight: '400px', objectFit: 'cover' }}
                  >
                    {({ getScreenshot }) => (
                      <button
                        className="btn btn-primary"
                        onClick={() => handleCapture(getScreenshot())}
                        style={{ position: 'absolute', bottom: '2rem', left: '50%', transform: 'translateX(-50%)', boxShadow: '0 8px 32px rgba(0,0,0,0.5)' }}
                      >
                        <Camera size={20} /> Capture Photo
                      </button>
                    )}
                  </Webcam>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>

      <div className="grid-col-4">
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-panel" 
          style={{ padding: '2rem', minHeight: '400px', display: 'flex', flexDirection: 'column' }}
        >
          <h3 style={{ marginBottom: '1.5rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '1rem' }}>
            Analysis Results
          </h3>

          {!file && !isAnalyzing && !result && (
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', color: 'var(--text-muted)' }}>
              <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem' }}>
                <CheckCircle size={32} opacity={0.5} />
              </div>
              <p>Upload a plant image to get instant AI-powered diagnosis.</p>
            </div>
          )}

          {isAnalyzing && (
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
               <motion.div
                 animate={{ rotate: 360 }}
                 transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                 style={{ marginBottom: '1.5rem' }}
               >
                 <Loader size={48} color="var(--primary-color)" />
               </motion.div>
               <h4>AI is analyzing...</h4>
               <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem', fontSize: '0.9rem' }}>Identifying patterns with Vision Transformer</p>
               <div style={{ width: '100%', height: '4px', background: 'rgba(255,255,255,0.1)', borderRadius: '2px', marginTop: '1.5rem', overflow: 'hidden' }}>
                 <motion.div 
                   initial={{ width: 0 }} 
                   animate={{ width: '100%' }} 
                   transition={{ duration: 3 }}
                   style={{ height: '100%', background: 'var(--primary-gradient)' }}
                 />
               </div>
            </div>
          )}

          {result && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ width: '56px', height: '56px', borderRadius: '12px', background: 'rgba(255, 165, 2, 0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <AlertTriangle size={28} color="var(--warning-color)" />
                </div>
                <div>
                  <h2 style={{ color: 'var(--warning-color)', margin: 0 }}>{result.disease}</h2>
                  <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Confidence: <span style={{ color: 'var(--success-color)', fontWeight: 'bold' }}>{result.confidence}%</span></div>
                </div>
              </div>

              <div>
                <h4 style={{ color: 'var(--text-muted)', marginBottom: '0.5rem', textTransform: 'uppercase', fontSize: '0.8rem', letterSpacing: '1px' }}>Description</h4>
                <p style={{ fontSize: '0.95rem' }}>{result.description}</p>
              </div>

              <div>
                <h4 style={{ color: 'var(--text-muted)', marginBottom: '0.8rem', textTransform: 'uppercase', fontSize: '0.8rem', letterSpacing: '1px' }}>Recommended Actions</h4>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                  {result.recommendations.map((rec, idx) => (
                    <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '0.95rem' }}>
                      <ChevronRight size={18} color="var(--primary-color)" style={{ marginTop: '2px', flexShrink: 0 }} />
                      <span>{rec}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div style={{ marginTop: 'auto', paddingTop: '1rem' }}>
                <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                  Generate Full Report
                </button>
              </div>
            </motion.div>
          )}

        </motion.div>
      </div>
    </div>
  );
};

export default Diagnosis;
