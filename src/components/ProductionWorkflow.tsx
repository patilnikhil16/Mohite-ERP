import React, { useState } from 'react';
import './ProductionWorkflow.css';

const STAGES = [
  { id: 1, name: "CAM Operation", desc: "Design files (Gerber) to CAM processed data." },
  { id: 2, name: "Photo Tool Generation", desc: "Alignment verification & Film tool creation." },
  { id: 3, name: "Raw Material Issue", desc: "Deduct material from inventory via BOM." },
  { id: 4, name: "Cutting", desc: "Size raw PCB sheets into panels." },
  { id: 5, name: "Drilling", desc: "Drill accuracy and panel board processing." },
  { id: 6, name: "Deburring", desc: "Removes sharp edges, check surface smoothness." },
  { id: 7, name: "Cleaning", desc: "Chemical cleaning process. Mark batch cleaned." },
  { id: 8, name: "Dry Film Lamination", desc: "Apply dry film layer with uniform coating." },
  { id: 9, name: "Exposure", desc: "UV exposure using photo tool." },
  { id: 10, name: "Developing", desc: "Chemical developing to reveal circuit pattern." },
  { id: 11, name: "Etching", desc: "Removes unwanted copper for circuit formation." },
  { id: 12, name: "Stripping", desc: "Remove photoresist. Validate clean copper." },
  { id: 13, name: "AOI Inspection", desc: "Automated Optical Inspection to capture defects." },
  { id: 14, name: "Plating", desc: "Copper plating with thickness control." },
  { id: 15, name: "Pattern Plating", desc: "Pattern-specific plating requiring QC." },
  { id: 16, name: "Solder Mask Application", desc: "Apply protective layer and align mask." },
  { id: 17, name: "Legend Printing", desc: "Print labels/text on PCB surface." },
  { id: 18, name: "Surface Finishing", desc: "Apply HASL/ENIG finishing per configuration." },
  { id: 19, name: "Final Routing", desc: "PCB separation from manufacturing panel." },
  { id: 20, name: "Electrical Testing", desc: "Continuity testing mapping pass/fail rates." },
  { id: 21, name: "Final Cleaning", desc: "Final wash cycle before dispatch QC." },
  { id: 22, name: "Final Inspection", desc: "Manual QC check. Mandatory pass before dispatch." },
  { id: 23, name: "Packing & Handover", desc: "Packing of finished goods to Dispatch Module." },
];

type StageStatus = 'Pending' | 'In Progress' | 'Completed' | 'Hold' | 'Rework';

interface ActiveJob {
  id: string;
  client: string;
  currentStageId: number;
  stageStatuses: Record<number, StageStatus>;
  uploadedDocs: Record<number, string>;
}

const MOCK_JOBS: ActiveJob[] = [
  {
    id: "WO-9921",
    client: "Alpha Aerospace",
    currentStageId: 1,
    stageStatuses: {},
    uploadedDocs: {}
  },
  {
    id: "WO-9934",
    client: "Tesla Systems",
    currentStageId: 3,
    stageStatuses: {},
    uploadedDocs: {}
  }
];

// Pre-fill mock data based on current index
MOCK_JOBS.forEach(job => {
  for (let i = 1; i <= 23; i++) {
    if (i < job.currentStageId) {
      job.stageStatuses[i] = 'Completed';
      job.uploadedDocs[i] = `Stage_${i}_Technical_Report.xlsx`;
    }
    else if (i === job.currentStageId) job.stageStatuses[i] = 'In Progress';
    else job.stageStatuses[i] = 'Pending';
  }
});

const ProductionWorkflow: React.FC<{ user?: { role: string, name: string } }> = ({ user }) => {
  const [activeJobId, setActiveJobId] = useState<string>(MOCK_JOBS[0].id);
  const [jobs, setJobs] = useState<ActiveJob[]>(MOCK_JOBS);
  // Default to Nikhil's requested specific starting role restriction, or fallback to the logged user
  const [currentUserRole, setCurrentUserRole] = useState(user?.role || "CAM Operation");

  const activeJob = jobs.find(j => j.id === activeJobId)!;

  const handleDocUpload = (stageId: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    setJobs(prevJobs => prevJobs.map(job => {
      if (job.id === activeJobId) {
        return { ...job, uploadedDocs: { ...job.uploadedDocs, [stageId]: file.name } };
      }
      return job;
    }));
  };

  const handleDownload = (e: React.MouseEvent, filename: string) => {
    e.preventDefault();
    // Dynamically generate a literal payload file on-the-fly to simulate Handover payload processing
    const csvContent = "data:text/csv;charset=utf-8,Column Header,Status,Validation Note\n" + 
                       "Secure Extracted Payload,Verified,Approved Handover Node Data";
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", filename.replace('.xlsx', '.csv'));
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const updateStageStatus = (stageId: number, status: StageStatus) => {
    if (status === 'Completed' && !activeJob.uploadedDocs[stageId]) {
      alert("🚨 VALIDATION REJECTED: You are mathematically restricted from clearing this stage. Provide the mandatory Excel (.xlsx) technical payload before marking Handover Completed.");
      return;
    }

    setJobs(prevJobs => prevJobs.map(job => {
      if (job.id === activeJobId) {
        const newStatuses = { ...job.stageStatuses, [stageId]: status };
        let newCurrentId = job.currentStageId;
        
        if (status === 'Completed' && stageId === job.currentStageId && stageId < 23) {
          newStatuses[stageId + 1] = 'In Progress';
          newCurrentId = stageId + 1;
        } else if (status === 'Rework' && stageId > 1) {
          newStatuses[stageId - 1] = 'In Progress';
          newStatuses[stageId] = 'Pending';
          newCurrentId = stageId - 1;
        }

        return { ...job, stageStatuses: newStatuses, currentStageId: newCurrentId };
      }
      return job;
    }));
  };

  return (
    <div className="pw-container fade-enter">
      <div className="pw-header">
        <div>
          <h2>23-Stage Production Tracker</h2>
          <p>Operator execution matrix. Strictly enforces sequential workflow and QC approvals.</p>
        </div>
        <div style={{ background: '#fef2f2', border: '1px solid #fecaca', padding: '12px 16px', borderRadius: '8px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <label style={{ fontSize: '12px', fontWeight: '800', color: '#b91c1c' }}>👥 SIMULATE CURRENT LOGIN (Role Constraint Setup):</label>
          <select value={currentUserRole} onChange={e => setCurrentUserRole(e.target.value)} style={{ padding: '6px', borderRadius: '4px', border: '1px solid #fca5a5', fontWeight: '700', outline: 'none' }}>
            <option value="Admin">System Admin (Bypass Locks)</option>
            {STAGES.map(s => <option key={s.name} value={s.name}>Operator: {s.name}</option>)}
          </select>
        </div>
        <div className="pw-job-selector">
          <label>Active Work Order:</label>
          <select value={activeJobId} onChange={e => setActiveJobId(e.target.value)}>
            {jobs.map(j => <option key={j.id} value={j.id}>{j.id} - {j.client}</option>)}
          </select>
        </div>
      </div>

      <div className="pw-grid">
        <div className="pw-sidebar card">
          <h3 className="pw-sidebar-title">Workflow Overview</h3>
          <div className="pw-stats">
            <div className="pw-stat-box">
              <span className="pw-stat-num">{Math.round((activeJob.currentStageId / 23) * 100)}%</span>
              <span className="pw-stat-lbl">Completion</span>
            </div>
            <div className="pw-stat-box">
              <span className="pw-stat-num text-orange">Stage {activeJob.currentStageId}</span>
              <span className="pw-stat-lbl">Active Node</span>
            </div>
          </div>
          
          <div className="pw-timeline-mini">
            {STAGES.map(stage => {
              const st = activeJob.stageStatuses[stage.id];
              return (
                <div key={stage.id} className={`pw-mini-node pw-mini-${st.replace(' ', '')}`}>
                  <div className="pw-mini-dot"></div>
                  <span>{stage.id}. {stage.name}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="pw-main card">
          <h3 className="pw-main-title">Operator Control Panel - Node {activeJob.currentStageId}</h3>
          
          <div className="pw-stages-wrapper">
            {STAGES.map(stage => {
              const status = activeJob.stageStatuses[stage.id];
              const isActive = status === 'In Progress' || status === 'Hold' || status === 'Rework';
              
              const isAuthorized = currentUserRole === 'Admin' || currentUserRole === stage.name;
              
              return (
                <div key={stage.id} className={`pw-stage-card ${isActive ? 'pw-active-card' : ''} ${status === 'Completed' ? 'pw-done-card' : ''}`}>
                  <div className="pw-stage-id">{stage.id}</div>
                  <div className="pw-stage-content">
                    <h4>{stage.name}</h4>
                    <p>{stage.desc}</p>
                    
                    {/* Previous Team Handoff Data */}
                    {stage.id > 1 && (isActive || status === 'Completed') && activeJob.uploadedDocs[stage.id - 1] && (
                      <div style={{ marginTop: '10px', padding: '10px', background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '6px', fontSize: '12px' }}>
                        📥 <strong>Incoming Data From Handover:</strong> <a href="#" onClick={(e) => handleDownload(e, activeJob.uploadedDocs[stage.id - 1])} style={{ color: '#16a34a', textDecoration: 'underline', cursor: 'pointer' }}>{activeJob.uploadedDocs[stage.id - 1]}</a>
                      </div>
                    )}

                    {isActive && (
                      <div className="pw-stage-actions">
                        {isAuthorized ? (
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: '100%' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                              <div style={{ position: 'relative', overflow: 'hidden', display: 'inline-block' }}>
                                <button style={{ background: '#f1f5f9', border: '1px solid #cbd5e1', padding: '8px 16px', borderRadius: '6px', fontSize: '12px', fontWeight: 'bold', cursor: 'pointer' }}>
                                  📎 Upload Excel Execution Sheet
                                </button>
                                <input type="file" accept=".xlsx, .xls, .csv" onChange={(e) => handleDocUpload(stage.id, e)} style={{ position: 'absolute', top: 0, left: 0, opacity: 0, cursor: 'pointer', height: '100%' }} />
                              </div>
                              {activeJob.uploadedDocs[stage.id] ? (
                                <span style={{ fontSize: '13px', color: '#10b981', fontWeight: 'bold' }}>✅ Secured: {activeJob.uploadedDocs[stage.id]}</span>
                              ) : (
                                <span style={{ fontSize: '12px', color: '#ef4444' }}>* Upload required before closure</span>
                              )}
                            </div>
                            
                            <div style={{ display: 'flex', gap: '12px' }}>
                              <select 
                                className={`pw-status-select pw-select-${status.replace(' ', '')}`}
                                value={status} 
                                onChange={(e) => updateStageStatus(stage.id, e.target.value as StageStatus)}
                              >
                                <option value="In Progress">⏳ In Progress</option>
                                <option value="Hold">🛑 Put on Hold</option>
                                <option value="Rework">🔄 Send to Rework (Stage {stage.id - 1})</option>
                                <option value="Completed">✅ Mark Completed & Handover</option>
                              </select>
                              <button className="pw-btn-approve" onClick={() => updateStageStatus(stage.id, 'Completed')}>
                                Sign & Handover Stage
                              </button>
                            </div>
                          </div>
                        ) : (
                          <div style={{ background: '#fee2e2', border: '1px solid #fca5a5', borderRadius: '6px', padding: '12px', color: '#b91c1c', fontSize: '13px', fontWeight: '800', width: '100%' }}>
                            🔒 SECURITY LOCK: You are logged in as "{currentUserRole}". You do not have authorization to process transactions for "{stage.name}".
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                  <div className={`pw-stage-badge pw-badge-${status.replace(' ', '')}`}>
                    {status}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductionWorkflow;
