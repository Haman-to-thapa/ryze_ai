import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";
import ComponentRenderer from "./components/ComponentRenderer";
import Editor from "@monaco-editor/react";
import { diffLines } from "diff";

const API_BASE = "https://ryze-ai.onrender.com";

function App() {
  const [message, setMessage] = useState("");
  const [plan, setPlan] = useState(null);
  const [code, setCode] = useState("");
  const [explanation, setExplanation] = useState("");
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [previousCode, setPreviousCode] = useState("");
  const [showDiff, setShowDiff] = useState(false);

  useEffect(() => {
    fetchHistory();
  }, []);

  const handleGenerate = async () => {
    try {
      setLoading(true);
      setShowDiff(false);

      const res = await axios.post(`${API_BASE}/agent`, {
        message,
        previousPlan: plan
      });

      setPlan(res.data.plan);
      setCode(res.data.code);
      setExplanation(res.data.explanation);

      fetchHistory();
    } catch {
      alert("Error generating UI");
    } finally {
      setLoading(false);
    }
  };

  const fetchHistory = async () => {
    try {
      const res = await axios.get(`${API_BASE}/agent/history`);
      setHistory(res.data.history);
    } catch { }
  };

  const handleRollback = async (versionId) => {
    try {
      setLoading(true);

      const res = await axios.post(`${API_BASE}/agent/rollback`, {
        versionId
      });

      setPreviousCode(code);
      setPlan(res.data.version.plan);
      setCode(res.data.version.code);
      setExplanation(res.data.version.explanation);
      setShowDiff(true);
    } catch {
      alert("Rollback failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="panel chat">
        <div className="panel-header">AI Chat</div>

        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Describe your UI..."
        />

        <button onClick={handleGenerate} disabled={loading}>
          {loading ? "Generating..." : "Generate / Modify"}
        </button>

        <div className="history-section">
          <h4>Version History</h4>
          {history.map((item) => (
            <button
              key={item.versionId}
              onClick={() => handleRollback(item.versionId)}
              className="history-btn"
            >
              v{item.versionId}
            </button>
          ))}
        </div>
      </div>

      <div className="panel code">
        <div className="panel-header">Generated Code</div>

        <div className="editor-section">
          <Editor
            height="300px"
            defaultLanguage="javascript"
            value={code}
            theme="vs-dark"
            options={{
              minimap: { enabled: false },
              fontSize: 14,
              readOnly: false
            }}
            onChange={(value) => setCode(value || "")}
          />
        </div>

        <div className="bottom-section">
          <div className="panel-header small">Explanation</div>
          <div className="explanation-box">{explanation}</div>

          {showDiff && (
            <div className="diff-box">
              <div className="panel-header small">Diff View</div>
              <div className="diff-content">
                {diffLines(previousCode, code).map((part, index) => (
                  <pre
                    key={index}
                    style={{
                      backgroundColor: part.added
                        ? "#d4f8d4"
                        : part.removed
                          ? "#f8d4d4"
                          : "transparent"
                    }}
                  >
                    {part.value}
                  </pre>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="panel preview">
        <div className="panel-header">Live Preview</div>
        <div className="preview-container">
          <ComponentRenderer plan={plan} />
        </div>
      </div>
    </div>
  );
}

export default App;
