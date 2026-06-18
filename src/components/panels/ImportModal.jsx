import { useRef, useState, useCallback } from 'react';
import { Upload, FileText, X, AlertTriangle, CheckCircle } from 'lucide-react';

export default function ImportModal({ onImport, onClose, onLoadSample }) {
  const [dragOver, setDragOver] = useState(false);
  const [error, setError] = useState(null);
  const [fileName, setFileName] = useState(null);
  const [fileContent, setFileContent] = useState(null);
  const inputRef = useRef(null);

  const handleFile = useCallback((file) => {
    if (!file) return;
    if (!file.name.endsWith('.json') && !file.name.endsWith('.lock')) {
      setError('Please provide a package-lock.json file.');
      return;
    }
    setError(null);
    setFileName(file.name);
    const reader = new FileReader();
    reader.onload = (e) => setFileContent(e.target.result);
    reader.onerror = () => setError('Failed to read file.');
    reader.readAsText(file);
  }, []);

  const onDrop = useCallback((e) => {
    e.preventDefault();
    setDragOver(false);
    handleFile(e.dataTransfer.files[0]);
  }, [handleFile]);

  const onDragOver = useCallback((e) => { e.preventDefault(); setDragOver(true);  }, []);
  const onDragLeave= useCallback(()  => { setDragOver(false); }, []);

  const confirmImport = () => {
    if (fileContent) onImport(fileContent);
  };

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        style={{
          position: 'fixed', inset: 0,
          background: 'rgba(0,0,0,0.6)',
          backdropFilter: 'blur(3px)',
          zIndex: 100,
          animation: 'fadeIn 0.2s ease',
        }}
      />

      {/* Modal */}
      <div style={{
        position: 'fixed',
        top: '50%', left: '50%',
        transform: 'translate(-50%, -50%)',
        width: 460,
        background: '#161B22',
        border: '1px solid #30363D',
        borderRadius: 10,
        zIndex: 101,
        overflow: 'hidden',
        boxShadow: '0 20px 60px rgba(0,0,0,0.6)',
        animation: 'scaleIn 0.22s ease',
      }}>
        <style>{`
          @keyframes fadeIn  { from { opacity: 0; } to { opacity: 1; } }
          @keyframes scaleIn { from { opacity: 0; transform: translate(-50%,-50%) scale(0.95); } to { opacity: 1; transform: translate(-50%,-50%) scale(1); } }
        `}</style>

        {/* Header */}
        <div style={{
          padding: '16px 18px',
          borderBottom: '1px solid #21262D',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
          <div>
            <div style={{
              fontSize: 14,
              fontFamily: "'JetBrains Mono', monospace",
              fontWeight: 600,
              color: '#E6EDF3',
              letterSpacing: '-0.02em',
              marginBottom: 2,
            }}>
              Import Dependency Data
            </div>
            <div style={{
              fontSize: 11,
              fontFamily: "'DM Sans', sans-serif",
              color: '#8B949E',
            }}>
              Load your project's lock file to visualise its graph
            </div>
          </div>
          <button
            onClick={onClose}
            style={{
              background: 'none', border: '1px solid #30363D', borderRadius: 5,
              color: '#484F58', cursor: 'pointer', padding: 6,
              display: 'flex', alignItems: 'center',
              transition: 'color 0.18s',
            }}
          >
            <X size={13} />
          </button>
        </div>

        {/* Body */}
        <div style={{ padding: 18 }}>
          {/* Drop zone */}
          <div
            onClick={() => inputRef.current?.click()}
            onDrop={onDrop}
            onDragOver={onDragOver}
            onDragLeave={onDragLeave}
            style={{
              border: `2px dashed ${dragOver ? '#F0A500' : fileName ? '#3FB950' : '#30363D'}`,
              borderRadius: 8,
              padding: '28px 20px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 10,
              cursor: 'pointer',
              background: dragOver
                ? 'rgba(240,165,0,0.04)'
                : fileName
                  ? 'rgba(63,185,80,0.04)'
                  : 'rgba(13,17,23,0.5)',
              transition: 'all 0.18s',
              marginBottom: 14,
            }}
          >
            <input
              ref={inputRef}
              type="file"
              accept=".json,.lock"
              style={{ display: 'none' }}
              onChange={(e) => handleFile(e.target.files[0])}
            />

            {fileName ? (
              <>
                <CheckCircle size={28} color="#3FB950" />
                <div style={{ textAlign: 'center' }}>
                  <div style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 13,
                    color: '#3FB950',
                    marginBottom: 3,
                  }}>
                    {fileName}
                  </div>
                  <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: '#8B949E' }}>
                    Click to choose a different file
                  </div>
                </div>
              </>
            ) : (
              <>
                <div style={{
                  width: 44, height: 44,
                  background: 'rgba(240,165,0,0.08)',
                  border: '1px solid rgba(240,165,0,0.25)',
                  borderRadius: 10,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <Upload size={20} color="#F0A500" />
                </div>
                <div style={{ textAlign: 'center' }}>
                  <div style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: 13,
                    fontWeight: 500,
                    color: '#C9D1D9',
                    marginBottom: 3,
                  }}>
                    Drop <span style={{ fontFamily: "'JetBrains Mono', monospace", color: '#F0A500' }}>package-lock.json</span> here
                  </div>
                  <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: '#8B949E' }}>
                    or click to browse — npm lockfile v2 / v3
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Error */}
          {error && (
            <div style={{
              display: 'flex', alignItems: 'center', gap: 7,
              padding: '8px 10px',
              background: 'rgba(248,81,73,0.08)',
              border: '1px solid rgba(248,81,73,0.25)',
              borderRadius: 6,
              marginBottom: 14,
            }}>
              <AlertTriangle size={12} color="#F85149" />
              <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: '#F85149' }}>
                {error}
              </span>
            </div>
          )}

          {/* Supported formats */}
          <div style={{
            display: 'flex', gap: 6,
            marginBottom: 18,
          }}>
            {[
              { label: 'package-lock.json', note: 'npm v2/v3', ready: true },
              { label: 'yarn.lock',         note: 'coming soon', ready: false },
            ].map(({ label, note, ready }) => (
              <div key={label} style={{
                flex: 1,
                padding: '7px 10px',
                background: '#0D1117',
                border: '1px solid #21262D',
                borderRadius: 6,
                opacity: ready ? 1 : 0.45,
              }}>
                <div style={{
                  display: 'flex', alignItems: 'center', gap: 5,
                  marginBottom: 2,
                }}>
                  <FileText size={11} color={ready ? '#58A6FF' : '#484F58'} />
                  <span style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 11,
                    color: ready ? '#C9D1D9' : '#484F58',
                  }}>
                    {label}
                  </span>
                </div>
                <div style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: 10,
                  color: '#484F58',
                }}>
                  {note}
                </div>
              </div>
            ))}
          </div>

          {/* Actions */}
          <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
            <button
              onClick={onClose}
              style={{
                height: 32, padding: '0 14px',
                background: 'transparent',
                border: '1px solid #30363D',
                borderRadius: 6,
                color: '#8B949E',
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 12, fontWeight: 500,
                cursor: 'pointer',
                transition: 'border-color 0.18s, color 0.18s',
              }}
            >
              Cancel
            </button>
            <button
              onClick={() => { onLoadSample(); onClose(); }}
              style={{
                height: 32, padding: '0 14px',
                background: 'rgba(88,166,255,0.08)',
                border: '1px solid rgba(88,166,255,0.3)',
                borderRadius: 6,
                color: '#58A6FF',
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 12, fontWeight: 500,
                cursor: 'pointer',
                transition: 'background 0.18s',
              }}
            >
              Load Sample
            </button>
            <button
              onClick={confirmImport}
              disabled={!fileContent}
              style={{
                height: 32, padding: '0 16px',
                background: fileContent ? 'rgba(240,165,0,0.12)' : 'rgba(240,165,0,0.04)',
                border: `1px solid ${fileContent ? 'rgba(240,165,0,0.45)' : 'rgba(240,165,0,0.15)'}`,
                borderRadius: 6,
                color: fileContent ? '#F0A500' : '#484F58',
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 12, fontWeight: 500,
                cursor: fileContent ? 'pointer' : 'not-allowed',
                transition: 'all 0.18s',
              }}
            >
              Import Graph
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
