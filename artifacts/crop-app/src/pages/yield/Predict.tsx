import React, { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { usePredictYield, YieldPredictInputCrop, YieldPredictInputSoilType, YieldPrediction } from '@workspace/api-client-react';

export default function PredictYield() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    crop: 'Tomato' as YieldPredictInputCrop,
    landArea: 1.0,
    soilType: 'Loamy' as YieldPredictInputSoilType,
    temperature: 25.0,
    rainfall: 50.0,
    humidity: 60.0,
    fertilizerUsage: 100.0
  });

  const [result, setResult] = useState<YieldPrediction | null>(null);
  const [errorMsg, setErrorMsg] = useState('');

  const predictMutation = usePredictYield({
    mutation: {
      onSuccess: (data) => {
        setResult(data);
        setStep(3);
      },
      onError: (err: any) => {
        setErrorMsg(err.data?.error || err.message || 'Prediction failed. Please check inputs.');
      }
    }
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: ['crop', 'soilType'].includes(name) ? value : Number(value)
    }));
  };

  const handleNext = () => setStep(2);
  const handleBack = () => setStep(1);

  const handleSubmit = () => {
    setErrorMsg('');
    predictMutation.mutate({ data: formData });
  };

  const handleReset = () => {
    setResult(null);
    setStep(1);
  };

  const crops = ['Tomato', 'Potato', 'Corn', 'Apple', 'Grape', 'Pepper', 'Wheat', 'Rice'];
  const soils = ['Sandy', 'Clay', 'Loamy', 'Silty', 'Peaty', 'Chalky'];

  return (
    <DashboardLayout>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold mb-1">Predict Crop Yield</h2>
          <p className="text-muted mb-0">Use AI to estimate your harvest based on environmental conditions.</p>
        </div>
      </div>

      <div className="row justify-content-center">
        <div className="col-lg-8">
          {/* Progress Indicator */}
          <div className="d-flex justify-content-between align-items-center mb-5 position-relative">
            <div className="position-absolute top-50 start-0 w-100 bg-light" style={{ height: '4px', zIndex: 0, transform: 'translateY(-50%)' }}>
              <div className="bg-primary h-100 transition-all" style={{ width: step === 1 ? '0%' : step === 2 ? '50%' : '100%' }}></div>
            </div>
            
            <div className={`position-relative z-1 d-flex flex-column align-items-center bg-white px-2 ${step >= 1 ? 'text-primary' : 'text-muted'}`}>
              <div className={`step-number mb-2 ${step >= 1 ? 'bg-primary text-white shadow-sm' : 'bg-light text-muted'}`} style={{ width: '40px', height: '40px', fontSize: '1rem' }}>1</div>
              <span className="small fw-bold">Farm Data</span>
            </div>
            <div className={`position-relative z-1 d-flex flex-column align-items-center bg-white px-2 ${step >= 2 ? 'text-primary' : 'text-muted'}`}>
              <div className={`step-number mb-2 ${step >= 2 ? 'bg-primary text-white shadow-sm' : 'bg-light text-muted'}`} style={{ width: '40px', height: '40px', fontSize: '1rem' }}>2</div>
              <span className="small fw-bold">Environment</span>
            </div>
            <div className={`position-relative z-1 d-flex flex-column align-items-center bg-white px-2 ${step >= 3 ? 'text-primary' : 'text-muted'}`}>
              <div className={`step-number mb-2 ${step >= 3 ? 'bg-primary text-white shadow-sm' : 'bg-light text-muted'}`} style={{ width: '40px', height: '40px', fontSize: '1rem' }}>3</div>
              <span className="small fw-bold">Results</span>
            </div>
          </div>

          <div className="card border-0 shadow-soft p-4 p-md-5 rounded-4 bg-white fade-in">
            {errorMsg && (
              <div className="alert alert-danger py-2 small mb-4"><i className="bi bi-exclamation-triangle me-2"></i>{errorMsg}</div>
            )}

            {step === 1 && (
              <div className="fade-in">
                <h4 className="fw-bold mb-4 border-bottom pb-3">Basic Farm Information</h4>
                <div className="row g-4">
                  <div className="col-md-6">
                    <label className="form-label fw-medium small">Crop Type</label>
                    <select name="crop" className="form-select bg-light" value={formData.crop} onChange={handleChange}>
                      {crops.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-medium small">Soil Type</label>
                    <select name="soilType" className="form-select bg-light" value={formData.soilType} onChange={handleChange}>
                      {soils.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-medium small">Land Area (Acres)</label>
                    <div className="input-group">
                      <span className="input-group-text bg-light text-muted border-end-0"><i className="bi bi-rulers"></i></span>
                      <input type="number" name="landArea" className="form-control bg-light border-start-0" min="0.1" step="0.1" value={formData.landArea} onChange={handleChange} />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <label className="form-label fw-medium small">Fertilizer Usage (kg/acre)</label>
                    <div className="input-group">
                      <span className="input-group-text bg-light text-muted border-end-0"><i className="bi bi-bag"></i></span>
                      <input type="number" name="fertilizerUsage" className="form-control bg-light border-start-0" min="0" step="5" value={formData.fertilizerUsage} onChange={handleChange} />
                    </div>
                  </div>
                </div>
                <div className="d-flex justify-content-end mt-5">
                  <button className="btn btn-primary px-4 fw-bold shadow-sm" onClick={handleNext}>Next Step <i className="bi bi-arrow-right ms-2"></i></button>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="fade-in">
                <h4 className="fw-bold mb-4 border-bottom pb-3">Environmental Conditions</h4>
                <div className="row g-4">
                  <div className="col-12">
                    <div className="d-flex justify-content-between mb-1">
                      <label className="form-label fw-medium small mb-0">Average Temperature (°C)</label>
                      <span className="badge bg-primary text-white">{formData.temperature}°C</span>
                    </div>
                    <div className="d-flex align-items-center gap-3">
                      <i className="bi bi-thermometer-half text-danger fs-4"></i>
                      <input type="range" name="temperature" className="form-range" min="0" max="50" step="0.5" value={formData.temperature} onChange={handleChange} />
                    </div>
                  </div>
                  
                  <div className="col-12 mt-4">
                    <div className="d-flex justify-content-between mb-1">
                      <label className="form-label fw-medium small mb-0">Humidity (%)</label>
                      <span className="badge bg-info text-white">{formData.humidity}%</span>
                    </div>
                    <div className="d-flex align-items-center gap-3">
                      <i className="bi bi-droplet-half text-info fs-4"></i>
                      <input type="range" name="humidity" className="form-range" min="0" max="100" step="1" value={formData.humidity} onChange={handleChange} />
                    </div>
                  </div>

                  <div className="col-12 mt-4">
                    <label className="form-label fw-medium small">Rainfall (mm/season)</label>
                    <div className="input-group">
                      <span className="input-group-text bg-light text-muted border-end-0"><i className="bi bi-cloud-rain"></i></span>
                      <input type="number" name="rainfall" className="form-control bg-light border-start-0" min="0" step="10" value={formData.rainfall} onChange={handleChange} />
                    </div>
                    <div className="form-text small text-muted">Estimate the total rainfall for the growing season.</div>
                  </div>
                </div>
                <div className="d-flex justify-content-between mt-5">
                  <button className="btn btn-outline-secondary px-4 fw-bold" onClick={handleBack}><i className="bi bi-arrow-left me-2"></i> Back</button>
                  <button 
                    className="btn btn-primary px-5 fw-bold shadow-sm" 
                    onClick={handleSubmit}
                    disabled={predictMutation.isPending}
                  >
                    {predictMutation.isPending ? (
                      <><span className="spinner-border spinner-border-sm me-2"></span> Calculating...</>
                    ) : (
                      <><i className="bi bi-magic me-2"></i> Predict Yield</>
                    )}
                  </button>
                </div>
              </div>
            )}

            {step === 3 && result && (
              <div className="fade-in text-center">
                <div className="mb-4">
                  <span className="badge bg-primary bg-opacity-10 text-primary border border-primary border-opacity-25 px-3 py-2 rounded-pill mb-3">
                    <i className="bi bi-flower1 me-1"></i> {result.crop} • {result.landArea} acres
                  </span>
                  <h3 className="fw-bold mb-1">Estimated Total Harvest</h3>
                  <p className="text-muted">Based on your inputs and historical data.</p>
                </div>

                <div className="card bg-crop-dark text-white border-0 rounded-4 p-5 shadow-lg position-relative overflow-hidden mb-5">
                  <i className="bi bi-graph-up-arrow position-absolute opacity-10" style={{ fontSize: '15rem', right: '-5%', bottom: '-20%' }}></i>
                  <div className="position-relative z-1">
                    <h1 className="display-2 fw-bold text-crop-gold mb-0">{result.predictedYield.toFixed(2)}</h1>
                    <h4 className="text-white-50">Tons per Acre</h4>
                    <hr className="border-secondary my-4 w-25 mx-auto" />
                    <div className="row justify-content-center g-3">
                      <div className="col-auto px-4 border-end border-secondary">
                        <div className="text-white-50 small text-uppercase fw-bold tracking-wide">Expected Min</div>
                        <div className="fs-4 fw-bold">{result.yieldMin.toFixed(2)}</div>
                      </div>
                      <div className="col-auto px-4">
                        <div className="text-white-50 small text-uppercase fw-bold tracking-wide">Expected Max</div>
                        <div className="fs-4 fw-bold">{result.yieldMax.toFixed(2)}</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="card bg-light border-0 rounded-4 p-4 text-start mb-5">
                  <h6 className="fw-bold mb-3 d-flex align-items-center gap-2">
                    <i className="bi bi-shield-check text-primary fs-5"></i> Model Confidence
                  </h6>
                  <div className="d-flex align-items-center gap-3">
                    <div className="progress flex-grow-1" style={{ height: '10px' }}>
                      <div className="progress-bar progress-bar-striped progress-bar-animated bg-primary" style={{ width: `${result.confidence * 100}%` }}></div>
                    </div>
                    <span className="fw-bold">{(result.confidence * 100).toFixed(1)}%</span>
                  </div>
                  <p className="small text-muted mt-2 mb-0">High confidence indicates environmental inputs closely match historical optimal conditions for {result.crop}.</p>
                </div>

                <button className="btn btn-outline-primary px-5 fw-bold rounded-pill" onClick={handleReset}>
                  Calculate Another Field
                </button>
              </div>
            )}

          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}