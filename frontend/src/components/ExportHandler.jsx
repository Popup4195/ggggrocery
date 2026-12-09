// ExportHandler.jsx — FR09: CSV export + print + localStorage persistence
import { useEffect } from 'react'
import { ExportIcon, PrintIcon } from './Icons'
import {downloadCSV, savePlansToStorage} from "../utils/exportUtils.js";


// React component: toolbar with export buttons
export default function ExportHandler({ plans }) {
  // Persist to localStorage whenever plans change
  useEffect(() => {
    if (plans && plans.length > 0) {
      savePlansToStorage(plans)
    }
  }, [plans])

  const handlePrint = () => window.print()

  return (
    <div className="export-toolbar" aria-label="Result actions">
      <button className="export-button" onClick={() => downloadCSV(plans)}>
        <ExportIcon />
        <span>Export CSV</span>
      </button>
      <button className="export-button" onClick={handlePrint}>
        <PrintIcon />
        <span>Print</span>
      </button>
    </div>
  )
}
