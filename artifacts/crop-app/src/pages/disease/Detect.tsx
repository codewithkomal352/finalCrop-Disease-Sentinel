import React, { useState, useRef } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { DiseasePredictInputCrop, DiseasePrediction } from '@workspace/api-client-react';
import axios from 'axios';

export default function DetectDisease() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [selectedCrop, setSelectedCrop] = useState<string>('Tomato');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [result, setResult] = useState<DiseasePrediction | null>(null);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      if (file.type.startsWith('image/')) {
        setSelectedFile(file);
        setPreviewUrl(URL.createObjectURL(file));
        setResult(null);
        setErrorMsg('');
      } else {
        setErrorMsg('Please select a valid image file (JPG, PNG).');
      }
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.currentTarget.classList.add('dragover');
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.currentTarget.classList.remove('dragover');
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.currentTarget.classList.remove('dragover');
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const file = e.dataTransfer.files[0];
      if (file.type.startsWith('image/')) {
        setSelectedFile(file);
        setPreviewUrl(URL.createObjectURL(file));
        setResult(null);
        setErrorMsg('');
      } else {
        setErrorMsg('Please drop a valid image file (JPG, PNG).');
      }
    }
  };

  const clearSelection = () => {
    setSelectedFile(null);
    setPreviewUrl(null);
    setResult(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleAnalyze = async () => {
    if (!selectedFile) {
      setErrorMsg('Please select an image first.');
      return;
    }

    setIsAnalyzing(true);
    setErrorMsg('');

    try {
      const formData = new FormData();
      formData.append('image', selectedFile);
      formData.append('crop', selectedCrop);
      
      const token = localStorage.getItem('cropai_token');
      
      const res = await axios.post('/api/disease/predict', formData, {
        headers: { 
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'multipart/form-data'
        }
      });
      
      setResult(res.data);
    } catch (err: any) {
      setErrorMsg(err.response?.data?.error || err.message || 'Analysis failed. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const crops: DiseasePredictInputCrop[] = ['Tomato', 'Potato', 'Corn', 'Apple', 'Grape', 'Pepper'];

  return (
    <DashboardLayout>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold mb-1">Detect Crop Disease</h2>
          <p className="text-muted mb-0">Upload a leaf photo for instant AI analysis.</p>
        </div>
      </div>

      <div className="row g-4">
        <div className="col-lg-5">
          <div className="card border-0 shadow-soft p-4 rounded-4 mb-4">
            <h5 className="fw-bold mb-4">1. Select Crop Type</h5>
            <div className="mb-4">
              <label className="form-label text-muted small fw-medium">Crop</label>
              <select 
                className="form-select form-select-lg bg-light cursor-pointer" 
                value={selectedCrop} 
                onChange={e => setSelectedCrop(e.target.value)}
                disabled={isAnalyzing}
              >
                {crops.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>

            <h5 className="fw-bold mb-4">2. Upload Leaf Image</h5>
            {errorMsg && (
              <div className="alert alert-danger py-2 small"><i className="bi bi-exclamation-circle me-2"></i>{errorMsg}</div>
            )}
            
            {!previewUrl ? (
              <div 
                className="upload-area p-5 text-center bg-light"
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
              >
                <div className="mb-3">
                  <i className="bi bi-cloud-arrow-up text-primary" style={{ fontSize: '3rem' }}></i>
                </div>
                <h6 className="fw-bold text-dark">Click or drag image here</h6>
                <p className="text-muted small mb-0">Supported formats: JPG, PNG. Max 5MB.</p>
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  className="d-none" 
                  accept="image/*" 
                  onChange={handleFileChange}
                />
              </div>
            ) : (
              <div className="position-relative rounded-4 overflow-hidden shadow-sm border mb-4">
                <img src={previewUrl} alt="Crop preview" className="w-100 object-fit-cover" style={{ height: '300px' }} />
                <div className="position-absolute top-0 end-0 p-2">
                  <button onClick={clearSelection} className="btn btn-dark btn-sm rounded-circle opacity-75 hover-opacity-100" title="Remove image">
                    <i className="bi bi-x-lg"></i>
                  </button>
                </div>
              </div>
            )}

            <button 
              className="btn btn-primary btn-lg w-100 mt-4 fw-bold" 
              onClick={handleAnalyze} 
              disabled={!selectedFile || isAnalyzing}
            >
              {isAnalyzing ? (
                <><span className="spinner-border spinner-border-sm me-2"></span> Analyzing Image...</>
              ) : (
                <><i className="bi bi-magic me-2"></i> Analyze Image</>
              )}
            </button>
          </div>
        </div>

        <div className="col-lg-7">
          {/* Workflow Progress when empty */}
          {!result && !isAnalyzing && (
            <div className="card border-0 shadow-soft h-100 d-flex justify-content-center align-items-center p-5 rounded-4 bg-light">
              <div className="text-center opacity-50">
                <i className="bi bi-image fs-1 mb-3 d-block text-muted"></i>
                <h5 className="fw-bold text-muted">Awaiting Analysis</h5>
                <p className="text-muted small">Upload an image and click analyze to see results here.</p>
              </div>
            </div>
          )}

          {/* Loading State */}
          {isAnalyzing && (
            <div className="card border-0 shadow-soft h-100 d-flex justify-content-center align-items-center p-5 rounded-4 bg-crop-light border border-primary border-opacity-25">
              <div className="text-center">
                <div className="spinner-border spinner-crop mb-3" style={{ width: '3rem', height: '3rem' }}></div>
                <h4 className="fw-bold text-primary">AI is analyzing your image...</h4>
                <p className="text-muted">Comparing against thousands of known plant disease patterns.</p>
                
                <div className="progress w-100 mt-4 mx-auto" style={{ maxWidth: '250px', height: '6px' }}>
                  <div className="progress-bar progress-bar-striped progress-bar-animated w-100"></div>
                </div>
              </div>
            </div>
          )}

          {/* Results Display */}
          {result && !isAnalyzing && (
            <div className="card border-0 shadow-soft h-100 p-0 rounded-4 overflow-hidden fade-in">
              <div className={`p-4 text-white ${result.status === 'Healthy' ? 'bg-success' : 'bg-danger'}`}>
                <div className="d-flex justify-content-between align-items-start mb-2">
                  <span className="badge bg-white text-dark rounded-pill shadow-sm px-3 py-2">
                    <i className="bi bi-flower1 me-1"></i> {result.crop}
                  </span>
                  <div className="bg-white bg-opacity-25 px-3 py-1 rounded-pill small fw-medium">
                    <i className="bi bi-bullseye me-1"></i> {(result.confidence * 100).toFixed(1)}% Confidence
                  </div>
                </div>
                <h2 className="display-6 fw-bold mb-1 mt-3">
                  {result.status === 'Healthy' ? 'Healthy Plant' : result.disease}
                </h2>
                <p className="mb-0 opacity-75">
                  {result.status === 'Healthy' ? 'No signs of disease detected.' : 'Immediate action recommended.'}
                </p>
              </div>
              
              <div className="p-4 bg-white">
                {result.status !== 'Healthy' && (
                  <div className="accordion" id="resultAccordion">
                    <div className="accordion-item border-0 border-bottom border-top border-light mb-0">
                      <h2 className="accordion-header">
                        <button className="accordion-button bg-transparent fw-bold text-dark shadow-none px-2" type="button" data-bs-toggle="collapse" data-bs-target="#collapseSymptoms">
                          <i className="bi bi-eye text-primary me-2"></i> Symptoms Identified
                        </button>
                      </h2>
                      <div id="collapseSymptoms" className="accordion-collapse collapse show" data-bs-parent="#resultAccordion">
                        <div className="accordion-body px-2 pt-0 pb-3 text-muted small">
                          {result.symptoms}
                        </div>
                      </div>
                    </div>
                    
                    <div className="accordion-item border-0 border-bottom border-light mb-0">
                      <h2 className="accordion-header">
                        <button className="accordion-button collapsed bg-transparent fw-bold text-dark shadow-none px-2" type="button" data-bs-toggle="collapse" data-bs-target="#collapseCauses">
                          <i className="bi bi-virus text-danger me-2"></i> Root Causes
                        </button>
                      </h2>
                      <div id="collapseCauses" className="accordion-collapse collapse" data-bs-parent="#resultAccordion">
                        <div className="accordion-body px-2 pt-0 pb-3 text-muted small">
                          {result.causes}
                        </div>
                      </div>
                    </div>

                    <div className="accordion-item border-0 border-bottom border-light mb-0 bg-warning bg-opacity-10">
                      <h2 className="accordion-header">
                        <button className="accordion-button collapsed bg-transparent fw-bold text-dark shadow-none px-2" type="button" data-bs-toggle="collapse" data-bs-target="#collapseRemedies">
                          <i className="bi bi-prescription2 text-warning me-2"></i> Recommended Remedies
                        </button>
                      </h2>
                      <div id="collapseRemedies" className="accordion-collapse collapse" data-bs-parent="#resultAccordion">
                        <div className="accordion-body px-2 pt-0 pb-3 text-muted small">
                          {result.remedies}
                        </div>
                      </div>
                    </div>

                    <div className="accordion-item border-0 mb-0">
                      <h2 className="accordion-header">
                        <button className="accordion-button collapsed bg-transparent fw-bold text-dark shadow-none px-2" type="button" data-bs-toggle="collapse" data-bs-target="#collapsePrevention">
                          <i className="bi bi-shield-check text-success me-2"></i> Prevention Strategies
                        </button>
                      </h2>
                      <div id="collapsePrevention" className="accordion-collapse collapse" data-bs-parent="#resultAccordion">
                        <div className="accordion-body px-2 pt-0 pb-3 text-muted small">
                          {result.prevention}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {result.status === 'Healthy' && (
                  <div className="alert alert-success bg-success bg-opacity-10 border-0 mt-2">
                    <h5 className="alert-heading fw-bold d-flex align-items-center gap-2">
                      <i className="bi bi-check-circle-fill text-success"></i> Keep up the good work!
                    </h5>
                    <p className="mb-0 small text-muted">Your crop shows no visual signs of disease. Continue with your current watering and nutrient schedule.</p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}