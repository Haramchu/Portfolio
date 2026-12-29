import { motion } from "framer-motion";
import { FaFilePdf } from "react-icons/fa";

export default function DownloadModal({ onConfirm, onCancel }) {
  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center z-50 px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 8 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.2 }}
        className="bg-white border border-slate-200 p-6 rounded-2xl shadow-2xl w-full max-w-sm space-y-4"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center text-lg">
            <FaFilePdf />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900">Download Resume</h2>
            <p className="text-xs text-slate-500">PDF · Updated 2026</p>
          </div>
        </div>
        <p className="text-sm text-slate-600 leading-relaxed">
          Would you like to download Clement Samuel Marly&apos;s resume?
        </p>
        <div className="flex justify-end gap-3 pt-2">
          <button
            onClick={onCancel}
            className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="px-4 py-2 text-sm font-medium bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:from-blue-700 hover:to-indigo-700 transition shadow-sm"
          >
            Download PDF
          </button>
        </div>
      </motion.div>
    </div>
  );
}
