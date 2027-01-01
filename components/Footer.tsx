import { Brand } from './Brand';
import Link from 'next/link';
import { CheckCircle2, ShieldCheck, Sparkles, BookOpen, Layers } from 'lucide-react';

export function Footer() {
  return (
    <footer className="w-full border-t border-ink-200 dark:border-ink-800 bg-white dark:bg-ink-900/60 transition-colors mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-4">
            <Brand />
            <p className="text-sm text-ink-600 dark:text-ink-400 max-w-md leading-relaxed">
              Giải pháp tự động hóa tạo đề thi trắc nghiệm chuyên nghiệp, bám sát cấu trúc thi tốt nghiệp THPT chuẩn Bộ GD&ĐT 2025. Hỗ trợ hoán vị câu hỏi, cân đối đáp án và xuất bản tài liệu in ấn chuẩn mực.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-lg bg-accent-50 text-accent-700 dark:bg-accent-950/60 dark:text-accent-300">
                <ShieldCheck className="w-3.5 h-3.5" /> Chuẩn Bộ GD 2025
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-lg bg-positive-50 text-positive-700 dark:bg-positive-950/60 dark:text-positive-300">
                <CheckCircle2 className="w-3.5 h-3.5" /> Smart Layout 4-2-1
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-lg bg-accent-50 text-accent-700 dark:bg-accent-950/60 dark:text-accent-300">
                <Sparkles className="w-3.5 h-3.5" /> Round-Robin Multi-Files
              </span>
            </div>
          </div>

          {/* Quick Navigation */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-ink-900 dark:text-ink-200 mb-4">
              Điều hướng chính
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/" className="text-ink-600 dark:text-ink-400 hover:text-accent-600 dark:hover:text-accent-400 transition-colors">
                  Trang chủ giới thiệu
                </Link>
              </li>
              <li>
                <Link href="/generator" className="text-ink-600 dark:text-ink-400 hover:text-accent-600 dark:hover:text-accent-400 transition-colors">
                  Không gian trộn đề thi
                </Link>
              </li>
              <li>
                <Link href="/docs" className="text-ink-600 dark:text-ink-400 hover:text-accent-600 dark:hover:text-accent-400 transition-colors">
                  Quy chuẩn soạn thảo Word
                </Link>
              </li>
              <li>
                <Link href="/docs?tab=features" className="text-ink-600 dark:text-ink-400 hover:text-accent-600 dark:hover:text-accent-400 transition-colors">
                  Tính năng tự động hóa
                </Link>
              </li>
            </ul>
          </div>

          {/* Standard & Rules */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-ink-900 dark:text-ink-200 mb-4">
              Cấu trúc & Quy chuẩn
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/docs?tab=rules" className="text-ink-600 dark:text-ink-400 hover:text-accent-600 dark:hover:text-accent-400 transition-colors">
                  Cấu trúc 3 Phần đề thi mới
                </Link>
              </li>
              <li>
                <Link href="/docs?tab=rules" className="text-ink-600 dark:text-ink-400 hover:text-accent-600 dark:hover:text-accent-400 transition-colors">
                  Quy ước tô màu & Gạch chân
                </Link>
              </li>
              <li>
                <Link href="/docs?tab=rules" className="text-ink-600 dark:text-ink-400 hover:text-accent-600 dark:hover:text-accent-400 transition-colors">
                  Thẻ phân nhóm & Ghim câu hỏi
                </Link>
              </li>
              <li>
                <Link href="/docs?tab=limitations" className="text-ink-600 dark:text-ink-400 hover:text-accent-600 dark:hover:text-accent-400 transition-colors">
                  Cảnh báo Red Flags cần tránh
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-ink-200 dark:border-ink-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ink-500 dark:text-ink-400">
          <p>© {new Date().getFullYear()} ExamGen PRO. Hệ thống tạo lập và xáo trộn đề thi trắc nghiệm.</p>
        </div>
      </div>
    </footer>
  );
}
