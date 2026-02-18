import { useState } from "react";
import { FolderSearch, FileUp, CheckCircle2, Music, CloudUpload, HardDrive, Disc3, FileAudio } from "lucide-react";
import { motion } from "framer-motion";

export default function UploadPage() {
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);
  const [fileCount, setFileCount] = useState(0);

  const simulateUpload = (count: number) => {
    setUploading(true);
    setProgress(0);
    setDone(false);
    setFileCount(count);
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(interval);
          setUploading(false);
          setDone(true);
          return 100;
        }
        return p + Math.random() * 12;
      });
    }, 300);
  };

  return (
    <div className="min-h-screen pb-36">
      <div className="max-w-lg mx-auto px-4 pt-6">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl gradient-hero flex items-center justify-center">
            <CloudUpload size={20} className="text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-2xl font-display font-bold">Upload Music</h1>
            <p className="text-xs text-muted-foreground">Add songs to your vault</p>
          </div>
        </div>

        {/* Upload options */}
        <div className="space-y-3">
          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={() => simulateUpload(5)}
            className="glass-card w-full p-5 flex items-center gap-4 text-left group hover:border-primary/30 transition-colors"
          >
            <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
              <FolderSearch size={24} className="text-primary" />
            </div>
            <div className="flex-1">
              <p className="font-medium">Scan Device</p>
              <p className="text-sm text-muted-foreground">Auto-detect music files on your device</p>
            </div>
            <HardDrive size={16} className="text-muted-foreground" />
          </motion.button>

          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={() => simulateUpload(3)}
            className="glass-card w-full p-5 flex items-center gap-4 text-left group hover:border-primary/30 transition-colors"
          >
            <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
              <FileUp size={24} className="text-primary" />
            </div>
            <div className="flex-1">
              <p className="font-medium">Import Files</p>
              <p className="text-sm text-muted-foreground">Select files manually to import</p>
            </div>
            <FileAudio size={16} className="text-muted-foreground" />
          </motion.button>
        </div>

        {/* Drag & drop zone */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mt-4 border-2 border-dashed border-border rounded-2xl p-8 text-center hover:border-primary/40 transition-colors cursor-pointer"
          onClick={() => simulateUpload(2)}
        >
          <CloudUpload size={32} className="mx-auto text-muted-foreground mb-3" />
          <p className="text-sm font-medium">Drag & Drop files here</p>
          <p className="text-xs text-muted-foreground mt-1">MP3, WAV, FLAC, AAC supported</p>
        </motion.div>

        {/* Upload progress / result */}
        {(uploading || done) && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card mt-6 p-5"
          >
            {done ? (
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <CheckCircle2 size={24} className="text-primary" />
                </div>
                <div>
                  <p className="font-medium">Upload Complete</p>
                  <p className="text-sm text-muted-foreground">{fileCount} files imported successfully</p>
                </div>
              </div>
            ) : (
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  >
                    <Disc3 size={20} className="text-primary" />
                  </motion.div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">Uploading {fileCount} files...</p>
                    <p className="text-xs text-muted-foreground">Please wait while we process your music</p>
                  </div>
                  <span className="text-sm font-semibold text-primary">{Math.round(Math.min(progress, 100))}%</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-primary rounded-full"
                    style={{ width: `${Math.min(progress, 100)}%` }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
              </div>
            )}
          </motion.div>
        )}

        {/* Supported formats */}
        <div className="mt-6 glass-card p-4">
          <p className="text-xs font-medium text-muted-foreground mb-2">Supported Formats</p>
          <div className="flex flex-wrap gap-2">
            {["MP3", "WAV", "FLAC", "AAC", "OGG", "M4A"].map((fmt) => (
              <span key={fmt} className="px-2.5 py-1 rounded-lg bg-secondary text-xs font-medium text-secondary-foreground">
                {fmt}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
