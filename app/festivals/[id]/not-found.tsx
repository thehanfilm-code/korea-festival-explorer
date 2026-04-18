import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-20 text-center">
      <span className="text-4xl">🔎</span>
      <h2 className="text-lg font-semibold text-slate-800">
        축제를 찾을 수 없어요
      </h2>
      <p className="text-sm text-slate-500">
        삭제되었거나 잘못된 주소일 수 있습니다.
      </p>
      <Link
        href="/"
        className="mt-2 rounded-full bg-brand-500 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-brand-600"
      >
        홈으로 돌아가기
      </Link>
    </div>
  );
}
