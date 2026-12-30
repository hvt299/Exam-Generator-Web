import Image from 'next/image';
import Link from 'next/link';
import { 
  Sparkles, 
  ArrowRight, 
  FileStack, 
  BookOpen, 
  CheckCircle2, 
  Layers, 
  ShieldCheck, 
  Table, 
  Cpu, 
  FileText, 
  AlertTriangle,
  FileCheck2,
  LayoutGrid,
  Zap
} from 'lucide-react';

export default function HomePage() {
  const features = [
    {
      icon: LayoutGrid,
      title: 'Smart Layout 4-2-1',
      description: 'Thuật toán tự động đo độ dài đáp án và dàn trang bằng thẻ Tab chuẩn Word. Sắp xếp 4, 2 hoặc 1 đáp án/dòng thẳng hàng, tiết kiệm tối đa giấy in.',
      badge: 'Tiết kiệm 40% giấy',
    },
    {
      icon: Layers,
      title: 'Hỗ trợ Nhiều Đề Gốc (Round-Robin)',
      description: 'Cho phép nạp đồng thời nhiều đề gốc. Thuật toán Round-Robin tự động chia đều số lượng đề con cần trộn cho từng nguồn đề, tránh trùng lặp câu hỏi.',
      badge: 'Đa nguồn đề',
    },
    {
      icon: Table,
      title: 'Ma trận Excel Tự Động',
      description: 'Tự động xuất bảng Excel đối chiếu các mã đề trực quan, tương thích tuyệt đối với máy quét trắc nghiệm và các phần mềm chấm thi phổ biến.',
      badge: 'Xuất file .xlsx',
    },
    {
      icon: FileText,
      title: 'Tiêu Đề Tàng Hình Chuẩn Bộ',
      description: 'Tự động chèn bảng Header 2 cột theo đúng chuẩn Sở & Trường, viền vô hình, căn lề chuẩn xác, không làm xô lệch bất kỳ dòng văn bản nào.',
      badge: 'Chuẩn Bộ GD&ĐT',
    },
    {
      icon: ShieldCheck,
      title: 'Cấu trúc 3 Phần Mới 2025',
      description: 'Nhận diện hoàn hảo Phần I (Trắc nghiệm 4 lựa chọn), Phần II (Đúng/Sai 4 ý a-b-c-d) và Phần III (Trả lời ngắn).',
      badge: 'Đề thi 2025',
    },
    {
      icon: Zap,
      title: 'Bắt Lỗi Định Dạng Thông Minh',
      description: 'Phân tích lõi XML sâu, phát hiện câu thiếu đáp án, lỗi chưa bôi đáp án đúng hoặc ngắt dòng sai quy cách trước khi trộn.',
      badge: 'An toàn dữ liệu',
    },
  ];

  const steps = [
    {
      step: '01',
      title: 'Nạp File Đề Word (.docx)',
      desc: 'Kéo thả một hoặc nhiều file đề thi Word gốc. Giữ nguyên định dạng công thức Toán, Lý, Hóa và hình vẽ minh họa.',
    },
    {
      step: '02',
      title: 'Cấu hình & Xem trước Ma trận',
      desc: 'Tùy chỉnh số lượng mã đề, mã bắt đầu, tiêu đề kỳ thi và kiểm tra trước bảng hoán vị đáp án trực tiếp trên trình duyệt.',
    },
    {
      step: '03',
      title: 'Tải Về Trọn Bộ Đề (ZIP)',
      desc: 'Nhận ngay gói file nén chứa các đề thi Word đã dàn trang hoàn chỉnh cùng file ma trận Excel đối chiếu đáp án.',
    },
  ];

  return (
    <div className="flex flex-col">
      <section className="home-hero">
        <div className="home-intro">
        <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight text-brand md:text-5xl">
          Một đề gốc, nhiều mã đề.
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed">
          Từ một đề gốc Word, tạo nhiều mã đề để in và tải bảng đáp án Excel cho từng mã.
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
          <Link href="/generator" className="inline-flex items-center gap-3 rounded-md bg-action px-5 py-3 font-bold text-action-foreground hover:bg-action-hover">
            Trộn đề từ Word <ArrowRight aria-hidden="true" className="size-5" />
          </Link>
          <Link href="/docs" className="font-semibold text-brand underline underline-offset-4">
            Xem cách chuẩn bị tệp Word
          </Link>
        </div>
        </div>
        <Image src="/ban-soan-de.jpg" alt="Phiếu trắc nghiệm, bút chấm bài và sổ tay trên bàn soạn đề" width={1050} height={700} sizes="(min-width: 900px) 48vw, 100vw" preload className="home-photo" />
      </section>

      {/* WORKFLOW 3 STEPS */}
      <section className="py-16 bg-white dark:bg-ink-900/40 border-y border-ink-200 dark:border-ink-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-xs font-extrabold uppercase tracking-widest text-accent-600 dark:text-accent-400 mb-2">
              Quy trình làm việc tinh gọn
            </h2>
            <h3 className="text-3xl font-extrabold text-ink-900 dark:text-white tracking-tight">
              Tạo đề thi chuẩn chỉ trong 3 bước
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {steps.map((item, idx) => (
              <div 
                key={idx} 
                className="relative p-7 rounded-lg bg-ink-50 dark:bg-ink-800/50 border border-ink-200/80 dark:border-ink-800 flex flex-col hover:-translate-y-1 hover:shadow-md hover:border-accent-300 dark:hover:border-accent-700/60 transition-all duration-300 group"
              >
                <div className="flex items-center justify-between mb-5">
                  <span className="font-mono text-3xl font-black text-accent-600 dark:text-accent-400 group-hover:scale-105 transition-transform">
                    {item.step}
                  </span>
                  <div className="p-2.5 rounded-xl bg-accent-100 dark:bg-accent-950/80 text-accent-700 dark:text-accent-300 group-hover:rotate-6 transition-transform">
                    {idx === 0 && <FileStack className="w-5 h-5" />}
                    {idx === 1 && <Cpu className="w-5 h-5" />}
                    {idx === 2 && <FileCheck2 className="w-5 h-5" />}
                  </div>
                </div>
                <h4 className="text-lg font-bold text-ink-900 dark:text-white mb-2">
                  {item.title}
                </h4>
                <p className="text-sm text-ink-600 dark:text-ink-400 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CORE FEATURES */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-xs font-extrabold uppercase tracking-widest text-accent-600 dark:text-accent-400 mb-2">
              Công nghệ tiên tiến
            </h2>
            <h3 className="text-3xl font-extrabold text-ink-900 dark:text-white tracking-tight mb-4">
              Đáp ứng mọi yêu cầu khắt khe của bài thi chuẩn hóa
            </h3>
            <p className="text-ink-600 dark:text-ink-400 text-sm sm:text-base">
              Được thiết kế tỉ mỉ để phục vụ nhu cầu khảo thí, kiểm tra định kỳ của các trường THCS, THPT và Trung tâm Giáo dục.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feat, i) => {
              const Icon = feat.icon;
              return (
                <div
                  key={i}
                  className="p-7 rounded-lg bg-white dark:bg-ink-900 border border-ink-200/80 dark:border-ink-800 shadow-xs hover:-translate-y-1 hover:shadow-md hover:border-accent-300 dark:hover:border-accent-700/60 transition-all duration-300 flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="p-3 rounded-lg bg-accent-50 dark:bg-accent-950/60 text-accent-600 dark:text-accent-400 group-hover:scale-105 transition-transform">
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-ink-100 dark:bg-ink-800 text-ink-600 dark:text-ink-300">
                        {feat.badge}
                      </span>
                    </div>
                    <h4 className="text-lg font-bold text-ink-900 dark:text-white mb-2">
                      {feat.title}
                    </h4>
                    <p className="text-sm text-ink-600 dark:text-ink-400 leading-relaxed mb-4">
                      {feat.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* QUICK RULES & RED FLAGS SUMMARY SECTION */}
      <section className="py-16 bg-ink-100/70 dark:bg-ink-900/70 border-t border-ink-200 dark:border-ink-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            {/* Quy tắc nhanh */}
            <div className="p-7 rounded-lg bg-white dark:bg-ink-900 border border-ink-200/80 dark:border-ink-800 shadow-xs flex flex-col justify-between hover:border-accent-300 dark:hover:border-accent-700/60 transition-all">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-xl bg-positive-100 dark:bg-positive-950/80 text-positive-600 dark:text-positive-400">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-ink-900 dark:text-white">Quy ước Đánh dấu Đáp án Đúng</h3>
                </div>
                <p className="text-sm text-ink-600 dark:text-ink-400 mb-4 leading-relaxed">
                  Hệ thống hỗ trợ tự động bóc tách đáp án đúng thông qua 2 cách linh hoạt trên file Word gốc:
                </p>
                <div className="space-y-3 mb-6">
                  <div className="p-3.5 rounded-xl bg-ink-50 dark:bg-ink-800/60 border border-ink-200/70 dark:border-ink-700/70 text-sm">
                    <strong className="text-ink-900 dark:text-ink-100 font-semibold block mb-1">Cách 1: Bôi màu ký tự đáp án</strong>
                    <span className="text-ink-600 dark:text-ink-400 text-xs">
                      Hỗ trợ các tone màu: Đỏ (Red), Xanh lá cây (Green) hoặc Xanh dương (Blue).
                    </span>
                  </div>
                  <div className="p-3.5 rounded-xl bg-ink-50 dark:bg-ink-800/60 border border-ink-200/70 dark:border-ink-700/70 text-sm">
                    <strong className="text-ink-900 dark:text-ink-100 font-semibold block mb-1">Cách 2: Gạch chân ký tự đáp án</strong>
                    <span className="text-ink-600 dark:text-ink-400 text-xs">
                      Bôi đen văn bản đáp án đúng và nhấn tổ hợp phím Ctrl + U (Underline).
                    </span>
                  </div>
                </div>
              </div>
              <Link 
                href="/docs?tab=rules"
                className="inline-flex items-center gap-2 text-sm font-bold text-accent-600 dark:text-accent-400 hover:text-accent-700 dark:hover:text-accent-300"
              >
                <span>Xem tài liệu cấu trúc chi tiết</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Cảnh báo Red Flags */}
            <div className="p-7 rounded-lg bg-white dark:bg-ink-900 border border-danger-200/80 dark:border-danger-900/50 shadow-xs flex flex-col justify-between hover:border-danger-300 dark:hover:border-danger-700/60 transition-all">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-xl bg-danger-100 dark:bg-danger-950/80 text-danger-600 dark:text-danger-400">
                    <AlertTriangle className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-ink-900 dark:text-white">Lưu ý Định dạng Tránh lỗi (Red Flags)</h3>
                </div>
                <p className="text-sm text-ink-600 dark:text-ink-400 mb-4 leading-relaxed">
                  Trình phân tích XML yêu cầu tuân thủ quy cách chuẩn để dữ liệu không bị sai lệch:
                </p>
                <ul className="space-y-2 text-xs sm:text-sm text-ink-700 dark:text-ink-300 mb-6">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-danger-500 mt-2 shrink-0"></span>
                    <span>Không đặt câu hỏi hoặc đáp án bên trong <strong>Bảng (Table)</strong> hoặc <strong>Textbox</strong>.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-danger-500 mt-2 shrink-0"></span>
                    <span>Hình ảnh phải định dạng chế độ <strong>In line with text</strong> (Cùng dòng với văn bản).</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-danger-500 mt-2 shrink-0"></span>
                    <span><strong>Không dùng phím Enter</strong> để ngắt dòng bên trong một phương án đáp án.</span>
                  </li>
                </ul>
              </div>
              <Link 
                href="/docs?tab=limitations"
                className="inline-flex items-center gap-2 text-sm font-bold text-danger-600 dark:text-danger-400 hover:text-danger-700 dark:hover:text-danger-300"
              >
                <span>Xem danh sách đầy đủ các Red Flags</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CALL TO ACTION BOTTOM BANNER - MÀU NHẸ NHÀNG, DỊU MẮT */}
      <section className="py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-8 sm:p-12 rounded-lg bg-gradient-to-br from-accent-50/80 via-accent-50/50 to-ink-50 dark:from-ink-900 dark:via-accent-950/20 dark:to-ink-900 border border-accent-200/60 dark:border-ink-800 shadow-md text-center relative overflow-hidden">
            <div className="relative z-10 max-w-2xl mx-auto space-y-4">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-ink-900 dark:text-white tracking-tight">
                Sẵn sàng tạo bộ đề thi trắc nghiệm chuẩn mực?
              </h3>
              <p className="text-ink-600 dark:text-ink-300 text-sm sm:text-base leading-relaxed">
                Tải lên đề gốc của bạn và kiểm tra kết quả trộn đề hoàn toàn miễn phí ngay trên trình duyệt.
              </p>
              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  href="/generator"
                  className="w-full sm:w-auto px-8 py-3.5 rounded-md bg-action hover:bg-action-hover text-action-foreground font-extrabold text-base transition-all shadow-md shadow-accent-500/20 hover:-translate-y-0.5 active:scale-[0.98]"
                >
                  Vào không gian Trộn đề
                </Link>
                <Link
                  href="/docs"
                  className="w-full sm:w-auto px-6 py-3.5 rounded-lg bg-white dark:bg-ink-800 hover:bg-ink-100 dark:hover:bg-ink-700 text-ink-700 dark:text-ink-200 border border-ink-200 dark:border-ink-700 font-bold text-base transition-all shadow-xs hover:-translate-y-0.5"
                >
                  Đọc hướng dẫn chuẩn
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
