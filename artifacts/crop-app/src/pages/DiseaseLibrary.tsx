import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

interface DiseaseType {
  name: string;
  crop: string;
  severity: 'High' | 'Medium' | 'Low';
  desc: string;
  symptoms: string;
  remedies: string;
  prevention: string;
}

const diseasesList: DiseaseType[] = [
  { name: 'Late Blight', crop: 'Potato', severity: 'High', desc: 'A devastating disease caused by Phytophthora infestans.', symptoms: 'Water-soaked spots on leaves, rapidly turning brown/black.', remedies: 'Apply fungicidal sprays (Mancozeb).', prevention: 'Use certified disease-free seeds and ensure good drainage.' },
  { name: 'Early Blight', crop: 'Potato', severity: 'Medium', desc: 'Fungal disease affecting leaves, stems, and tubers.', symptoms: 'Dark lesions with concentric rings ("bullseye" appearance).', remedies: 'Apply chlorothalonil or copper-based fungicides.', prevention: 'Crop rotation and removing infected plant debris.' },
  { name: 'Leaf Blight', crop: 'Tomato', severity: 'High', desc: 'Aggressive fungal disease that defoliates tomato plants.', symptoms: 'Irregular dark brown spots on lower leaves first.', remedies: 'Copper fungicide spray every 7-10 days.', prevention: 'Provide ample spacing for airflow, avoid overhead watering.' },
  { name: 'Yellow Leaf Curl', crop: 'Tomato', severity: 'High', desc: 'Viral disease transmitted by whiteflies.', symptoms: 'Upward curling of leaves, yellowing margins, stunted growth.', remedies: 'No cure once infected; remove and destroy plants.', prevention: 'Control whiteflies, use reflective mulches, plant resistant varieties.' },
  { name: 'Smut', crop: 'Corn', severity: 'Medium', desc: 'Fungal disease forming galls on ears, stems, or tassels.', symptoms: 'Silvery-white galls that eventually burst to release black spores.', remedies: 'Remove galls before they burst open.', prevention: 'Plant resistant hybrids, maintain balanced soil fertility.' },
  { name: 'Northern Corn Leaf Blight', crop: 'Corn', severity: 'Medium', desc: 'Fungal disease common in humid climates.', symptoms: 'Large, cigar-shaped grayish-green lesions on leaves.', remedies: 'Foliar fungicides applied before tasseling.', prevention: 'Tillage to manage residue, 1-2 year crop rotation.' },
  { name: 'Apple Scab', crop: 'Apple', severity: 'Medium', desc: 'Fungal disease affecting fruit quality and tree health.', symptoms: 'Olive-green spots on leaves and fruit, turning dark and scabby.', remedies: 'Fungicide applications from bud break through early summer.', prevention: 'Rake and destroy fallen leaves in autumn, prune for air circulation.' },
  { name: 'Fire Blight', crop: 'Apple', severity: 'High', desc: 'Destructive bacterial disease of apples and pears.', symptoms: 'Blossoms and shoots turn brown/black and look scorched.', remedies: 'Prune infected branches 8-12 inches below visible damage.', prevention: 'Avoid excessive nitrogen, spray copper compounds during dormancy.' },
  { name: 'Downy Mildew', crop: 'Grape', severity: 'High', desc: 'Serious fungal disease favored by warm, wet weather.', symptoms: 'Yellowish oily spots on upper leaves, white fluff on undersides.', remedies: 'Phosphonate or copper-based fungicide applications.', prevention: 'Canopy management for airflow, strategic vineyard site selection.' },
  { name: 'Black Rot', crop: 'Grape', severity: 'High', desc: 'Fungal disease that can destroy entire crop.', symptoms: 'Brown circular spots on leaves, berries turn black and shrivel into "mummies".', remedies: 'Fungicides from early shoot growth through fruit set.', prevention: 'Remove mummies from vines and ground during winter pruning.' },
  { name: 'Bacterial Spot', crop: 'Pepper', severity: 'High', desc: 'Bacterial disease favored by warm, humid conditions.', symptoms: 'Small water-soaked spots on leaves that turn brown with yellow halos.', remedies: 'Copper-based bactericides (often mixed with mancozeb).', prevention: 'Use pathogen-free seeds, avoid working in fields when wet.' },
  { name: 'Phytophthora Blight', crop: 'Pepper', severity: 'High', desc: 'Soil-borne fungal-like disease causing rapid wilt.', symptoms: 'Dark lesions on lower stems, sudden wilting of entire plant.', remedies: 'Very difficult to cure; mefenoxam applications may suppress.', prevention: 'Plant in raised beds for drainage, minimum 3-year crop rotation.' }
];

export default function DiseaseLibrary() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCrop, setFilterCrop] = useState('All');
  const [filterSeverity, setFilterSeverity] = useState('All');
  const [selectedDisease, setSelectedDisease] = useState<DiseaseType | null>(null);

  const crops = ['All', 'Tomato', 'Potato', 'Corn', 'Apple', 'Grape', 'Pepper'];
  const severities = ['All', 'Low', 'Medium', 'High'];

  const filteredDiseases = diseasesList.filter(d => {
    const matchSearch = d.name.toLowerCase().includes(searchTerm.toLowerCase()) || d.crop.toLowerCase().includes(searchTerm.toLowerCase());
    const matchCrop = filterCrop === 'All' || d.crop === filterCrop;
    const matchSeverity = filterSeverity === 'All' || d.severity === filterSeverity;
    return matchSearch && matchCrop && matchSeverity;
  });

  return (
    <div className="d-flex flex-column min-vh-100 bg-crop-light fade-in">
      <Navbar />
      
      <main className="flex-grow-1 py-5">
        <div className="container">
          <div className="text-center mb-5">
            <h1 className="fw-bold">Crop Disease Library</h1>
            <p className="text-muted max-w-2xl mx-auto">
              Explore our comprehensive database of common crop diseases. Learn about symptoms, causes, and effective prevention strategies to keep your farm healthy.
            </p>
          </div>

          {/* Filters */}
          <div className="card shadow-sm border-0 mb-5 p-4 rounded-4">
            <div className="row g-3">
              <div className="col-lg-6">
                <label className="form-label fw-medium small">Search Diseases</label>
                <div className="input-group">
                  <span className="input-group-text bg-light border-end-0 text-muted"><i className="bi bi-search"></i></span>
                  <input 
                    type="text" 
                    className="form-control border-start-0 bg-light" 
                    placeholder="E.g., Leaf Blight, Apple..."
                    value={searchTerm}
                    onChange={e => setSearchTerm(e.target.value)}
                  />
                </div>
              </div>
              <div className="col-md-6 col-lg-3">
                <label className="form-label fw-medium small">Filter by Crop</label>
                <select className="form-select bg-light" value={filterCrop} onChange={e => setFilterCrop(e.target.value)}>
                  {crops.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div className="col-md-6 col-lg-3">
                <label className="form-label fw-medium small">Filter by Severity</label>
                <select className="form-select bg-light" value={filterSeverity} onChange={e => setFilterSeverity(e.target.value)}>
                  {severities.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
            </div>
          </div>

          {/* Grid */}
          <div className="row g-4">
            {filteredDiseases.length > 0 ? (
              filteredDiseases.map((disease, i) => (
                <div className="col-md-6 col-xl-4" key={i}>
                  <div 
                    className="card h-100 border-0 shadow-soft crop-card cursor-pointer" 
                    onClick={() => setSelectedDisease(disease)}
                    style={{ cursor: 'pointer' }}
                  >
                    <div className="card-body p-4">
                      <div className="d-flex justify-content-between align-items-start mb-3">
                        <span className="badge bg-light text-dark border"><i className="bi bi-flower1 me-1 text-primary"></i> {disease.crop}</span>
                        <span className={`badge ${disease.severity === 'High' ? 'bg-danger' : disease.severity === 'Medium' ? 'bg-warning text-dark' : 'bg-success'}`}>
                          {disease.severity} Severity
                        </span>
                      </div>
                      <h4 className="card-title fw-bold">{disease.name}</h4>
                      <p className="card-text text-muted small mb-4">{disease.desc}</p>
                      
                      <div className="mt-auto">
                        <div className="d-flex align-items-center gap-2 text-primary fw-medium small">
                          <i className="bi bi-zoom-in"></i> View symptoms & remedies
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-12 text-center py-5">
                <i className="bi bi-search fs-1 text-muted mb-3 d-block"></i>
                <h5 className="fw-bold">No diseases found</h5>
                <p className="text-muted">Try adjusting your search or filters.</p>
                <button className="btn btn-outline-primary" onClick={() => { setSearchTerm(''); setFilterCrop('All'); setFilterSeverity('All'); }}>Clear Filters</button>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Modal */}
      {selectedDisease && (
        <div className="modal fade show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }} tabIndex={-1}>
          <div className="modal-dialog modal-dialog-centered modal-lg">
            <div className="modal-content border-0 shadow-lg rounded-4 overflow-hidden">
              <div className="modal-header bg-primary text-white border-0 p-4">
                <div>
                  <span className="badge bg-white text-primary mb-2">{selectedDisease.crop}</span>
                  <h4 className="modal-title fw-bold mb-0">{selectedDisease.name}</h4>
                </div>
                <button type="button" className="btn-close btn-close-white" onClick={() => setSelectedDisease(null)} aria-label="Close"></button>
              </div>
              <div className="modal-body p-4 p-md-5">
                <div className="mb-4">
                  <h6 className="fw-bold text-dark d-flex align-items-center gap-2">
                    <i className="bi bi-info-circle text-primary"></i> Overview
                  </h6>
                  <p className="text-muted mb-0">{selectedDisease.desc}</p>
                </div>
                
                <div className="row g-4">
                  <div className="col-md-6">
                    <div className="card bg-crop-light border-0 h-100 p-3">
                      <h6 className="fw-bold text-dark d-flex align-items-center gap-2">
                        <i className="bi bi-eye text-primary"></i> Symptoms
                      </h6>
                      <p className="text-muted small mb-0">{selectedDisease.symptoms}</p>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="card bg-crop-light border-0 h-100 p-3">
                      <h6 className="fw-bold text-dark d-flex align-items-center gap-2">
                        <i className="bi bi-shield-plus text-primary"></i> Prevention
                      </h6>
                      <p className="text-muted small mb-0">{selectedDisease.prevention}</p>
                    </div>
                  </div>
                  <div className="col-12">
                    <div className="card bg-light border-warning border-opacity-25 h-100 p-4">
                      <h6 className="fw-bold text-dark d-flex align-items-center gap-2">
                        <i className="bi bi-prescription2 text-warning"></i> Recommended Remedies
                      </h6>
                      <p className="text-muted small mb-0">{selectedDisease.remedies}</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="modal-footer bg-light border-0 p-3">
                <button type="button" className="btn btn-secondary" onClick={() => setSelectedDisease(null)}>Close</button>
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}