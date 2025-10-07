import Flipbook from "@/components/flipbook";

export default function Home() {
	return (
		<div className="min-h-screen bg-gray-50">
			<header className="bg-white border-b border-gray-200 py-4 px-6 shadow-sm">
				<div className="max-w-6xl mx-auto flex items-center justify-between">
					{/* Left: Hammer and Sickle */}
					<div className="flex-shrink-0">
						<div className="w-12 h-12 flex items-center justify-center text-red-600 text-2xl font-bold">
							☭
						</div>
					</div>

					{/* Center: Title */}
					<div className="flex-1 text-center px-4">
						<h1 className="text-2xl md:text-3xl font-bold text-gray-800">
							CHỦ NGHĨA XÃ HỘI KHOA HỌC
						</h1>
						<h2 className="text-lg md:text-xl font-semibold text-gray-700 mt-2">
							VẤN ĐỀ TÔN GIÁO TRONG THỜI KỲ QUÁ ĐỘ LÊN CHỦ NGHĨA XÃ HỘI
						</h2>
					</div>

					{/* Right: Vietnam Flag */}
					<div className="flex-shrink-0">
						<div className="w-12 h-8 flex items-center justify-center text-red-600 text-2xl">
							🇻🇳
						</div>
					</div>
				</div>
			</header>

			<main className="py-8">
				<Flipbook />
			</main>
		</div>
	);
}
