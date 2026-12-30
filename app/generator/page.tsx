'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { 
  UploadCloud, 
  FileText, 
  Loader2, 
  Settings2, 
  CheckCircle2, 
  AlertTriangle, 
  Eye, 
  AlertOctagon, 
  Download, 
  BookOpen, 
  X, 
  Sparkles, 
  ChevronDown, 
  ChevronUp, 
  ChevronLeft, 
  ChevronRight, 
  Lightbulb, 
  SlidersHorizontal, 
  ArrowLeft, 
  ArrowRight,
  FileSpreadsheet,
  Check,
  RotateCcw,
  HelpCircle,
  Type,
  CheckSquare,
  ListOrdered
} from 'lucide-react';

export default function GeneratorPage() {
  const [step, setStep] = useState<1 | 2 | 3>(1);

  // File Upload State
  const [files, setFiles] = useState<File[]>([]);

  // Config State
  const [numExams, setNumExams] = useState(4);
  const [startCode, setStartCode] = useState(101);
  const [startQuestion, setStartQuestion] = useState(1);

  // Cấu trúc đề & Đánh số câu
  const [selectedParts, setSelectedParts] = useState<number[]>([1, 2, 3, 4]);
  const [numberingMode, setNumberingMode] = useState<'continuous' | 'per_part'>('continuous');
  const [p1StartQuestion, setP1StartQuestion] = useState(1);
  const [p2StartQuestion, setP2StartQuestion] = useState(1);
  const [p3StartQuestion, setP3StartQuestion] = useState(1);
  const [p4StartQuestion, setP4StartQuestion] = useState(1);

  const togglePart = (part: number) => {
    if (selectedParts.includes(part)) {
      if (selectedParts.length === 1) {
        alert('Đề thi phải có ít nhất 1 phần được chọn!');
        return;
      }
      setSelectedParts(selectedParts.filter(p => p !== part));
    } else {
      setSelectedParts([...selectedParts, part].sort((a, b) => a - b));
    }
  };

  // Header & Footer State (MẶC ĐỊNH LÀ TẮT THEO YÊU CẦU)
  const [useHeader, setUseHeader] = useState(false);
  const [useFooter, setUseFooter] = useState(false);
  const [department, setDepartment] = useState('SỞ GD&ĐT...');
  const [school, setSchool] = useState('TRƯỜNG THPT...');
  const [examName, setExamName] = useState('KIỂM TRA CUỐI KÌ I');
  const [schoolYear, setSchoolYear] = useState('NĂM HỌC 2025 - 2026');
  const [subject, setSubject] = useState('Toán');
  const [duration, setDuration] = useState('90 phút');

  // ĐỒNG BỘ ĐỊNH DẠNG CÂU & ĐÁP ÁN (BƯỚC 2)
  const [questionPrefixFormat, setQuestionPrefixFormat] = useState<'dot' | 'colon' | 'keep'>('dot');
  const [showAdvancedPrefix, setShowAdvancedPrefix] = useState(false);
  const [p1QuestionFormat, setP1QuestionFormat] = useState<'dot' | 'colon' | 'keep'>('dot');
  const [p2QuestionFormat, setP2QuestionFormat] = useState<'dot' | 'colon' | 'keep'>('dot');
  const [p3QuestionFormat, setP3QuestionFormat] = useState<'dot' | 'colon' | 'keep'>('dot');
  const [p4QuestionFormat, setP4QuestionFormat] = useState<'dot' | 'colon' | 'keep'>('dot');
  const [answerLabelFormat, setAnswerLabelFormat] = useState<'bold_all' | 'bold_char' | 'regular'>('bold_all');

  // TÙY CHỈNH TÊN FILE (BƯỚC 3)
  const [zipFileName, setZipFileName] = useState('Bo_De_Thi.zip');
  const [examFilePrefix, setExamFilePrefix] = useState('Ma_de_');
  const [excelFileName, setExcelFileName] = useState('Dap_an_excel.xlsx');

  // Loading & Preview State
  const [loadingState, setLoadingState] = useState<'none' | 'previewing' | 'downloading'>('none');
  const [requestError, setRequestError] = useState('');
  const [validationErrors, setValidationErrors] = useState<any[]>([]);
  const [previewData, setPreviewData] = useState<any>(null);

  // UI helpers
  const [showAllErrors, setShowAllErrors] = useState(false);
  const [showChecklist, setShowChecklist] = useState(false);
  const [matrixPage, setMatrixPage] = useState(0);
  const rowsPerPage = 10;

  const fileInputRef = useRef<HTMLInputElement>(null);
  const formTopRef = useRef<HTMLDivElement>(null);
  const errorsRef = useRef<HTMLDivElement>(null);
  const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

  // Tự động gợi ý tên file theo môn học
  useEffect(() => {
    if (subject && subject !== 'Toán') {
      const safeSub = subject.replace(/[^a-zA-Z0-9à-ỹÀ-Ỹ]/g, '_');
      setZipFileName(`De_Thi_${safeSub}.zip`);
      setExamFilePrefix(`De_${safeSub}_Ma_`);
      setExcelFileName(`Dap_an_${safeSub}.xlsx`);
    }
  }, [subject]);

  const getErrorBadge = (type: string) => {
    switch (type) {
      case 'TABLE_DETECTED':
        return { label: 'Bảng Table', color: 'bg-danger-100 text-danger-700 dark:bg-danger-900/80 dark:text-danger-200' };
      case 'NUMBERING_DETECTED':
        return { label: 'Numbering tự động', color: 'bg-notice-100 text-notice-800 dark:bg-notice-900/80 dark:text-notice-200' };
      case 'FLOATING_IMAGE':
        return { label: 'Ảnh trôi nổi', color: 'bg-accent-100 text-accent-800 dark:bg-accent-900/80 dark:text-accent-200' };
      case 'INVALID_QUESTION_KEYWORD':
        return { label: 'Sai từ khóa câu', color: 'bg-danger-100 text-danger-700 dark:bg-danger-900/80 dark:text-danger-200' };
      case 'INVALID_ANSWER_KEYWORD':
        return { label: 'Sai từ khóa đáp án', color: 'bg-danger-100 text-danger-700 dark:bg-danger-900/80 dark:text-danger-200' };
      case 'QUESTION_ANSWER_SAME_LINE':
        return { label: 'Dính câu & đáp án', color: 'bg-accent-100 text-accent-800 dark:bg-accent-900/80 dark:text-accent-200' };
      case 'STICKY_QUESTION':
        return { label: 'Dính 2 câu hỏi', color: 'bg-accent-100 text-accent-800 dark:bg-accent-900/80 dark:text-accent-200' };
      case 'PART3_ANSWER_TOO_LONG':
        return { label: 'Phần III > 4 ký tự', color: 'bg-danger-100 text-danger-700 dark:bg-danger-900/80 dark:text-danger-200' };
      case 'PART3_NOT_NUMBER':
        return { label: 'Phần III không phải số', color: 'bg-notice-100 text-notice-800 dark:bg-notice-900/80 dark:text-notice-200' };
      case 'NO_CORRECT_ANSWER':
        return { label: 'Thiếu đáp án đúng', color: 'bg-danger-100 text-danger-700 dark:bg-danger-900/80 dark:text-danger-200' };
      case 'NO_TF_MARKED':
        return { label: 'Chưa đánh dấu Đúng', color: 'bg-notice-100 text-notice-800 dark:bg-notice-900/80 dark:text-notice-200' };
      case 'UNRESOLVED_ANSWER':
        return { label: 'Đáp án bị ?', color: 'bg-danger-100 text-danger-700 dark:bg-danger-900/80 dark:text-danger-200' };
      default:
        return { label: 'Lỗi định dạng', color: 'bg-ink-100 text-ink-700 dark:bg-ink-800 dark:text-ink-300' };
    }
  };

  const scrollToFormTop = () => {
    if (formTopRef.current) {
      formTopRef.current.focus({ preventScroll: true });
      formTopRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleFilesProcess = (selectedFiles: FileList | File[]) => {
    const validFiles: File[] = [];
    Array.from(selectedFiles).forEach(f => {
      if (f.name.toLowerCase().endsWith('.docx')) {
        validFiles.push(f);
      } else {
        alert(`File ${f.name} bị từ chối vì không phải định dạng .docx`);
      }
    });

    if (validFiles.length > 0) {
      setFiles(prev => [...prev, ...validFiles]);
      setValidationErrors([]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      handleFilesProcess(e.target.files);
      e.target.value = '';
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (loadingState === 'none' && e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFilesProcess(e.dataTransfer.files);
    }
  };

  const removeFile = (indexToRemove: number) => {
    setFiles(files.filter((_, idx) => idx !== indexToRemove));
  };

  const goToStep2 = () => {
    if (files.length === 0) return;
    setStep(2);
    scrollToFormTop();
  };

  const handlePreview = async () => {
    if (files.length === 0) return;
    setRequestError('');
    setMatrixPage(0);
    setLoadingState('previewing');
    setValidationErrors([]);
    setPreviewData(null);

    const formData = new FormData();
    files.forEach(f => formData.append('files', f));
    formData.append('numExams', numExams.toString());
    formData.append('startCode', startCode.toString());
    formData.append('startQuestion', startQuestion.toString());
    formData.append('numberingMode', numberingMode);
    formData.append('p1StartQuestion', p1StartQuestion.toString());
    formData.append('p2StartQuestion', p2StartQuestion.toString());
    formData.append('p3StartQuestion', p3StartQuestion.toString());
    formData.append('p4StartQuestion', p4StartQuestion.toString());
    formData.append('selectedParts', JSON.stringify(selectedParts));
    formData.append('questionPrefixFormat', questionPrefixFormat);
    formData.append('p1QuestionFormat', showAdvancedPrefix ? p1QuestionFormat : questionPrefixFormat);
    formData.append('p2QuestionFormat', showAdvancedPrefix ? p2QuestionFormat : questionPrefixFormat);
    formData.append('p3QuestionFormat', showAdvancedPrefix ? p3QuestionFormat : questionPrefixFormat);
    formData.append('p4QuestionFormat', showAdvancedPrefix ? p4QuestionFormat : questionPrefixFormat);
    formData.append('answerLabelFormat', answerLabelFormat);

    try {
      const response = await fetch(`${apiUrl}/api/v1/exams/preview`, {
        method: 'POST',
        body: formData,
      });
      if (!response.ok) throw new Error('Có lỗi xảy ra khi kết nối máy chủ');
      const data = await response.json();
      if (!data.success) {
        setValidationErrors(data.errors || []);
        setTimeout(() => {
          errorsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }, 100);
      } else {
        if (!data.mixSeed) throw new Error('Máy chủ chưa hỗ trợ xuất theo lượt xem trước. Vui lòng cập nhật máy chủ.');
        setPreviewData(data);
        setStep(3);
        scrollToFormTop();
      }
    } catch (error: any) {
      setRequestError(error.message);
    } finally {
      setLoadingState('none');
    }
  };

  const handleDownloadZip = async () => {
    if (files.length === 0) return;
    if (!previewData?.mixSeed) return;
    setRequestError('');
    setLoadingState('downloading');

    const formData = new FormData();
    files.forEach(f => formData.append('files', f));
    formData.append('numExams', numExams.toString());
    formData.append('startCode', startCode.toString());
    formData.append('startQuestion', startQuestion.toString());
    formData.append('numberingMode', numberingMode);
    formData.append('p1StartQuestion', p1StartQuestion.toString());
    formData.append('p2StartQuestion', p2StartQuestion.toString());
    formData.append('p3StartQuestion', p3StartQuestion.toString());
    formData.append('p4StartQuestion', p4StartQuestion.toString());
    formData.append('selectedParts', JSON.stringify(selectedParts));
    formData.append('mixSeed', previewData.mixSeed);
    formData.append('useHeader', useHeader.toString());
    formData.append('useFooter', useFooter.toString());
    formData.append('department', department);
    formData.append('school', school);
    formData.append('examName', examName);
    formData.append('schoolYear', schoolYear);
    formData.append('subject', subject);
    formData.append('duration', duration);
    formData.append('questionPrefixFormat', questionPrefixFormat);
    formData.append('p1QuestionFormat', showAdvancedPrefix ? p1QuestionFormat : questionPrefixFormat);
    formData.append('p2QuestionFormat', showAdvancedPrefix ? p2QuestionFormat : questionPrefixFormat);
    formData.append('p3QuestionFormat', showAdvancedPrefix ? p3QuestionFormat : questionPrefixFormat);
    formData.append('p4QuestionFormat', showAdvancedPrefix ? p4QuestionFormat : questionPrefixFormat);
    formData.append('answerLabelFormat', answerLabelFormat);
    formData.append('zipFileName', zipFileName || 'Bo_De_Thi.zip');
    formData.append('examFilePrefix', examFilePrefix || 'Ma_de_');
    formData.append('excelFileName', excelFileName || 'Dap_an_excel.xlsx');

    try {
      const response = await fetch(`${apiUrl}/api/v1/exams/mix-multi`, {
        method: 'POST',
        body: formData,
      });
      if (!response.ok) {
        const errText = await response.text();
        throw new Error(errText || 'Định dạng file chưa chuẩn hoặc phát hiện lỗi đáp án!');
      }

      const blob = await response.blob();
      const downloadUrl = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = downloadUrl;
      const downloadName = zipFileName ? (zipFileName.endsWith('.zip') ? zipFileName : `${zipFileName}.zip`) : 'Bo_De_Thi.zip';
      a.download = downloadName;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(downloadUrl);
    } catch (error: any) {
      setRequestError(error.message);
    } finally {
      setLoadingState('none');
    }
  };

  const exportNameOptions = (
    <details className="exam-options">
      <summary>Tên tệp xuất Word, Excel và ZIP</summary>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="space-y-1">
          <label htmlFor="zipFileName" className="block text-[11px] font-bold text-ink-500 uppercase tracking-wider">
            Tên gói nén ZIP (.zip)
          </label>
          <input id="zipFileName"
            type="text"
            value={zipFileName}
            onChange={(e) => setZipFileName(e.target.value)}
            placeholder="Bo_De_Thi.zip"
            className="w-full bg-white dark:bg-ink-900 border border-ink-200 dark:border-ink-700 rounded-xl px-3.5 py-2 text-xs font-semibold text-ink-900 dark:text-white outline-none focus:border-accent-500 focus:ring-1 focus:ring-accent-500 transition-all font-mono"
          />
        </div>

        <div className="space-y-1">
          <label htmlFor="examFilePrefix" className="block text-[11px] font-bold text-ink-500 uppercase tracking-wider">
            Tiền tố file đề Word (.docx)
          </label>
          <input id="examFilePrefix"
            type="text"
            value={examFilePrefix}
            onChange={(e) => setExamFilePrefix(e.target.value)}
            placeholder="Ma_de_"
            className="w-full bg-white dark:bg-ink-900 border border-ink-200 dark:border-ink-700 rounded-xl px-3.5 py-2 text-xs font-semibold text-ink-900 dark:text-white outline-none focus:border-accent-500 focus:ring-1 focus:ring-accent-500 transition-all font-mono"
          />
          <span className="text-[10px] text-ink-400 block">&rarr; {examFilePrefix}{startCode}.docx</span>
        </div>

        <div className="space-y-1">
          <label htmlFor="excelFileName" className="block text-[11px] font-bold text-ink-500 uppercase tracking-wider">
            Tên file Excel ma trận (.xlsx)
          </label>
          <input id="excelFileName"
            type="text"
            value={excelFileName}
            onChange={(e) => setExcelFileName(e.target.value)}
            placeholder="Dap_an_excel.xlsx"
            className="w-full bg-white dark:bg-ink-900 border border-ink-200 dark:border-ink-700 rounded-xl px-3.5 py-2 text-xs font-semibold text-ink-900 dark:text-white outline-none focus:border-accent-500 focus:ring-1 focus:ring-accent-500 transition-all font-mono"
          />
        </div>
      </div>
    </details>
  );

  return (
    <div className="flex-1 py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
      {/* OVERLAY LOADER */}
      {loadingState !== 'none' && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-ink-900/50 backdrop-blur-sm transition-opacity">
          <div className="bg-white dark:bg-ink-900 p-8 rounded-lg shadow-2xl border border-ink-200 dark:border-ink-800 flex flex-col items-center max-w-sm w-full mx-4 animate-in fade-in zoom-in-95 duration-200">
            <Loader2 className="animate-spin h-12 w-12 text-accent-600 dark:text-accent-400 mb-4" />
            <h3 className="text-xl font-bold text-ink-900 dark:text-white text-center">
              {loadingState === 'previewing' ? 'Đang phân tích cấu trúc...' : 'Đang xuất bản file ZIP...'}
            </h3>
            <p className="text-ink-500 dark:text-ink-400 mt-2 text-sm text-center">
              Vui lòng giữ kết nối và không đóng trang.
            </p>
          </div>
        </div>
      )}

      <div className="max-w-4xl mx-auto scroll-mt-20" tabIndex={-1} ref={formTopRef}>
        {/* BREADCRUMB & HEADER */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-ink-500 dark:text-ink-400 mb-1">
              <Link href="/" className="hover:text-accent-600 dark:hover:text-accent-400 transition-colors">
                Trang chủ
              </Link>
              <span>/</span>
              <span className="text-ink-800 dark:text-ink-200 font-bold">Không gian trộn đề</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-ink-900 dark:text-white tracking-tight">
              Trộn đề từ Word
            </h1>
          </div>

          <Link
            href="/docs"
            className="inline-flex items-center gap-2 self-start sm:self-auto px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-ink-100 hover:bg-ink-200/80 dark:bg-ink-800 dark:hover:bg-ink-700 border border-ink-200 dark:border-ink-700 text-ink-800 dark:text-ink-200 transition-all shadow-xs"
          >
            <BookOpen className="w-4 h-4 text-accent-600 dark:text-accent-400" />
            <span>Quy chuẩn &amp; Hướng dẫn</span>
          </Link>
        </div>

        {/* STEP PROGRESS INDICATOR */}
        <div className="mb-8 grid grid-cols-3 gap-2 sm:gap-3 p-1.5 rounded-lg bg-ink-200/70 dark:bg-ink-800/60 border border-ink-200 dark:border-ink-800">
          <button
            aria-current={step === 1 ? 'step' : undefined}
            onClick={() => { setPreviewData(null); setRequestError(''); setStep(1); scrollToFormTop(); }}
            className={`flex items-center justify-center gap-1.5 sm:gap-2 py-2.5 px-2 sm:px-4 rounded-xl text-xs sm:text-sm font-bold transition-all ${
              step === 1
                ? 'bg-white dark:bg-ink-900 text-accent-600 dark:text-accent-400 shadow-sm'
                : 'text-ink-600 dark:text-ink-400 hover:text-ink-900 dark:hover:text-white'
            }`}
          >
            <UploadCloud className="w-4 h-4 shrink-0" />
            <span className="hidden sm:inline">1. Nạp đề gốc</span>
            <span className="sm:hidden">1. Nạp file</span>
          </button>

          <button
            aria-current={step === 2 ? 'step' : undefined}
            disabled={files.length === 0}
            onClick={() => { if (files.length > 0) { setPreviewData(null); setRequestError(''); setStep(2); scrollToFormTop(); } }}
            className={`flex items-center justify-center gap-1.5 sm:gap-2 py-2.5 px-2 sm:px-4 rounded-xl text-xs sm:text-sm font-bold transition-all ${
              step === 2
                ? 'bg-white dark:bg-ink-900 text-accent-600 dark:text-accent-400 shadow-sm'
                : files.length > 0
                ? 'text-ink-600 dark:text-ink-400 hover:text-ink-900 dark:hover:text-white'
                : 'opacity-40 cursor-not-allowed text-ink-400 dark:text-ink-600'
            }`}
          >
            <SlidersHorizontal className="w-4 h-4 shrink-0" />
            <span className="hidden sm:inline">2. Cấu hình mã đề</span>
            <span className="sm:hidden">2. Cấu hình</span>
          </button>

          <button
            aria-current={step === 3 ? 'step' : undefined}
            disabled={!previewData}
            onClick={() => { if (previewData) { setStep(3); scrollToFormTop(); } }}
            className={`flex items-center justify-center gap-1.5 sm:gap-2 py-2.5 px-2 sm:px-4 rounded-xl text-xs sm:text-sm font-bold transition-all ${
              step === 3
                ? 'bg-white dark:bg-ink-900 text-accent-600 dark:text-accent-400 shadow-sm'
                : previewData
                ? 'text-ink-600 dark:text-ink-400 hover:text-ink-900 dark:hover:text-white'
                : 'opacity-40 cursor-not-allowed text-ink-400 dark:text-ink-600'
            }`}
          >
            <FileSpreadsheet className="w-4 h-4 shrink-0" />
            <span className="hidden sm:inline">3. Ma trận &amp; ZIP</span>
            <span className="sm:hidden">3. Kết quả</span>
          </button>
        </div>

        {/* WORKSPACE CARD */}
        <div className="bg-white dark:bg-ink-900 p-6 sm:p-8 rounded-lg shadow-xl border border-ink-200/80 dark:border-ink-800 transition-colors">
          
          {/* BƯỚC 1: NẠP FILE ĐỀ THI WORD */}
          {step === 1 && (
            <div className="space-y-6 animate-fade-in-up">
              <div>
                <h3 className="text-lg font-bold text-ink-900 dark:text-white mb-1 flex items-center gap-2">
                  <UploadCloud className="w-5 h-5 text-accent-600 dark:text-accent-400" />
                  <span>Bước 1. Chọn tệp đề gốc</span>
                </h3>
                <p className="text-xs sm:text-sm text-ink-600 dark:text-ink-400">
                  Chọn một hoặc nhiều tệp .docx. Kiểm tra tên tệp bên dưới trước khi sang bước cấu hình.
                </p>
              </div>

              {/* DROPZONE */}
              <div
                onDragOver={handleDragOver}
                onDrop={handleDrop}
                className={`flex flex-col items-center justify-center p-8 sm:p-12 border-2 border-dashed rounded-lg transition-all duration-200 ${
                  files.length > 0
                    ? 'border-accent-400 dark:border-accent-600 bg-accent-50/40 dark:bg-accent-950/20 hover:bg-accent-50/60 dark:hover:bg-accent-950/30'
                    : 'border-ink-300 dark:border-ink-700 hover:border-accent-500 dark:hover:border-accent-500 bg-ink-50/50 dark:bg-ink-800/30 hover:bg-ink-50 dark:hover:bg-ink-800/50'
                }`}
              >
                {files.length > 0 ? (
                  <div className="w-full max-w-lg flex flex-col items-center">
                    <div className="bg-positive-100 dark:bg-positive-950/80 p-3 rounded-lg mb-3 text-positive-600 dark:text-positive-400">
                      <CheckCircle2 className="h-8 w-8" />
                    </div>
                    <span className="font-extrabold text-ink-900 dark:text-white text-lg mb-1">
                      Đã chọn {files.length} tệp đề gốc
                    </span>
                    <span className="text-xs text-ink-500 dark:text-ink-400 mb-4">
                      Kiểm tra danh sách hoặc chọn thêm tệp.
                    </span>

                    <div className="w-full max-h-56 overflow-y-auto space-y-2 mb-4 px-1 custom-scrollbar">
                      {files.map((f, i) => (
                        <div
                          key={i}
                          className="flex justify-between items-center bg-white dark:bg-ink-800 border border-ink-200 dark:border-ink-700/80 p-3 rounded-xl shadow-xs"
                        >
                          <div className="flex items-center truncate mr-3">
                            <span className="bg-ink-100 dark:bg-ink-700 text-ink-600 dark:text-ink-300 font-mono text-xs px-2 py-0.5 rounded-md mr-2.5 font-bold">
                              #{i + 1}
                            </span>
                            <span className="font-medium text-ink-800 dark:text-ink-200 text-sm truncate">
                              {f.name}
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              removeFile(i);
                            }}
                            aria-label={`Xóa ${f.name}`}
                            className="text-ink-400 hover:text-danger-600 hover:bg-danger-50 dark:hover:bg-danger-950/50 p-1.5 rounded-lg transition-colors"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>


                  </div>
                ) : (
                  <div className="flex flex-col items-center text-center">
                    <div className="bg-accent-50 dark:bg-accent-950/70 p-4 rounded-lg mb-4 text-accent-600 dark:text-accent-400">
                      <UploadCloud className="h-10 w-10" />
                    </div>
                    <h4 className="text-base sm:text-lg font-bold text-ink-900 dark:text-white mb-1">
                      Kéo thả đề Word vào đây
                    </h4>
                    <p className="text-ink-500 dark:text-ink-400 text-xs sm:text-sm">
                      Chỉ chấp nhận định dạng .docx • Hỗ trợ chọn cùng lúc nhiều đề gốc
                    </p>
                  </div>
                )}
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="mt-3 rounded-md bg-action px-4 py-2 font-semibold text-action-foreground hover:bg-action-hover focus-visible:outline-2 focus-visible:outline-offset-4"
                >
                  {files.length ? 'Chọn thêm tệp Word' : 'Chọn tệp Word'}
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".docx"
                  multiple
                  className="hidden"
                  onChange={handleFileChange}
                />
              </div>

              {/* CHECKLIST 8 LỖI THƯỜNG GẶP */}
              <div className="border border-ink-200 dark:border-ink-800 rounded-lg overflow-hidden transition-all">
                <button
                  type="button"
                  onClick={() => setShowChecklist(!showChecklist)}
                  className="w-full p-4 bg-ink-50/80 dark:bg-ink-800/40 flex items-center justify-between text-left hover:bg-ink-100 dark:hover:bg-ink-800 transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-accent-600 dark:text-accent-400" />
                    <span className="text-xs sm:text-sm font-bold text-ink-800 dark:text-ink-200">
                      Kiểm tra định dạng đề Word trước khi trộn
                    </span>
                  </div>
                  {showChecklist ? <ChevronUp className="w-4 h-4 text-ink-500" /> : <ChevronDown className="w-4 h-4 text-ink-500" />}
                </button>
                {showChecklist && (
                  <div className="p-4 sm:p-5 bg-white dark:bg-ink-900 border-t border-ink-200 dark:border-ink-800 space-y-2.5 text-xs text-ink-600 dark:text-ink-300">
                    <div className="flex items-start gap-2">
                      <span className="font-bold text-accent-600 dark:text-accent-400 shrink-0">1. Xóa đầu/cuối:</span>
                      <span>Xóa tiêu đề Sở/Trường và chữ ký giáo viên ở cuối đề thi trước khi nạp file.</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="font-bold text-accent-600 dark:text-accent-400 shrink-0">2. Không dùng Bảng:</span>
                      <span>Không để câu hỏi hoặc đáp án trong Table hoặc Textbox (thuật toán tự động canh dòng Smart Layout).</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="font-bold text-accent-600 dark:text-accent-400 shrink-0">3. Từ khóa câu &amp; đáp án:</span>
                      <span>Bắt đầu bằng <code>Câu 1.</code> (có dấu . hoặc : liền sau), các đáp án <code>A. B. C. D.</code> (có dấu . liền sau).</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="font-bold text-accent-600 dark:text-accent-400 shrink-0">4. Xuống dòng (Enter):</span>
                      <span>Enter xuống dòng trước khi gõ các đáp án A., và Enter sau đáp án D trước khi gõ câu hỏi tiếp theo.</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="font-bold text-accent-600 dark:text-accent-400 shrink-0">5. Tắt Auto-Numbering:</span>
                      <span>Bôi đen đề thi, tắt tính năng Numbering tự động của Word (chọn None) và gõ tay A., B., C., D.</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="font-bold text-accent-600 dark:text-accent-400 shrink-0">6. Đúng / Sai (Phần II):</span>
                      <span>Bắt buộc 4 ý <code>a) b) c) d)</code> (dấu ngoặc đơn), gạch chân (Ctrl+U) ý Đúng.</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="font-bold text-accent-600 dark:text-accent-400 shrink-0">7. Trả lời ngắn (Phần III):</span>
                      <span>Đặt sau <code>A.</code>, nội dung là <strong>số có độ dài không quá 4 ký tự</strong> (VD: A. 12 hoặc A. 12,5).</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="font-bold text-accent-600 dark:text-accent-400 shrink-0">8. Ảnh Inline With Text:</span>
                      <span>Hình ảnh phải chuyển sang chế độ "In Line with Text" để không bị xô lệch khi hoán vị.</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="font-bold text-notice-600 dark:text-notice-400 shrink-0">9. Tự luận (Phần IV):</span>
                      <span>Bắt đầu bằng <code>Câu 1.</code>, <code>Bài 1.</code> (kể cả có thang điểm <code>Câu 1 (2,0 điểm):</code>), các ý con dạng <code>1. 2.</code> hoặc <code>a. b.</code></span>
                    </div>
                  </div>
                )}
              </div>

              {/* ACTION: NEXT TO STEP 2 */}
              <div className="pt-2 flex justify-end">
                <button
                  type="button"
                  onClick={goToStep2}
                  disabled={files.length === 0}
                  className={`w-full sm:w-auto flex items-center justify-center gap-2 py-3.5 px-8 rounded-md font-bold text-sm sm:text-base transition-all ${
                    files.length === 0
                      ? 'bg-ink-300 dark:bg-ink-800 text-ink-500 dark:text-ink-600 cursor-not-allowed shadow-none'
                      : 'bg-action hover:bg-action-hover text-action-foreground hover:-translate-y-0.5 active:scale-[0.99]'
                  }`}
                >
                  <span>Tiếp tục: Cấu hình thông số</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* BƯỚC 2: CẤU HÌNH ĐỀ THI & ĐỒNG BỘ ĐỊNH DẠNG */}
          {step === 2 && (
            <div className="space-y-8 animate-fade-in-up">
              <div>
                <h3 className="text-lg font-bold text-ink-900 dark:text-white mb-1 flex items-center gap-2">
                  <SlidersHorizontal className="w-5 h-5 text-accent-600 dark:text-accent-400" />
                  <span>Bước 2. Cấu hình mã đề</span>
                </h3>
                <p className="break-all text-sm text-ink-600 dark:text-ink-400">
                  Tệp đã chọn: {files.map(file => file.name).join(', ')}
                </p>
              </div>

              {/* THÔNG SỐ HOÁN VỊ */}
              <div className="p-5 sm:p-6 rounded-lg bg-ink-50/70 dark:bg-ink-800/40 border border-ink-200 dark:border-ink-800 space-y-4">
                <h4 className="text-sm font-bold text-ink-900 dark:text-white flex items-center gap-2">
                  <Settings2 className="w-4 h-4 text-accent-600 dark:text-accent-400" />
                  <span>Thông số sinh mã đề</span>
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label htmlFor="numExams" className="block text-xs font-bold uppercase tracking-wider text-ink-600 dark:text-ink-400">
                      Số mã đề
                    </label>
                    <input id="numExams"
                      type="number"
                      min="1"
                      max="24"
                      value={numExams}
                      onChange={(e) => setNumExams(parseInt(e.target.value) || 1)}
                      className="w-full bg-white dark:bg-ink-900 border border-ink-200 dark:border-ink-700 rounded-xl px-4 py-2.5 text-ink-900 dark:text-white font-semibold text-sm focus:ring-2 focus:ring-accent-500 focus:border-accent-500 outline-none transition-all"
                    />
                    <div className="flex gap-1.5 pt-1">
                      {[2, 4, 8, 12].map(n => (
                        <button
                          key={n}
                          type="button"
                          onClick={() => setNumExams(n)}
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-md border transition-colors ${
                            numExams === n
                              ? 'bg-accent-600 text-white border-accent-600'
                              : 'bg-white dark:bg-ink-800 text-ink-600 dark:text-ink-400 border-ink-200 dark:border-ink-700 hover:border-accent-400'
                          }`}
                        >
                          {n} đề
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="startCode" className="block text-xs font-bold uppercase tracking-wider text-ink-600 dark:text-ink-400">
                      Mã bắt đầu
                    </label>
                    <input id="startCode"
                      type="number"
                      min="1"
                      value={startCode}
                      onChange={(e) => setStartCode(parseInt(e.target.value) || 101)}
                      className="w-full bg-white dark:bg-ink-900 border border-ink-200 dark:border-ink-700 rounded-xl px-4 py-2.5 text-ink-900 dark:text-white font-semibold text-sm focus:ring-2 focus:ring-accent-500 focus:border-accent-500 outline-none transition-all"
                    />
                    <span className="text-[11px] text-ink-400 block pt-1">Dải mã đề: {startCode}–{startCode + numExams - 1}</span>
                  </div>
                </div>
              </div>

              {/* CẤU TRÚC ĐỀ THI (CHỌN CÁC PHẦN) */}
              <div className="p-5 sm:p-6 rounded-lg bg-ink-50/70 dark:bg-ink-800/40 border border-ink-200 dark:border-ink-800 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <h4 className="text-sm font-bold text-ink-900 dark:text-white flex items-center gap-2">
                    <CheckSquare className="w-4 h-4 text-accent-600 dark:text-accent-400" />
                    <span>Cấu trúc đề thi (Chọn các phần có trong đề)</span>
                  </h4>
                  <span className="text-xs text-ink-500">Chỉ chọn các phần có trong đề gốc. Các ô đánh số riêng sẽ hiện theo lựa chọn này.</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {[
                    { id: 1, name: 'Phần I', label: 'Trắc nghiệm 4 lựa chọn', desc: '4 phương án A, B, C, D' },
                    { id: 2, name: 'Phần II', label: 'Trắc nghiệm Đúng / Sai', desc: '4 ý con a), b), c), d)' },
                    { id: 3, name: 'Phần III', label: 'Trả lời ngắn (Điền số)', desc: 'Đáp án số tối đa 4 ký tự' },
                    { id: 4, name: 'Phần IV', label: 'Tự luận', desc: 'Barem điểm chi tiết' },
                  ].map(p => {
                    const isChecked = selectedParts.includes(p.id);
                    return (
                      <button
                        type="button"
                        aria-pressed={isChecked}
                        key={p.id}
                        onClick={() => togglePart(p.id)}
                        className={`p-3.5 rounded-xl border cursor-pointer transition-all flex flex-col justify-between ${
                          isChecked
                            ? 'bg-accent-50/80 dark:bg-accent-950/40 border-accent-500 text-accent-950 dark:text-accent-100 shadow-xs'
                            : 'bg-white dark:bg-ink-900 border-ink-200 dark:border-ink-700 text-ink-400 dark:text-ink-500 hover:border-ink-300'
                        }`}
                      >
                        <span className="flex items-center justify-between mb-1.5">
                          <span className={`text-xs font-extrabold uppercase tracking-wider ${isChecked ? 'text-accent-700 dark:text-accent-300' : 'text-ink-400'}`}>
                            {p.name}
                          </span>
                          <span className={`w-4 h-4 rounded flex items-center justify-center border transition-colors ${
                            isChecked ? 'bg-accent-600 border-accent-600 text-white' : 'border-ink-300 dark:border-ink-600 bg-white dark:bg-ink-800'
                          }`}>
                            {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                          </span>
                        </span>
                        <span className="font-bold text-xs leading-snug">{p.label}</span>
                        <span className="text-[10px] text-ink-500 dark:text-ink-400 mt-1">{p.desc}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <details className="exam-options">
                <summary>Đánh số câu hỏi</summary>
                {/* QUY TẮC ĐÁNH SỐ CÂU HỎI */}
                <div className="p-5 sm:p-6 rounded-lg bg-ink-50/70 dark:bg-ink-800/40 border border-ink-200 dark:border-ink-800 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <h4 className="text-sm font-bold text-ink-900 dark:text-white flex items-center gap-2">
                      <ListOrdered className="w-4 h-4 text-accent-600 dark:text-accent-400" />
                      <span>Quy tắc Đánh số Câu hỏi trong Đề thi</span>
                    </h4>
                    <span className="text-xs text-ink-500">Chọn đánh số nối tiếp liên tục hoặc độc lập từng phần</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div
                      onClick={() => setNumberingMode('continuous')}
                      className={`p-4 rounded-xl border cursor-pointer transition-all ${
                        numberingMode === 'continuous'
                          ? 'bg-accent-50/80 dark:bg-accent-950/40 border-accent-500 text-accent-950 dark:text-accent-100 shadow-xs'
                          : 'bg-white dark:bg-ink-900 border-ink-200 dark:border-ink-700 text-ink-700 dark:text-ink-300 hover:border-ink-300'
                      }`}
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <input
                          type="radio"
                          name="numberingMode"
                          aria-label="Đánh số nối tiếp toàn bài"
                          checked={numberingMode === 'continuous'}
                          onChange={() => setNumberingMode('continuous')}
                          className="text-accent-600 focus:ring-accent-500 h-4 w-4"
                        />
                        <span className="font-bold text-xs sm:text-sm">Đánh số nối tiếp toàn bài</span>
                      </div>
                      <p className="text-[11px] text-ink-500 dark:text-ink-400 pl-6 leading-relaxed">
                        Các phần đánh số liên tục từ câu đầu đến câu cuối (ví dụ: Phần I từ 1-12, Phần II nối tiếp từ 13-16...).
                      </p>
                    </div>

                    <div
                      onClick={() => setNumberingMode('per_part')}
                      className={`p-4 rounded-xl border cursor-pointer transition-all ${
                        numberingMode === 'per_part'
                          ? 'bg-accent-50/80 dark:bg-accent-950/40 border-accent-500 text-accent-950 dark:text-accent-100 shadow-xs'
                          : 'bg-white dark:bg-ink-900 border-ink-200 dark:border-ink-700 text-ink-700 dark:text-ink-300 hover:border-ink-300'
                      }`}
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <input
                          type="radio"
                          name="numberingMode"
                          aria-label="Đánh số riêng lẻ cho từng phần"
                          checked={numberingMode === 'per_part'}
                          onChange={() => setNumberingMode('per_part')}
                          className="text-accent-600 focus:ring-accent-500 h-4 w-4"
                        />
                        <span className="font-bold text-xs sm:text-sm">Đánh số riêng lẻ cho từng phần</span>
                      </div>
                      <p className="text-[11px] text-ink-500 dark:text-ink-400 pl-6 leading-relaxed">
                        Mỗi phần bắt đầu đánh số lại độc lập (ví dụ: Phần I từ Câu 1, Phần II từ Câu 1, Phần III từ Câu 1...).
                      </p>
                    </div>
                  </div>

                  {/* CHI TIẾT SỐ BẮT ĐẦU */}
                  {numberingMode === 'continuous' ? (
                    <div className="bg-white dark:bg-ink-900 p-4 rounded-xl border border-ink-200 dark:border-ink-700 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                      <div>
                        <label htmlFor="startQuestion" className="block text-xs font-bold text-ink-700 dark:text-ink-300">
                          Toàn bài bắt đầu từ câu số:
                        </label>
                        <span className="text-[11px] text-ink-400">Mặc định: Câu 1</span>
                      </div>
                      <input id="startQuestion"
                        type="number"
                        min="1"
                        value={startQuestion}
                        onChange={(e) => setStartQuestion(parseInt(e.target.value) || 1)}
                        className="w-full sm:w-32 bg-ink-50 dark:bg-ink-800 border border-ink-200 dark:border-ink-700 rounded-lg px-3 py-2 text-sm font-bold text-ink-900 dark:text-white outline-none focus:ring-2 focus:ring-accent-500"
                      />
                    </div>
                  ) : (
                    <div className="bg-white dark:bg-ink-900 p-4 rounded-xl border border-ink-200 dark:border-ink-700 space-y-3">
                      <div className="text-xs font-bold text-ink-700 dark:text-ink-300">
                        Số câu bắt đầu cho từng phần đã chọn:
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        {selectedParts.includes(1) && (
                          <div className="space-y-1">
                            <label htmlFor="p1StartQuestion" className="text-[11px] font-bold text-accent-600 dark:text-accent-400 uppercase">Phần I bắt đầu từ:</label>
                            <input id="p1StartQuestion"
                              type="number"
                              min="1"
                              value={p1StartQuestion}
                              onChange={(e) => setP1StartQuestion(parseInt(e.target.value) || 1)}
                              className="w-full bg-ink-50 dark:bg-ink-800 border border-ink-200 dark:border-ink-700 rounded-lg px-3 py-2 text-xs font-bold outline-none"
                            />
                          </div>
                        )}
                        {selectedParts.includes(2) && (
                          <div className="space-y-1">
                            <label htmlFor="p2StartQuestion" className="text-[11px] font-bold text-positive-600 dark:text-positive-400 uppercase">Phần II bắt đầu từ:</label>
                            <input id="p2StartQuestion"
                              type="number"
                              min="1"
                              value={p2StartQuestion}
                              onChange={(e) => setP2StartQuestion(parseInt(e.target.value) || 1)}
                              className="w-full bg-ink-50 dark:bg-ink-800 border border-ink-200 dark:border-ink-700 rounded-lg px-3 py-2 text-xs font-bold outline-none"
                            />
                          </div>
                        )}
                        {selectedParts.includes(3) && (
                          <div className="space-y-1">
                            <label htmlFor="p3StartQuestion" className="text-[11px] font-bold text-accent-600 dark:text-accent-400 uppercase">Phần III bắt đầu từ:</label>
                            <input id="p3StartQuestion"
                              type="number"
                              min="1"
                              value={p3StartQuestion}
                              onChange={(e) => setP3StartQuestion(parseInt(e.target.value) || 1)}
                              className="w-full bg-ink-50 dark:bg-ink-800 border border-ink-200 dark:border-ink-700 rounded-lg px-3 py-2 text-xs font-bold outline-none"
                            />
                          </div>
                        )}
                        {selectedParts.includes(4) && (
                          <div className="space-y-1">
                            <label htmlFor="p4StartQuestion" className="text-[11px] font-bold text-notice-600 dark:text-notice-400 uppercase">Phần IV bắt đầu từ:</label>
                            <input id="p4StartQuestion"
                              type="number"
                              min="1"
                              value={p4StartQuestion}
                              onChange={(e) => setP4StartQuestion(parseInt(e.target.value) || 1)}
                              className="w-full bg-ink-50 dark:bg-ink-800 border border-ink-200 dark:border-ink-700 rounded-lg px-3 py-2 text-xs font-bold outline-none"
                            />
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>

              </details>

              <details className="exam-options">
                <summary>Định dạng câu hỏi và nhãn đáp án</summary>
                {/* TÙY CHỌN ĐỒNG BỘ ĐỊNH DẠNG CÂU & ĐÁP ÁN */}
                <div className="p-5 sm:p-6 rounded-lg bg-ink-50/70 dark:bg-ink-800/40 border border-ink-200 dark:border-ink-800 space-y-5">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-bold text-ink-900 dark:text-white flex items-center gap-2">
                      <Type className="w-4 h-4 text-accent-600 dark:text-accent-400" />
                      <span>Tùy chọn Đồng bộ Định dạng Ký hiệu</span>
                    </h4>
                    <button
                      type="button"
                      onClick={() => setShowAdvancedPrefix(!showAdvancedPrefix)}
                      className="text-xs text-accent-600 dark:text-accent-400 font-bold hover:underline"
                    >
                      {showAdvancedPrefix ? 'Đồng bộ chung tất cả' : 'Tùy chỉnh riêng từng phần'}
                    </button>
                  </div>

                  {/* Định dạng tiền tố câu */}
                  <div className="space-y-2">
                    <label className="block text-xs font-bold text-ink-700 dark:text-ink-300">
                      Định dạng số câu trong đề thi con:
                    </label>
                    {!showAdvancedPrefix ? (
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {[
                          { id: 'dot', label: 'Dấu chấm (Câu 1.)', desc: 'Chuẩn quy định Bộ GD&ĐT 2025' },
                          { id: 'colon', label: 'Dấu hai chấm (Câu 1:)', desc: 'Phổ biến nhiều trường THPT' },
                          { id: 'keep', label: 'Giữ nguyên đề gốc', desc: 'Không thay đổi ký hiệu gốc' },
                        ].map(opt => (
                          <div
                            key={opt.id}
                            onClick={() => setQuestionPrefixFormat(opt.id as any)}
                            className={`p-3 rounded-xl border cursor-pointer transition-all ${
                              questionPrefixFormat === opt.id
                                ? 'bg-accent-50/80 dark:bg-accent-950/40 border-accent-500 text-accent-900 dark:text-accent-200'
                                : 'bg-white dark:bg-ink-900 border-ink-200 dark:border-ink-700 text-ink-700 dark:text-ink-300 hover:border-ink-300'
                            }`}
                          >
                            <div className="font-bold text-xs">{opt.label}</div>
                            <div className="text-[10px] text-ink-500 dark:text-ink-400 mt-0.5">{opt.desc}</div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-white dark:bg-ink-900 p-4 rounded-xl border border-ink-200 dark:border-ink-700">
                        {[
                          { id: 1, title: 'Phần I', val: p1QuestionFormat, setter: setP1QuestionFormat },
                          { id: 2, title: 'Phần II', val: p2QuestionFormat, setter: setP2QuestionFormat },
                          { id: 3, title: 'Phần III', val: p3QuestionFormat, setter: setP3QuestionFormat },
                          { id: 4, title: 'Phần IV', val: p4QuestionFormat, setter: setP4QuestionFormat },
                        ].filter(p => selectedParts.includes(p.id)).map(p => (
                          <div key={p.id} className="space-y-1">
                            <label className="text-[11px] font-bold text-ink-500 uppercase">{p.title}</label>
                            <select
                              value={p.val}
                              onChange={(e) => p.setter(e.target.value as any)}
                              className="w-full bg-ink-50 dark:bg-ink-800 border border-ink-200 dark:border-ink-700 rounded-lg p-2 text-xs font-semibold outline-none"
                            >
                              <option value="dot">Câu X.</option>
                              <option value="colon">Câu X:</option>
                              <option value="keep">Giữ gốc</option>
                            </select>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Định dạng nhãn chữ cái đáp án */}
                  <div className="space-y-2 pt-2 border-t border-ink-200/80 dark:border-ink-700/80">
                    <label className="block text-xs font-bold text-ink-700 dark:text-ink-300">
                      Định dạng chữ cái phương án đáp án (A. B. C. D. / a) b) c) d)):
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {[
                        { id: 'bold_all', label: 'In đậm toàn bộ', example: 'A. B. C. D. / a) b) c) d)', desc: 'Rõ nét, dễ đọc nhất' },
                        { id: 'bold_char', label: 'Chỉ đậm chữ cái', example: 'A. B. C. D.', desc: 'Dấu chấm không đậm' },
                        { id: 'regular', label: 'In thường không đậm', example: 'A. B. C. D.', desc: 'Chữ mảnh thanh lịch' },
                      ].map(opt => (
                        <div
                          key={opt.id}
                          onClick={() => setAnswerLabelFormat(opt.id as any)}
                          className={`p-3 rounded-xl border cursor-pointer transition-all ${
                            answerLabelFormat === opt.id
                              ? 'bg-accent-50/80 dark:bg-accent-950/40 border-accent-500 text-accent-900 dark:text-accent-200'
                              : 'bg-white dark:bg-ink-900 border-ink-200 dark:border-ink-700 text-ink-700 dark:text-ink-300 hover:border-ink-300'
                          }`}
                        >
                          <div className="font-bold text-xs">{opt.label}</div>
                          <div className="text-[11px] font-mono text-accent-600 dark:text-accent-400 my-0.5">{opt.example}</div>
                          <div className="text-[10px] text-ink-500 dark:text-ink-400">{opt.desc}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

              </details>

              <details className="exam-options">
                <summary>Đầu trang và chân trang khi in</summary>
                {/* TÙY CHỌN TIÊU ĐỀ HEADER & FOOTER (MẶC ĐỊNH LÀ TẮT) */}
                <div className="border border-ink-200 dark:border-ink-800 rounded-lg overflow-hidden transition-all duration-200">
                  <div className="p-4 sm:p-5 bg-ink-50 dark:bg-ink-800/50 border-b border-ink-200 dark:border-ink-800 flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
                    <label className="flex items-center cursor-pointer select-none">
                      <input
                        type="checkbox"
                        className="sr-only"
                        checked={useHeader}
                        onChange={() => setUseHeader(!useHeader)}
                      />
                      <div className={`relative w-11 h-6 rounded-full transition-colors ${useHeader ? 'bg-accent-600' : 'bg-ink-300 dark:bg-ink-700'}`}>
                        <div className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${useHeader ? 'translate-x-5' : ''}`} />
                      </div>
                      <span className="ml-3 text-sm font-bold text-ink-800 dark:text-ink-200">
                        Bổ sung Header (Tiêu đề trường &amp; kỳ thi)
                      </span>
                    </label>

                    <label className="flex items-center cursor-pointer select-none">
                      <input
                        type="checkbox"
                        className="sr-only"
                        checked={useFooter}
                        onChange={() => setUseFooter(!useFooter)}
                      />
                      <div className={`relative w-11 h-6 rounded-full transition-colors ${useFooter ? 'bg-accent-600' : 'bg-ink-300 dark:bg-ink-700'}`}>
                        <div className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${useFooter ? 'translate-x-5' : ''}`} />
                      </div>
                      <span className="ml-3 text-sm font-bold text-ink-800 dark:text-ink-200">
                        Bổ sung Footer (Dòng chữ HẾT)
                      </span>
                    </label>
                  </div>

                  {useHeader && (
                    <div className="p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-2 gap-4 bg-white dark:bg-ink-900/80 animate-in slide-in-from-top-2 duration-200">
                      <div>
                        <label htmlFor="department" className="block text-[11px] font-bold text-ink-500 dark:text-ink-400 uppercase tracking-wider mb-1">
                          Sở / Phòng GD&amp;ĐT
                        </label>
                        <input id="department"
                          type="text"
                          value={department}
                          onChange={(e) => setDepartment(e.target.value)}
                          placeholder="SỞ GD&ĐT HÀ NỘI"
                          className="w-full bg-ink-50 dark:bg-ink-800/60 border border-ink-200 dark:border-ink-700 rounded-xl px-3.5 py-2 text-sm font-semibold text-ink-900 dark:text-white outline-none focus:border-accent-500 focus:ring-1 focus:ring-accent-500 transition-all"
                        />
                      </div>

                      <div>
                        <label htmlFor="school" className="block text-[11px] font-bold text-ink-500 dark:text-ink-400 uppercase tracking-wider mb-1">
                          Tên Trường / Đơn vị
                        </label>
                        <input id="school"
                          type="text"
                          value={school}
                          onChange={(e) => setSchool(e.target.value)}
                          placeholder="TRƯỜNG THPT CHUYÊN..."
                          className="w-full bg-ink-50 dark:bg-ink-800/60 border border-ink-200 dark:border-ink-700 rounded-xl px-3.5 py-2 text-sm font-semibold text-ink-900 dark:text-white outline-none focus:border-accent-500 focus:ring-1 focus:ring-accent-500 transition-all"
                        />
                      </div>

                      <div>
                        <label htmlFor="examName" className="block text-[11px] font-bold text-ink-500 dark:text-ink-400 uppercase tracking-wider mb-1">
                          Kì Kiểm Tra
                        </label>
                        <input id="examName"
                          type="text"
                          value={examName}
                          onChange={(e) => setExamName(e.target.value)}
                          placeholder="KIỂM TRA CUỐI KÌ I"
                          className="w-full bg-ink-50 dark:bg-ink-800/60 border border-ink-200 dark:border-ink-700 rounded-xl px-3.5 py-2 text-sm font-semibold text-ink-900 dark:text-white outline-none focus:border-accent-500 focus:ring-1 focus:ring-accent-500 transition-all"
                        />
                      </div>

                      <div>
                        <label htmlFor="schoolYear" className="block text-[11px] font-bold text-ink-500 dark:text-ink-400 uppercase tracking-wider mb-1">
                          Năm Học
                        </label>
                        <input id="schoolYear"
                          type="text"
                          value={schoolYear}
                          onChange={(e) => setSchoolYear(e.target.value)}
                          placeholder="NĂM HỌC 2025 - 2026"
                          className="w-full bg-ink-50 dark:bg-ink-800/60 border border-ink-200 dark:border-ink-700 rounded-xl px-3.5 py-2 text-sm font-semibold text-ink-900 dark:text-white outline-none focus:border-accent-500 focus:ring-1 focus:ring-accent-500 transition-all"
                        />
                      </div>

                      <div>
                        <label htmlFor="subject" className="block text-[11px] font-bold text-ink-500 dark:text-ink-400 uppercase tracking-wider mb-1">
                          Môn Thi
                        </label>
                        <input id="subject"
                          type="text"
                          value={subject}
                          onChange={(e) => setSubject(e.target.value)}
                          placeholder="Toán"
                          className="w-full bg-ink-50 dark:bg-ink-800/60 border border-ink-200 dark:border-ink-700 rounded-xl px-3.5 py-2 text-sm font-semibold text-ink-900 dark:text-white outline-none focus:border-accent-500 focus:ring-1 focus:ring-accent-500 transition-all"
                        />
                      </div>

                      <div>
                        <label htmlFor="duration" className="block text-[11px] font-bold text-ink-500 dark:text-ink-400 uppercase tracking-wider mb-1">
                          Thời Gian Làm Bài
                        </label>
                        <input id="duration"
                          type="text"
                          value={duration}
                          onChange={(e) => setDuration(e.target.value)}
                          placeholder="90 phút"
                          className="w-full bg-ink-50 dark:bg-ink-800/60 border border-ink-200 dark:border-ink-700 rounded-xl px-3.5 py-2 text-sm font-semibold text-ink-900 dark:text-white outline-none focus:border-accent-500 focus:ring-1 focus:ring-accent-500 transition-all"
                        />
                      </div>
                    </div>
                  )}
                </div>

              </details>

              {exportNameOptions}

              {/* CARD BÁO LỖI NẾU CÓ */}
              {validationErrors.length > 0 && (
                <div ref={errorsRef} className="bg-danger-50/90 dark:bg-danger-950/40 p-5 sm:p-6 rounded-lg border border-danger-200 dark:border-danger-900/60 animate-fade-in-up">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
                    <div className="flex items-center">
                      <div className="bg-danger-100 dark:bg-danger-900/60 p-2 rounded-xl mr-3 text-danger-600 dark:text-danger-400">
                        <AlertOctagon className="h-5 w-5" />
                      </div>
                      <h3 className="text-lg font-extrabold text-danger-800 dark:text-danger-300">
                        Phát hiện {validationErrors.length} điểm cần chỉnh sửa ở file Word
                      </h3>
                    </div>

                    {validationErrors.length > 4 && (
                      <button
                        type="button"
                        onClick={() => setShowAllErrors(!showAllErrors)}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-danger-700 dark:text-danger-300 bg-white dark:bg-ink-800 px-3.5 py-2 rounded-xl border border-danger-200 dark:border-danger-800 shadow-xs hover:bg-danger-50 dark:hover:bg-ink-700 transition-all self-start sm:self-auto"
                      >
                        <span>{showAllErrors ? 'Thu gọn bớt' : `Xem tất cả ${validationErrors.length} lỗi`}</span>
                        {showAllErrors ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                      </button>
                    )}
                  </div>

                  <p className="text-xs text-danger-700 dark:text-danger-300 mb-4 font-medium">
                    &bull; <strong>Chính sách kiểm định nghiêm ngặt:</strong> Bạn cần sửa triệt để các lỗi này trong file Word gốc trước khi được phép xem trước ma trận và tải bộ đề ở Bước 3.
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {(showAllErrors ? validationErrors : validationErrors.slice(0, 4)).map((err: any, idx: number) => (
                      <div
                        key={idx}
                        className="bg-white dark:bg-ink-900 rounded-xl border border-danger-100 dark:border-danger-900/50 shadow-xs overflow-hidden flex flex-col"
                      >
                        <div className="px-4 py-2.5 bg-danger-50/60 dark:bg-danger-950/50 border-b border-danger-100 dark:border-danger-900/40 flex items-start gap-2 justify-between">
                          <div className="flex items-start gap-2 truncate">
                            <span className="bg-danger-100 dark:bg-danger-900 text-danger-800 dark:text-danger-200 text-[10px] uppercase tracking-wider font-extrabold px-2 py-0.5 rounded-md shrink-0">
                              {files[Number(/^Đề gốc số (\d+)$/.exec(err.file)?.[1]) - 1]?.name || err.file}
                            </span>
                            <p className="text-xs font-bold text-ink-800 dark:text-ink-200 line-clamp-2">
                              {err.location}
                            </p>
                          </div>
                          {err.type && (
                            <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-md shrink-0 ${getErrorBadge(err.type).color}`}>
                              {getErrorBadge(err.type).label}
                            </span>
                          )}
                        </div>
                        <div className="p-4 flex flex-col gap-3 grow">
                          <p className="text-xs sm:text-sm font-semibold text-danger-600 dark:text-danger-400">
                            {err.message}
                          </p>
                          <div className="bg-accent-50/80 dark:bg-accent-950/50 p-3 rounded-xl flex items-start gap-2.5 border border-accent-100 dark:border-accent-900/50 mt-auto">
                            <Lightbulb className="w-4 h-4 text-accent-600 dark:text-accent-400 shrink-0 mt-0.5" />
                            <div>
                              <span className="block text-[10px] font-extrabold text-accent-800 dark:text-accent-300 uppercase tracking-wider mb-0.5">
                                Hướng dẫn khắc phục
                              </span>
                              <p className="text-xs text-accent-950 dark:text-accent-200 font-medium leading-relaxed">
                                {err.suggestion}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {requestError && <p role="alert" className="text-danger-700 dark:text-danger-300">{requestError}</p>}
              {/* ACTION BUTTONS STEP 2 */}
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => { setPreviewData(null); setRequestError(''); setStep(1); scrollToFormTop(); }}
                  className="flex items-center justify-center gap-2 py-3.5 px-6 rounded-lg border border-ink-200 dark:border-ink-700 bg-ink-100 hover:bg-ink-200/80 dark:bg-ink-800 dark:hover:bg-ink-700 text-ink-800 dark:text-ink-200 font-bold text-sm transition-all"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Quay lại Bước 1: Nạp file</span>
                </button>

                <button
                  type="button"
                  onClick={handlePreview}
                  disabled={files.length === 0}
                  className="flex-1 flex items-center justify-center gap-2 py-3.5 px-6 rounded-md font-bold text-sm sm:text-base bg-action hover:bg-action-hover text-action-foreground hover:-translate-y-0.5 active:scale-[0.99] transition-all"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Kiểm định &amp; Xem trước Ma trận</span>
                </button>
              </div>
            </div>
          )}

          {/* BƯỚC 3: MA TRẬN, PREVIEW CHI TIẾT & TÙY BIẾN TÊN FILE */}
          {step === 3 && previewData && (
            <div className="space-y-8 animate-fade-in-up">
              {/* SUCCESS NOTICE */}
              <div className="bg-positive-50 dark:bg-positive-950/40 p-4 sm:p-5 rounded-lg border border-positive-200 dark:border-positive-900/60 flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-positive-600 dark:text-positive-400 shrink-0 mt-0.5" />
                <div className="text-xs sm:text-sm text-positive-900 dark:text-positive-200 leading-relaxed font-medium">
                  <strong>Đã tạo {numExams} mã đề.</strong> Gói ZIP gồm {numExams} tệp Word và một bảng Excel theo ma trận bên dưới.
                </div>
              </div>

              {/* MATRIX TABLE WITH PAGINATION */}
              <div>
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-3">
                  <div className="flex items-center gap-2">
                    <FileSpreadsheet className="w-5 h-5 text-accent-600 dark:text-accent-400" />
                    <h4 className="font-bold text-ink-900 dark:text-white text-base sm:text-lg">
                      Ma trận đáp án ({numExams} mã đề)
                    </h4>
                    <span className="text-[10px] bg-positive-100 dark:bg-positive-950 text-positive-700 dark:text-positive-300 px-2.5 py-0.5 rounded-full font-bold uppercase">
                      Đã xác thực
                    </span>
                  </div>

                  {/* Pagination Controls */}
                  <div className="flex items-center gap-2 bg-ink-100 dark:bg-ink-800 p-1 rounded-xl self-end sm:self-auto">
                    <button
                      type="button"
                      disabled={matrixPage === 0}
                      onClick={() => setMatrixPage(p => p - 1)}
                      aria-label="Trang trước"
                      className="p-1.5 rounded-lg hover:bg-white dark:hover:bg-ink-700 text-ink-700 dark:text-ink-300 disabled:opacity-30 disabled:pointer-events-none transition-all"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <span className="text-xs font-extrabold text-ink-700 dark:text-ink-300 px-2 select-none">
                      TRANG {matrixPage + 1} / {Math.ceil(previewData.matrix[0].length / rowsPerPage)}
                    </span>
                    <button
                      type="button"
                      disabled={(matrixPage + 1) * rowsPerPage >= previewData.matrix[0].length}
                      onClick={() => setMatrixPage(p => p + 1)}
                      aria-label="Trang sau"
                      className="p-1.5 rounded-lg hover:bg-white dark:hover:bg-ink-700 text-ink-700 dark:text-ink-300 disabled:opacity-30 disabled:pointer-events-none transition-all"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Table */}
                <div tabIndex={0} role="region" aria-label="Ma trận đáp án, cuộn ngang để xem thêm mã đề" className="overflow-x-auto border border-ink-200 dark:border-ink-800 rounded-lg shadow-xs bg-white dark:bg-ink-900">
                  <table className="min-w-full divide-y divide-ink-200 dark:divide-ink-800 text-xs sm:text-sm text-center">
                    <thead className="bg-ink-50 dark:bg-ink-800/60">
                      <tr>
                        <th scope="col" className="px-4 py-3.5 font-bold text-ink-700 dark:text-ink-300 border-r border-ink-200 dark:border-ink-800 uppercase tracking-wider text-[11px]">
                          Câu
                        </th>
                        {previewData.matrix.map((_: any, i: number) => (
                          <th scope="col" key={i} className="px-4 py-3.5 font-bold text-ink-700 dark:text-ink-300 uppercase tracking-wider text-[11px]">
                            Mã {startCode + i}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-ink-100 dark:divide-ink-800">
                      {previewData.matrix[0].slice(matrixPage * rowsPerPage, (matrixPage + 1) * rowsPerPage).map((_: any, relativeIdx: number) => {
                        const qIdx = matrixPage * rowsPerPage + relativeIdx;
                        return (
                          <tr key={qIdx} className="hover:bg-ink-50/80 dark:hover:bg-ink-800/40 transition-colors">
                            <th scope="row" className="px-4 py-2.5 font-semibold text-ink-600 dark:text-ink-400 border-r border-ink-200 dark:border-ink-800">
                              {previewData.matrixLabels?.[qIdx] || `Câu ${startQuestion + qIdx}`}
                            </th>
                            {previewData.matrix.map((examObj: any, eIdx: number) => {
                              const ansVal = examObj[qIdx];
                              const isEssay = ansVal === 'TL';
                              return (
                                <td
                                  key={eIdx}
                                  className={`px-4 py-2.5 font-bold ${
                                    isEssay 
                                      ? 'text-notice-600 dark:text-notice-400 font-extrabold'
                                      : 'text-accent-600 dark:text-accent-400'
                                  }`}
                                >
                                  {ansVal}
                                </td>
                              );
                            })}
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* DETAILED REPRESENTATIVE EXAM PREVIEW (PHÂN BIỆT RÕ 4 PHẦN) */}
              <div className="pt-6 border-t border-ink-200 dark:border-ink-800">
                <div className="flex items-center gap-2 mb-4">
                  <Eye className="w-5 h-5 text-accent-600 dark:text-accent-400" />
                  <h4 className="font-bold text-ink-900 dark:text-white text-base sm:text-lg">
                    Xem trước nội dung chi tiết &amp; Đáp án đúng (Mã đề {startCode})
                  </h4>
                </div>

                <div className="space-y-4 max-h-[32rem] overflow-y-auto pr-2 custom-scrollbar bg-ink-50/80 dark:bg-ink-800/30 p-4 sm:p-6 rounded-lg border border-ink-200 dark:border-ink-800">
                  {previewData.previewExam.map((q: any, i: number) => (
                    <div
                      key={i}
                      className="bg-white dark:bg-ink-900 p-4 sm:p-5 rounded-lg shadow-xs border border-ink-200/80 dark:border-ink-800 space-y-3"
                    >
                      {/* Header câu hỏi kèm Badge phần */}
                      <div className="flex items-start justify-between gap-3">
                        <p className="font-bold text-ink-900 dark:text-white text-sm sm:text-base leading-relaxed grow">
                          {q.question}
                        </p>
                        <span className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full shrink-0 ${
                          q.part === 1
                            ? 'bg-accent-100 text-accent-700 dark:bg-accent-950 dark:text-accent-300'
                            : q.part === 2
                            ? 'bg-positive-100 text-positive-700 dark:bg-positive-950 dark:text-positive-300'
                            : q.part === 3
                            ? 'bg-accent-100 text-accent-700 dark:bg-accent-950 dark:text-accent-300'
                            : 'bg-notice-100 text-notice-800 dark:bg-notice-950 dark:text-notice-300'
                        }`}>
                          {q.part === 1 ? 'Phần I' : q.part === 2 ? 'Phần II (Đ/S)' : q.part === 3 ? 'Phần III (Điền số)' : 'Phần IV (Tự luận)'}
                        </span>
                      </div>

                      {/* PHẦN I: Trắc nghiệm 4 lựa chọn */}
                      {q.part === 1 && (
                        <div className="space-y-2">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {q.answers.map((ans: any, aIdx: number) => (
                              <div
                                key={aIdx}
                                className={`text-xs sm:text-sm p-3 rounded-xl border flex items-center justify-between ${
                                  ans.isCorrect
                                    ? 'bg-positive-50 dark:bg-positive-950/60 border-positive-400 dark:border-positive-800 text-positive-900 dark:text-positive-200 font-bold'
                                    : 'bg-ink-50 dark:bg-ink-800/60 border-ink-200 dark:border-ink-700 text-ink-700 dark:text-ink-300'
                                }`}
                              >
                                <span><span className="font-bold">{ans.label}</span> {ans.text}</span>
                                {ans.isCorrect && (
                                  <span className="text-[10px] bg-positive-600 text-white font-extrabold px-2 py-0.5 rounded-md shrink-0 ml-2">
                                    ĐÚNG
                                  </span>
                                )}
                              </div>
                            ))}
                          </div>
                          <div className="flex items-center gap-2 pt-1">
                            <span className="text-xs font-bold text-ink-500">Đáp án chuẩn:</span>
                            <span className="px-2.5 py-0.5 rounded-lg bg-positive-600 text-white text-xs font-extrabold">
                              {q.correctAnswer}
                            </span>
                          </div>
                        </div>
                      )}

                      {/* PHẦN II: Trắc nghiệm Đúng / Sai */}
                      {q.part === 2 && (
                        <div className="space-y-2">
                          <div className="space-y-1.5">
                            {q.answers.map((ans: any, aIdx: number) => (
                              <div
                                key={aIdx}
                                className={`text-xs sm:text-sm p-2.5 rounded-xl border flex items-center justify-between ${
                                  ans.isCorrect
                                    ? 'bg-positive-50/80 dark:bg-positive-950/50 border-positive-300 dark:border-positive-800'
                                    : 'bg-ink-50 dark:bg-ink-800/50 border-ink-200 dark:border-ink-700'
                                }`}
                              >
                                <span className="text-ink-800 dark:text-ink-200">
                                  <span className="font-bold">{ans.label}</span> {ans.text}
                                </span>
                                <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-md ${
                                  ans.isCorrect
                                    ? 'bg-positive-600 text-white'
                                    : 'bg-ink-200 dark:bg-ink-700 text-ink-700 dark:text-ink-300'
                                }`}>
                                  {ans.isCorrect ? 'ĐÚNG' : 'SAI'}
                                </span>
                              </div>
                            ))}
                          </div>
                          <div className="flex items-center gap-2 pt-1 text-xs">
                            <span className="font-bold text-ink-500">Kết quả tổng hợp:</span>
                            <span className="font-mono font-bold text-positive-600 dark:text-positive-400 bg-positive-50 dark:bg-positive-950 px-2 py-0.5 rounded border border-positive-200 dark:border-positive-800">
                              {q.correctAnswer}
                            </span>
                          </div>
                        </div>
                      )}

                      {/* PHẦN III: Trả lời ngắn (Điền số) */}
                      {q.part === 3 && (
                        <div className="p-3 rounded-xl bg-accent-50/70 dark:bg-accent-950/40 border border-accent-200 dark:border-accent-800 flex items-center justify-between">
                          <span className="text-xs text-accent-950 dark:text-accent-200">
                            Thí sinh điền kết quả vào phiếu trả lời:
                          </span>
                          <div className="flex items-center gap-2">
                            <span className="text-xs text-ink-500 font-bold">Đáp án đúng:</span>
                            <span className="px-3 py-1 rounded-lg bg-accent-600 text-white text-sm font-extrabold font-mono">
                              {q.correctAnswer}
                            </span>
                          </div>
                        </div>
                      )}

                      {/* PHẦN IV: Tự luận */}
                      {q.part === 4 && (
                        <div className="space-y-2 p-3 rounded-xl bg-notice-50/70 dark:bg-notice-950/40 border border-notice-200 dark:border-notice-800">
                          {q.answers && q.answers.length > 0 && (
                            <div className="space-y-1 mb-2">
                              {q.answers.map((item: any, itIdx: number) => (
                                <div key={itIdx} className="text-xs text-ink-800 dark:text-ink-200 pl-2">
                                  <span className="font-bold text-notice-700 dark:text-notice-400">{item.label}</span> {item.text}
                                </div>
                              ))}
                            </div>
                          )}
                          <div className="flex items-center gap-2 text-xs text-notice-900 dark:text-notice-200">
                            <Check className="w-3.5 h-3.5 text-notice-600" />
                            <span className="font-semibold">{q.correctAnswer}</span>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {exportNameOptions}

              {requestError && <p role="alert" className="text-danger-700 dark:text-danger-300">{requestError}</p>}
              {/* STEP 3 ACTIONS */}
              <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-ink-200 dark:border-ink-800">
                <button
                  type="button"
                  onClick={() => { setPreviewData(null); setRequestError(''); setStep(2); scrollToFormTop(); }}
                  className="flex items-center justify-center gap-2 py-3.5 px-6 rounded-lg border border-ink-200 dark:border-ink-700 bg-ink-100 hover:bg-ink-200/80 dark:bg-ink-800 dark:hover:bg-ink-700 text-ink-800 dark:text-ink-200 font-bold text-sm transition-all"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Quay lại Bước 2: Cấu hình</span>
                </button>

                <button
                  type="button"
                  onClick={handleDownloadZip}
                  className="flex-1 flex items-center justify-center gap-2 py-3.5 px-6 rounded-md bg-action hover:bg-action-hover text-action-foreground font-extrabold hover:-translate-y-0.5 active:scale-[0.99] transition-all text-sm sm:text-base"
                >
                  <Download className="w-5 h-5" />
                  <span>Tải Xuống Trọn Bộ Đề ({zipFileName || 'ZIP'})</span>
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
