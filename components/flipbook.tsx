"use client";

import type React from "react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
	ChevronLeft,
	ChevronRight,
	Heart,
	Flag,
	Ship,
	Lightbulb,
	Hammer,
	Crown,
	BookOpen,
	Brain,
	Users,
	History,
	Target,
} from "lucide-react";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Progress } from "@/components/ui/progress";

interface FlipbookPage {
	id: number;
	title: string;
	content: React.ReactNode;
	bgColor: string;
}

const pages: FlipbookPage[] = [
	{
		id: 1,
		title: "Cover",
		bgColor: "bg-gradient-to-br from-blue-50 to-indigo-50",
		content: (
			<div className="w-full h-full flex flex-col">
				<div className="flex items-center justify-between p-4 border-b border-blue-200">
					<BookOpen className="w-8 h-8 text-blue-600" />
					<h2 className="text-xl font-bold text-black">
						Bản chất của Tôn giáo theo quan điểm Mác - Lênin
					</h2>
				</div>

				<div className="flex-1 p-6 flex">
					<div className="flex-1 pr-3">
						<div className="space-y-3 text-sm">
							<div className="bg-blue-100 p-3 rounded-lg">
								<p className="text-black font-bold mb-2 text-sm">GIỚI THIỆU</p>
								<p className="text-black text-sm">
									Nghiên cứu về nguồn gốc, bản chất và tính chất của tôn giáo
									trong xã hội loài người
								</p>
							</div>

							<div className="bg-blue-100 p-3 rounded-lg">
								<p className="text-black font-bold mb-2 text-sm">
									QUAN ĐIỂM MÁC-LÊNIN
								</p>
								<p className="text-black text-sm">
									"Tôn giáo là hình thái ý thức xã hội đặc biệt"
								</p>
							</div>

							<div className="bg-blue-100 p-3 rounded-lg">
								<p className="text-black font-bold mb-2 text-sm">
									NỘI DUNG CHÍNH
								</p>
								<p className="text-black text-sm">
									Bản chất - Nguồn gốc - Tính chất của tôn giáo
								</p>
							</div>

							<div className="bg-blue-200 p-3 rounded-lg">
								<p className="text-black font-bold mb-2 text-sm">MỤC TIÊU</p>
								<p className="text-black text-sm">
									Hiểu đúng về tôn giáo để có chính sách phù hợp
								</p>
							</div>
						</div>
					</div>

					<div className="w-px bg-blue-200 mx-3"></div>

					<div className="flex-1 pl-3">
						<h3 className="text-lg font-semibold mb-3 text-black">
							Cấu trúc bài học
						</h3>

						<div className="space-y-3 text-sm">
							<div className="bg-blue-50 p-3 rounded-lg">
								<p className="text-black font-medium mb-1 text-sm">Phần I</p>
								<p className="text-black text-sm">• Bản chất của tôn giáo</p>
								<p className="text-black text-sm">• Hình thái ý thức xã hội</p>
								<p className="text-black text-sm">• Thực thể xã hội</p>
							</div>

							<div className="bg-blue-50 p-3 rounded-lg">
								<p className="text-black font-medium mb-1 text-sm">Phần II</p>
								<p className="text-black text-sm">• Nguồn gốc tôn giáo</p>
								<p className="text-black text-sm">• Ba nguồn gốc chính</p>
								<p className="text-black text-sm">• Mối quan hệ tương tác</p>
							</div>

							<div className="bg-blue-50 p-3 rounded-lg">
								<p className="text-black font-medium mb-1 text-sm">Phần III</p>
								<p className="text-black text-sm">• Tính chất tôn giáo</p>
								<p className="text-black text-sm">• Tôn giáo ở Việt Nam</p>
								<p className="text-black text-sm">• Chính sách của Đảng</p>
							</div>
						</div>
					</div>
				</div>
			</div>
		),
	},
	{
		id: 2,
		title: "Bản chất của tôn giáo - Phần 1",
		bgColor: "bg-gradient-to-br from-green-50 to-emerald-50",
		content: (
			<div className="w-full h-full flex flex-col">
				<div className="flex items-center justify-between p-4 border-b border-green-200">
					<Brain className="w-8 h-8 text-green-600" />
					<h2 className="text-xl font-bold text-black">
						I. Bản chất của tôn giáo - Hình thái ý thức xã hội
					</h2>
				</div>

				<div className="flex-1 p-6 flex">
					<div className="flex-1 pr-3">
						<div className="space-y-3 text-sm">
							<div className="bg-green-100 p-3 rounded-lg">
								<p className="text-black font-bold mb-2 text-sm">
									HÌNH THÁI Ý THỨC XÃ HỘI
								</p>
								<p className="text-black text-sm">
									Tôn giáo là một hình thái ý thức xã hội đặc biệt
								</p>
							</div>

							<div className="bg-green-100 p-3 rounded-lg">
								<p className="text-black font-bold mb-2 text-sm">
									PHẢN ÁNH HƯ ẢO
								</p>
								<p className="text-black text-sm">
									Nó phản ánh hư ảo hiện thực khách quan
								</p>
							</div>

							<div className="bg-green-100 p-3 rounded-lg">
								<p className="text-black font-bold mb-2 text-sm">
									THẦN THÁNH HÓA
								</p>
								<p className="text-black text-sm">
									Các lực lượng tự nhiên và xã hội bị thần thánh hoá, siêu nhiên
									hoá
								</p>
							</div>

							<div className="bg-green-200 p-3 rounded-lg">
								<p className="text-black font-bold mb-2 text-sm">
									BIẾN ĐỔI THÀNH
								</p>
								<p className="text-black text-sm">
									"Ý chí của Thượng đế", "sức mạnh thần linh"
								</p>
							</div>
						</div>
					</div>

					<div className="w-px bg-green-200 mx-3"></div>

					<div className="flex-1 pl-3">
						<h3 className="text-lg font-semibold mb-3 text-black">
							Đặc điểm chính
						</h3>

						<div className="space-y-3 text-sm">
							<div className="bg-green-50 p-3 rounded-lg">
								<p className="text-black font-medium mb-1 text-sm">
									Phản ánh hư ảo
								</p>
								<p className="text-black text-sm">
									• Không phản ánh đúng bản chất hiện thực
								</p>
								<p className="text-black text-sm">• Tạo ra hình ảnh sai lệch</p>
								<p className="text-black text-sm">• Dựa trên tưởng tượng</p>
							</div>

							<div className="bg-green-50 p-3 rounded-lg">
								<p className="text-black font-medium mb-1 text-sm">
									Thần thánh hóa
								</p>
								<p className="text-black text-sm">
									• Biến hiện tượng tự nhiên thành siêu nhiên
								</p>
								<p className="text-black text-sm">
									• Tạo ra các đấng thần linh
								</p>
								<p className="text-black text-sm">• Siêu nhiên hóa quy luật</p>
							</div>

							<div className="bg-green-50 p-3 rounded-lg">
								<p className="text-black font-medium mb-1 text-sm">
									Ý thức xã hội
								</p>
								<p className="text-black text-sm">
									• Thuộc về lĩnh vực tinh thần
								</p>
								<p className="text-black text-sm">• Ảnh hưởng đến tư tưởng</p>
								<p className="text-black text-sm">• Tác động đến hành vi</p>
							</div>
						</div>
					</div>
				</div>
			</div>
		),
	},
	{
		id: 3,
		title: "Bản chất của tôn giáo - Phần 2",
		bgColor: "bg-gradient-to-br from-purple-50 to-pink-50",
		content: (
			<div className="w-full h-full flex flex-col p-6">
				{/* Header */}
				<Card className="mb-4 bg-purple-100 border-purple-200">
					<CardHeader className="pb-3">
						<CardTitle className="text-lg font-bold text-black text-center flex items-center justify-center gap-2">
							<Crown className="w-5 h-5 text-purple-600" />
							Tôn giáo là thực thể xã hội
						</CardTitle>
					</CardHeader>
				</Card>

				<div className="flex-1 p-6 flex">
					<div className="flex-1 pr-3">
						<div className="flex items-center gap-3 mb-4">
							<Flag className="w-8 h-8 text-purple-600" />
							<h3 className="text-xl font-bold text-black">
								Tôn giáo là thực thể xã hội
							</h3>
						</div>

						<div className="space-y-3 text-sm">
							<div className="bg-purple-100 p-3 rounded-lg">
								<p className="text-black font-medium mb-1 text-sm">
									Hệ thống niềm tin
								</p>
								<p className="text-black text-sm">
									Có hệ thống niềm tin vào đấng siêu nhiên, thần linh, thánh
									thần
								</p>
							</div>

							<div className="bg-purple-100 p-3 rounded-lg">
								<p className="text-black font-medium mb-1 text-sm">
									Cơ sở thờ tự
								</p>
								<p className="text-black text-sm">
									Có hệ thống cơ sở thờ tự (chùa, nhà thờ, đền, miếu, v.v.)
								</p>
							</div>

							<div className="bg-purple-100 p-3 rounded-lg">
								<p className="text-black font-medium mb-1 text-sm">
									Tổ chức điều hành
								</p>
								<p className="text-black text-sm">
									Có tổ chức, nhân sự điều hành hoạt động tôn giáo
								</p>
							</div>
						</div>
					</div>

					<div className="w-px bg-purple-200 mx-3"></div>

					<div className="flex-1 pl-3">
						<h3 className="text-lg font-semibold mb-3 text-black">
							Cộng đồng tôn giáo
						</h3>

						<div className="space-y-3 text-sm">
							<div className="bg-purple-50 p-3 rounded-lg">
								<p className="text-black font-medium mb-1 text-sm">
									Tín đồ đông đảo
								</p>
								<p className="text-black text-sm">
									Có đông đảo tín đồ hình thành nên cộng đồng tôn giáo
								</p>
							</div>

							<div className="bg-purple-50 p-3 rounded-lg">
								<p className="text-black font-medium mb-1 text-sm">
									Hiện tượng xã hội - văn hóa
								</p>
								<p className="text-black text-sm">
									Tôn giáo là hiện tượng xã hội - văn hóa do con người sáng tạo
									ra
								</p>
							</div>

							<div className="bg-purple-50 p-3 rounded-lg">
								<p className="text-black font-medium mb-1 text-sm">
									Mục đích sáng tạo
								</p>
								<p className="text-black text-sm">
									Phản ánh khát vọng, ước mơ, và mong muốn lý giải những điều
									chưa hiểu được
								</p>
							</div>

							<div className="bg-purple-50 p-3 rounded-lg">
								<p className="text-black font-medium mb-1 text-sm">
									Sản phẩm lịch sử
								</p>
								<p className="text-black text-sm">
									Là sản phẩm của những điều kiện lịch sử cụ thể
								</p>
							</div>
						</div>
					</div>
				</div>
			</div>
		),
	},
	{
		id: 4,
		title: "Phân biệt các khái niệm",
		bgColor: "bg-gradient-to-br from-yellow-50 to-orange-50",
		content: (
			<div className="w-full h-full flex flex-col">
				<div className="flex items-center justify-between p-4 border-b border-yellow-200">
					<Hammer className="w-8 h-8 text-yellow-600" />
					<h2 className="text-xl font-bold text-black">
						Phân biệt tôn giáo, tín ngưỡng và mê tín
					</h2>
				</div>

				<div className="flex-1 p-6 flex">
					<div className="flex-1 pr-3">
						<div className="space-y-3 text-sm">
							<div className="bg-yellow-100 p-3 rounded-lg">
								<p className="text-black font-bold mb-2 text-sm"> TÔN GIÁO</p>
								<p className="text-black text-sm">
									Hệ thống niềm tin, giáo lý, tổ chức, nghi lễ hoàn chỉnh
								</p>
							</div>

							<div className="bg-yellow-100 p-3 rounded-lg">
								<p className="text-black font-bold mb-2 text-sm"> TÍN NGƯỠNG</p>
								<p className="text-black text-sm">
									Niềm tin mang tính dân gian, đơn giản, gắn với phong tục
								</p>
							</div>

							<div className="bg-yellow-100 p-3 rounded-lg">
								<p className="text-black font-bold mb-2 text-sm">MÊ TÍN</p>
								<p className="text-black text-sm">
									Niềm tin mù quáng, không có cơ sở khoa học
								</p>
							</div>

							<div className="bg-yellow-200 p-3 rounded-lg">
								<p className="text-black font-bold mb-2 text-sm">
									{" "}
									MÊ TÍN DỊ ĐOAN
								</p>
								<p className="text-black text-sm">
									Tin tưởng thái quá vào lực lượng siêu nhiên đến mức cuồng tín,
									mê muội
								</p>
							</div>
						</div>
					</div>

					<div className="w-px bg-yellow-200 mx-3"></div>

					<div className="flex-1 pl-3">
						<h3 className="text-lg font-semibold mb-3 text-black">
							So sánh đặc điểm
						</h3>

						<div className="space-y-3 text-sm">
							<div className="bg-yellow-50 p-3 rounded-lg">
								<p className="text-black font-medium mb-1 text-sm">Tôn giáo</p>
								<p className="text-black text-sm">• Có hệ thống hoàn chỉnh</p>
								<p className="text-black text-sm">• Có tổ chức chính thức</p>
								<p className="text-black text-sm">• Có giáo lý rõ ràng</p>
							</div>

							<div className="bg-yellow-50 p-3 rounded-lg">
								<p className="text-black font-medium mb-1 text-sm">
									Tín ngưỡng
								</p>
								<p className="text-black text-sm">• Mang tính dân gian</p>
								<p className="text-black text-sm">• Gắn với truyền thống</p>
								<p className="text-black text-sm">• Đơn giản, phổ biến</p>
							</div>

							<div className="bg-yellow-50 p-3 rounded-lg">
								<p className="text-black font-medium mb-1 text-sm">Mê tín</p>
								<p className="text-black text-sm">• Thiếu cơ sở khoa học</p>
								<p className="text-black text-sm">• Tin tưởng mù quáng</p>
								<p className="text-black text-sm">• Có thể gây tác hại</p>
							</div>
						</div>
					</div>
				</div>
			</div>
		),
	},
	{
		id: 5,
		title: "Nguồn gốc của tôn giáo",
		bgColor: "bg-gradient-to-br from-red-50 to-pink-50",
		content: (
			<div className="w-full h-full flex flex-col">
				<div className="flex items-center justify-between p-4 border-b border-red-200">
					<Ship className="w-8 h-8 text-red-600" />
					<h2 className="text-xl font-bold text-black">
						II. Nguồn gốc của tôn giáo
					</h2>
				</div>

				<div className="flex-1 p-6 flex">
					<div className="flex-1 pr-3">
						<div className="flex items-center gap-3 mb-4">
							<Lightbulb className="w-8 h-8 text-red-600" />
							<h3 className="text-xl font-bold text-black">
								Ba nguồn gốc chính
							</h3>
						</div>

						<div className="space-y-3 text-sm">
							<div className="bg-red-100 p-3 rounded-lg">
								<p className="text-black font-bold mb-2 text-sm">
									Nguồn gốc tự nhiên, kinh tế - xã hội
								</p>
								<p className="text-black mb-1">
									• Từ sự bất lực của con người trước thiên nhiên (bão, lũ, bệnh
									tật...)
								</p>
								<p className="text-black text-sm">
									• Từ sự bất công trong xã hội có giai cấp, khiến con người tìm
									đến niềm tin siêu nhiên để an ủi
								</p>
							</div>

							<div className="bg-red-100 p-3 rounded-lg">
								<p className="text-black font-bold mb-2 text-sm">
									Nguồn gốc nhận thức
								</p>
								<p className="text-black text-sm">
									Do trình độ nhận thức còn thấp, con người không hiểu được quy
									luật tự nhiên - xã hội nên gán cho "ý chí của thần linh"
								</p>
							</div>

							<div className="bg-red-100 p-3 rounded-lg">
								<p className="text-black font-bold mb-2 text-sm">
									💭 Nguồn gốc tâm lý
								</p>
								<p className="text-black text-sm">
									Xuất phát từ nhu cầu tinh thần: muốn được che chở, an ủi, tìm
									niềm tin khi gặp khổ đau, mất mát
								</p>
							</div>
						</div>
					</div>

					<div className="w-px bg-red-200 mx-3"></div>

					<div className="flex-1 pl-3">
						<h3 className="text-lg font-semibold mb-3 text-black">
							Mối quan hệ giữa các nguồn gốc
						</h3>

						<div className="space-y-3 text-sm">
							<div className="bg-red-50 p-3 rounded-lg">
								<p className="text-black font-medium mb-1 text-sm">
									Tương tác chặt chẽ
								</p>
								<p className="text-black text-sm">
									Ba nguồn gốc này không tách rời mà có mối quan hệ tương tác
									chặt chẽ với nhau
								</p>
							</div>

							<div className="bg-red-50 p-3 rounded-lg">
								<p className="text-black font-medium mb-1 text-sm">
									Điều kiện khách quan
								</p>
								<p className="text-black text-sm">
									Nguồn gốc tự nhiên và kinh tế-xã hội tạo ra điều kiện khách
									quan
								</p>
							</div>

							<div className="bg-red-50 p-3 rounded-lg">
								<p className="text-black font-medium mb-1 text-sm">
									Điều kiện chủ quan
								</p>
								<p className="text-black text-sm">
									Nguồn gốc nhận thức và tâm lý tạo ra điều kiện chủ quan cho sự
									ra đời của tôn giáo
								</p>
							</div>
						</div>

						<div className="bg-red-200 p-3 rounded-lg mt-4">
							<p className="text-xs text-black italic text-center">
								"Tôn giáo ra đời từ sự kết hợp của nhiều yếu tố"
							</p>
						</div>
					</div>
				</div>
			</div>
		),
	},
	{
		id: 6,
		title: "Tính chất của tôn giáo",
		bgColor: "bg-gradient-to-br from-teal-50 to-cyan-50",
		content: (
			<div className="w-full h-full flex flex-col">
				<div className="flex items-center justify-between p-4 border-b border-teal-200">
					<Crown className="w-8 h-8 text-teal-600" />
					<h2 className="text-xl font-bold text-black">
						III. Tính chất của tôn giáo
					</h2>
				</div>

				<div className="flex-1 p-6 flex">
					<div className="flex-1 pr-3">
						<div className="space-y-3 text-sm">
							<div className="bg-teal-100 p-3 rounded-lg">
								<p className="text-black font-bold mb-2 text-sm">
									{" "}
									TÍNH LỊCH SỬ
								</p>
								<p className="text-black mb-1">
									• Tôn giáo ra đời, phát triển và biến đổi cùng với sự phát
									triển của xã hội loài người
								</p>
								<p className="text-black text-sm">
									• Khi điều kiện xã hội thay đổi, vai trò và hình thức tôn giáo
									cũng thay đổi
								</p>
							</div>

							<div className="bg-teal-100 p-3 rounded-lg">
								<p className="text-black font-bold mb-2 text-sm">
									{" "}
									TÍNH QUẦN CHÚNG
								</p>
								<p className="text-black text-sm">
									Tôn giáo tồn tại trong đời sống tinh thần của đông đảo nhân
									dân, nhất là tầng lớp bị áp bức, nghèo khổ
								</p>
							</div>

							<div className="bg-teal-200 p-3 rounded-lg">
								<p className="text-black font-bold mb-2 text-sm">
									{" "}
									TÍNH CHÍNH TRỊ
								</p>
								<p className="text-black mb-1">
									• Tôn giáo có thể bị giai cấp thống trị lợi dụng để phục vụ
									lợi ích chính trị
								</p>
								<p className="text-black text-sm">
									• Tuy nhiên, cũng có thể được định hướng tích cực, góp phần
									củng cố khối đại đoàn kết toàn dân nếu được Nhà nước xã hội
									chủ nghĩa quản lý đúng đắn
								</p>
							</div>
						</div>
					</div>

					<div className="w-px bg-teal-200 mx-3"></div>

					<div className="flex-1 pl-3">
						<h3 className="text-lg font-semibold mb-3 text-black">
							Ý nghĩa của các tính chất
						</h3>

						<div className="space-y-3 text-sm">
							<div className="bg-teal-50 p-3 rounded-lg">
								<p className="text-black font-medium mb-1 text-sm">
									Tính lịch sử
								</p>
								<p className="text-black text-sm">
									Giúp hiểu được sự phát triển và biến đổi của tôn giáo qua các
									thời kỳ lịch sử
								</p>
							</div>

							<div className="bg-teal-50 p-3 rounded-lg">
								<p className="text-black font-medium mb-1 text-sm">
									Tính quần chúng
								</p>
								<p className="text-black text-sm">
									Cho thấy tôn giáo có ảnh hưởng sâu rộng đến đời sống tinh thần
									của nhân dân
								</p>
							</div>

							<div className="bg-teal-50 p-3 rounded-lg">
								<p className="text-black font-medium mb-1 text-sm">
									Tính chính trị
								</p>
								<p className="text-black text-sm">
									Cần có chính sách đúng đắn để phát huy tác dụng tích cực của
									tôn giáo
								</p>
							</div>
						</div>

						<div className="bg-teal-100 p-3 rounded-lg mt-4">
							<p className="text-xs text-black italic text-center">
								"Tôn giáo có vai trò quan trọng trong đời sống xã hội"
							</p>
						</div>
					</div>
				</div>
			</div>
		),
	},

	{
		id: 7,
		title: "Tôn giáo ở Việt Nam - Phần 1",
		bgColor: "bg-gradient-to-br from-emerald-50 to-green-50",
		content: (
			<div className="w-full h-full flex flex-col">
				<div className="flex items-center justify-between p-4 border-b border-emerald-200">
					<Flag className="w-8 h-8 text-emerald-600" />
					<h2 className="text-xl font-bold text-black">
						2.1. Đặc điểm tôn giáo ở Việt Nam
					</h2>
				</div>

				<div className="flex-1 p-6 flex">
					<div className="flex-1 pr-3">
						<div className="space-y-3 text-sm">
							<div className="bg-emerald-100 p-3 rounded-lg">
								<p className="text-black font-bold mb-2 text-sm">
									THỨ NHẤT: QUỐC GIA ĐA TÔN GIÁO
								</p>
								<p className="text-black text-sm">
									Việt Nam là một quốc gia có nhiều tôn giáo
								</p>
							</div>

							<div className="bg-emerald-100 p-3 rounded-lg">
								<p className="text-black font-bold mb-2 text-sm">
									THỨ HAI: ĐA DẠNG VÀ HÒA BÌNH
								</p>
								<p className="text-black text-sm">
									Tôn giáo ở Việt Nam đa dạng, đan xen, chung sống hòa bình và
									không có xung đột, chiến tranh tôn giáo
								</p>
							</div>

							<div className="bg-emerald-100 p-3 rounded-lg">
								<p className="text-black font-bold mb-2 text-sm">
									THỨ BA: TINH THẦN YÊU NƯỚC
								</p>
								<p className="text-black text-sm">
									Tín đồ các tôn giáo Việt Nam phần lớn là nhân dân lao động, có
									lòng yêu nước, tinh thần dân tộc
								</p>
							</div>

							<div className="bg-emerald-200 p-3 rounded-lg">
								<p className="text-black font-bold mb-2 text-sm">
									ĐẶC ĐIỂM NỔI BẬT
								</p>
								<p className="text-black text-sm">
									Đa dạng - Hòa bình - Yêu nước - Đoàn kết
								</p>
							</div>
						</div>
					</div>

					<div className="w-px bg-emerald-200 mx-3"></div>

					<div className="flex-1 pl-3">
						<h3 className="text-lg font-semibold mb-3 text-black">
							Tổng quan về tôn giáo VN
						</h3>

						<div className="space-y-3 text-sm">
							<div className="bg-emerald-50 p-3 rounded-lg">
								<p className="text-black font-medium mb-1 text-sm">
									Đặc điểm 1-3
								</p>
								<p className="text-black text-sm">• Đa tôn giáo</p>
								<p className="text-black text-sm">• Hòa bình, đa dạng</p>
								<p className="text-black text-sm">• Yêu nước, dân tộc</p>
							</div>

							<div className="bg-emerald-50 p-3 rounded-lg">
								<p className="text-black font-medium mb-1 text-sm">Ý nghĩa</p>
								<p className="text-black text-sm">
									• Thể hiện tính đa dạng văn hóa
								</p>
								<p className="text-black text-sm">
									• Góp phần xây dựng đất nước
								</p>
								<p className="text-black text-sm">• Tạo sự đoàn kết dân tộc</p>
							</div>

							<div className="bg-emerald-50 p-3 rounded-lg">
								<p className="text-black font-medium mb-1 text-sm">Thực tiễn</p>
								<p className="text-black text-sm">
									• Không có xung đột tôn giáo
								</p>
								<p className="text-black text-sm">• Cùng tham gia xây dựng</p>
								<p className="text-black text-sm">• Hòa hợp dân tộc</p>
							</div>
						</div>
					</div>
				</div>
			</div>
		),
	},
	{
		id: 8,
		title: "Tôn giáo ở Việt Nam - Phần 2",
		bgColor: "bg-gradient-to-br from-cyan-50 to-blue-50",
		content: (
			<div className="w-full h-full flex flex-col p-6">
				<div className="flex items-center justify-between mb-6">
					<Badge variant="secondary" className="text-cyan-700">
						<Crown className="w-4 h-4 mr-2" />
						Đặc điểm tôn giáo (tiếp)
					</Badge>
					<Progress value={90} className="w-24" />
				</div>

				<div className="flex-1 flex gap-6">
					<Card className="flex-1 bg-white/80 backdrop-blur-sm">
						<CardHeader className="pb-4">
							<CardTitle className="text-base font-bold text-black">
								Đặc điểm còn lại
							</CardTitle>
						</CardHeader>
						<CardContent>
							<div className="space-y-4">
								<Card className="bg-cyan-50 border-cyan-200">
									<CardHeader className="pb-3">
										<CardTitle className="text-sm font-bold text-black flex items-center gap-2">
											<Users className="w-4 h-4 text-cyan-600" />
											Thứ tư: Vai trò chức sắc
										</CardTitle>
									</CardHeader>
									<CardContent>
										<p className="text-black text-xs">
											Hàng ngũ chức sắc các tôn giáo có vai trò, vị trí quan
											trọng trong giáo hội, có uy tín, ảnh hưởng với tín đồ
										</p>
									</CardContent>
								</Card>

								<Card className="bg-cyan-50/70 border-cyan-100">
									<CardHeader className="pb-3">
										<CardTitle className="text-sm font-bold text-black flex items-center gap-2">
											<Ship className="w-4 h-4 text-cyan-600" />
											Thứ năm: Quan hệ quốc tế
										</CardTitle>
									</CardHeader>
									<CardContent>
										<p className="text-black text-xs">
											Các tôn giáo ở Việt Nam đều có quan hệ với các tổ chức, cá
											nhân tôn giáo ở nước ngoài
										</p>
									</CardContent>
								</Card>
							</div>
						</CardContent>
					</Card>

					<Separator orientation="vertical" className="h-auto" />

					<Card className="flex-1 bg-white/80 backdrop-blur-sm">
						<CardHeader className="pb-4">
							<CardTitle className="text-base font-bold text-black flex items-center gap-2">
								<Target className="w-5 h-5 text-cyan-600" />
								Tổng kết đặc điểm
							</CardTitle>
						</CardHeader>
						<CardContent>
							<div className="space-y-3">
								<div className="flex items-center gap-2">
									<Badge variant="default" className="text-xs">
										1
									</Badge>
									<p className="text-black text-xs">Đa tôn giáo</p>
								</div>
								<div className="flex items-center gap-2">
									<Badge variant="default" className="text-xs">
										2
									</Badge>
									<p className="text-black text-xs">Hòa bình, đa dạng</p>
								</div>
								<div className="flex items-center gap-2">
									<Badge variant="default" className="text-xs">
										3
									</Badge>
									<p className="text-black text-xs">Yêu nước, dân tộc</p>
								</div>
								<div className="flex items-center gap-2">
									<Badge variant="default" className="text-xs">
										4
									</Badge>
									<p className="text-black text-xs">Chức sắc có uy tín</p>
								</div>
								<div className="flex items-center gap-2">
									<Badge variant="default" className="text-xs">
										5
									</Badge>
									<p className="text-black text-xs">Quan hệ quốc tế</p>
								</div>
							</div>

							<Separator className="my-4" />

							<Card className="bg-cyan-100 border-cyan-300">
								<CardContent className="p-3 text-center">
									<p className="text-xs text-black italic">
										"Tôn giáo Việt Nam: Đa dạng, hòa bình, yêu nước"
									</p>
								</CardContent>
							</Card>
						</CardContent>
					</Card>
				</div>
			</div>
		),
	},
	{
		id: 9,
		title: "Chính sách tôn giáo của Đảng, Nhà nước",
		bgColor: "bg-gradient-to-br from-rose-50 to-red-50",
		content: (
			<div className="w-full h-full flex flex-col">
				<div className="flex items-center justify-between p-4 border-b border-rose-200">
					<BookOpen className="w-8 h-8 text-rose-600" />
					<h2 className="text-xl font-bold text-black">
						2.2. Chính sách của Đảng, Nhà nước
					</h2>
				</div>

				<div className="flex-1 p-6 flex">
					<div className="flex-1 pr-3">
						<div className="space-y-3 text-sm">
							<div className="bg-rose-100 p-3 rounded-lg">
								<p className="text-black font-bold mb-2 text-sm">
									QUAN ĐIỂM CƠ BẢN
								</p>
								<p className="text-black text-sm">
									Tín ngưỡng, tôn giáo là nhu cầu tinh thần của một bộ phận nhân
									dân, đang và sẽ tồn tại cùng dân tộc trong quá trình xây dựng
									chủ nghĩa xã hội ở nước ta
								</p>
							</div>

							<div className="bg-rose-100 p-3 rounded-lg">
								<p className="text-black font-bold mb-2 text-sm">
									CHÍNH SÁCH ĐẠI ĐOÀN KẾT
								</p>
								<p className="text-black text-sm">
									Đảng, Nhà nước thực hiện nhất quán chính sách đại đoàn kết dân
									tộc. Vấn đề theo đạo và truyền đạo là quyền tự do của công dân
								</p>
							</div>

							<div className="bg-rose-100 p-3 rounded-lg">
								<p className="text-black font-bold mb-2 text-sm">
									NGUYÊN TẮC CƠ BẢN
								</p>
								<p className="text-black text-sm">
									Tôn trọng quyền tự do tín ngưỡng, tôn giáo của công dân
								</p>
							</div>

							<div className="bg-rose-200 p-3 rounded-lg">
								<p className="text-black font-bold mb-2 text-sm">
									BẢO VỆ QUYỀN LỢI
								</p>
								<p className="text-black text-sm">
									Bảo vệ các hoạt động tín ngưỡng, tôn giáo bình thường, hợp
									pháp
								</p>
							</div>
						</div>
					</div>

					<div className="w-px bg-rose-200 mx-3"></div>

					<div className="flex-1 pl-3">
						<h3 className="text-lg font-semibold mb-3 text-black">
							Mục tiêu và phương hướng
						</h3>

						<div className="space-y-3 text-sm">
							<div className="bg-rose-50 p-3 rounded-lg">
								<p className="text-black font-medium mb-1 text-sm">
									Đoàn kết dân tộc
								</p>
								<p className="text-black text-sm">
									• Tạo sự đoàn kết giữa các tôn giáo
								</p>
								<p className="text-black text-sm">
									• Hòa hợp tôn giáo - dân tộc
								</p>
								<p className="text-black text-sm">
									• Xây dựng khối đại đoàn kết
								</p>
							</div>

							<div className="bg-rose-50 p-3 rounded-lg">
								<p className="text-black font-medium mb-1 text-sm">
									Phát triển đất nước
								</p>
								<p className="text-black text-sm">
									• Huy động sức mạnh tôn giáo
								</p>
								<p className="text-black text-sm">
									• Tham gia xây dựng đất nước
								</p>
								<p className="text-black text-sm">
									• Góp phần phát triển kinh tế
								</p>
							</div>

							<div className="bg-rose-50 p-3 rounded-lg">
								<p className="text-black font-medium mb-1 text-sm">
									Bảo đảm quyền lợi
								</p>
								<p className="text-black text-sm">
									• Tự do tín ngưỡng, tôn giáo
								</p>
								<p className="text-black text-sm">
									• Bình đẳng trước pháp luật
								</p>
								<p className="text-black text-sm">• Không phân biệt tôn giáo</p>
							</div>
						</div>

						<div className="bg-rose-200 p-3 rounded-lg mt-4">
							<p className="text-xs text-black italic text-center">
								"Đoàn kết - Hòa hợp - Phát triển"
							</p>
						</div>
					</div>
				</div>
			</div>
		),
	},
	{
		id: 10,
		title: "Đổi mới tư duy về tôn giáo của Đảng",
		bgColor: "bg-gradient-to-br from-violet-50 to-purple-50",
		content: (
			<div className="w-full h-full flex flex-col">
				<div className="flex items-center justify-between p-4 border-b border-violet-200">
					<History className="w-8 h-8 text-violet-600" />
					<h2 className="text-xl font-bold text-black">
						Đổi mới tư duy về tôn giáo của Đảng
					</h2>
				</div>

				<div className="flex-1 p-6 flex">
					<div className="flex-1 pr-3">
						<div className="space-y-3 text-sm">
							<div className="bg-violet-100 p-3 rounded-lg">
								<p className="text-black font-bold mb-2 text-sm">
									CƠ SỞ LÝ LUẬN
								</p>
								<p className="text-black text-sm">
									Đảng đổi mới tư duy về tôn giáo theo Mác–Lênin, tư tưởng Hồ
									Chí Minh
								</p>
							</div>

							<div className="bg-violet-100 p-3 rounded-lg">
								<p className="text-black font-bold mb-2 text-sm">
									MỐC THỜI GIAN QUAN TRỌNG
								</p>
								<p className="text-black text-sm">
									• Nghị quyết 24 (1990) - Bước đầu đổi mới
								</p>
								<p className="text-black text-sm">
									• Nghị quyết 25 (2003) - Hoàn thiện quan điểm
								</p>
								<p className="text-black text-sm">
									• Đại hội XI - Khẳng định và phát triển
								</p>
							</div>

							<div className="bg-violet-100 p-3 rounded-lg">
								<p className="text-black font-bold mb-2 text-sm">
									KHẲNG ĐỊNH QUAN TRỌNG
								</p>
								<p className="text-black text-sm">
									Tôn giáo còn tồn tại lâu dài trong thời kỳ quá độ lên chủ
									nghĩa xã hội
								</p>
							</div>

							<div className="bg-violet-200 p-3 rounded-lg">
								<p className="text-black font-bold mb-2 text-sm">
									NHẬN THỨC MỚI
								</p>
								<p className="text-black text-sm">
									Nhìn nhận tôn giáo là nhu cầu tinh thần của một bộ phận nhân
									dân
								</p>
							</div>
						</div>
					</div>

					<div className="w-px bg-violet-200 mx-3"></div>

					<div className="flex-1 pl-3">
						<h3 className="text-lg font-semibold mb-3 text-black">
							Những điểm đổi mới cơ bản
						</h3>

						<div className="space-y-3 text-sm">
							<div className="bg-violet-50 p-3 rounded-lg">
								<p className="text-black font-medium mb-1 text-sm">
									Điểm tương đồng
								</p>
								<p className="text-black text-sm">
									• Nêu "điểm tương đồng" giữa tôn giáo và mục tiêu
								</p>
								<p className="text-black text-sm">• "Dân giàu, nước mạnh"</p>
								<p className="text-black text-sm">
									• "Dân chủ, công bằng, văn minh"
								</p>
							</div>

							<div className="bg-violet-50 p-3 rounded-lg">
								<p className="text-black font-medium mb-1 text-sm">
									Phát huy giá trị
								</p>
								<p className="text-black text-sm">
									• Giá trị đạo đức, văn hóa tôn giáo
								</p>
								<p className="text-black text-sm">
									• Tín ngưỡng thờ cúng tổ tiên
								</p>
								<p className="text-black text-sm">
									• Khuyến khích "tốt đời, đẹp đạo"
								</p>
							</div>

							<div className="bg-violet-50 p-3 rounded-lg">
								<p className="text-black font-medium mb-1 text-sm">
									Công tác tôn giáo
								</p>
								<p className="text-black text-sm">
									• Đáp ứng nhu cầu chính đáng
								</p>
								<p className="text-black text-sm">• Đấu tranh chống lợi dụng</p>
								<p className="text-black text-sm">
									• Trách nhiệm của cả hệ thống chính trị
								</p>
							</div>
						</div>

						<div className="bg-violet-200 p-3 rounded-lg mt-4">
							<p className="text-xs text-black italic text-center">
								"Mọi hoạt động phải tuân thủ pháp luật"
							</p>
						</div>
					</div>
				</div>

				{/* Nguồn */}
				<div className="px-6 pb-4">
					<div className="bg-violet-50 border-t border-violet-200 p-3 rounded-b-lg">
						<p className="text-xs text-black">
							<span className="font-medium">Nguồn:</span>{" "}
							<a
								href="https://tulieuvankien.dangcongsan.vn/van-kien-tu-lieu-ve-dang/gioi-thieu-van-kien-dang/van-de-ton-giao-tin-nguong-trong-thoi-ky-qua-do-len-chu-nghia-xa-hoi-theo-tinh-than-cua-dai-hoi-xipgs-ts-nguyen-830"
								target="_blank"
								rel="noopener noreferrer"
								className="text-violet-600 hover:text-violet-800 underline"
							>
								tulieuvankien.dangcongsan.vn
							</a>
						</p>
					</div>
				</div>
			</div>
		),
	},
	{
		id: 11,
		title: "Vấn đề tôn giáo theo Đại hội XIII",
		bgColor: "bg-gradient-to-br from-indigo-50 to-blue-50",
		content: (
			<div className="w-full h-full flex flex-col">
				<div className="flex items-center justify-between p-4 border-b border-indigo-200">
					<BookOpen className="w-8 h-8 text-indigo-600" />
					<h2 className="text-xl font-bold text-black">
						Vấn đề tôn giáo theo Đại hội XIII
					</h2>
				</div>

				<div className="flex-1 p-6 flex">
					<div className="flex-1 pr-3">
						<div className="space-y-3 text-sm">
							<div className="bg-indigo-100 p-3 rounded-lg">
								<p className="text-black font-bold mb-2 text-sm">
									KHẲNG ĐỊNH CƠ BẢN
								</p>
								<p className="text-black text-sm">
									Đảng khẳng định tôn giáo tồn tại lâu dài, là nhu cầu tinh thần
									của một bộ phận nhân dân
								</p>
							</div>

							<div className="bg-indigo-100 p-3 rounded-lg">
								<p className="text-black font-bold mb-2 text-sm">
									ĐIỂM MỚI QUAN TRỌNG
								</p>
								<p className="text-black text-sm">
									Lần đầu tiên nhấn mạnh phát huy các "nguồn lực tôn giáo" (vật
									chất và tinh thần) cho sự phát triển đất nước
								</p>
							</div>

							<div className="bg-indigo-100 p-3 rounded-lg">
								<p className="text-black font-bold mb-2 text-sm">
									CHÍNH SÁCH TÔN GIÁO
								</p>
								<p className="text-black text-sm">
									Vận động, đoàn kết, tập hợp chức sắc, tín đồ "sống tốt đời,
									đẹp đạo", đồng hành cùng dân tộc
								</p>
							</div>

							<div className="bg-indigo-200 p-3 rounded-lg">
								<p className="text-black font-bold mb-2 text-sm">
									QUAN ĐIỂM KIÊN QUYẾT
								</p>
								<p className="text-black text-sm">
									Tôn trọng tự do tín ngưỡng nhưng chống lợi dụng tôn giáo để
									chia rẽ, phá hoại khối đại đoàn kết dân tộc
								</p>
							</div>
						</div>
					</div>

					<div className="w-px bg-indigo-200 mx-3"></div>

					<div className="flex-1 pl-3">
						<h3 className="text-lg font-semibold mb-3 text-black">
							Đóng góp của tôn giáo
						</h3>

						<div className="space-y-3 text-sm">
							<div className="bg-indigo-50 p-3 rounded-lg">
								<p className="text-black font-medium mb-1 text-sm">
									Hoạt động từ thiện
								</p>
								<p className="text-black text-sm">• Hàng trăm cơ sở từ thiện</p>
								<p className="text-black text-sm">• Chăm sóc người yếu thế</p>
								<p className="text-black text-sm">
									• Hỗ trợ người nghèo, khuyết tật
								</p>
							</div>

							<div className="bg-indigo-50 p-3 rounded-lg">
								<p className="text-black font-medium mb-1 text-sm">
									Đóng góp tôn giáo
								</p>
								<p className="text-black text-sm">• Hàng trăm cơ sở từ thiện</p>
								<p className="text-black text-sm">• Chăm sóc người yếu thế</p>
								<p className="text-black text-sm">
									• Ủng hộ phòng chống Covid-19
								</p>
							</div>

							<div className="bg-indigo-50 p-3 rounded-lg">
								<p className="text-black font-medium mb-1 text-sm">
									Quan điểm kiên quyết
								</p>
								<p className="text-black text-sm">
									• Tôn trọng tự do tín ngưỡng
								</p>
								<p className="text-black text-sm">
									• Chống lợi dụng tôn giáo chia rẽ
								</p>
								<p className="text-black text-sm">
									• Xử lý nghiêm minh vi phạm
								</p>
							</div>
						</div>

						<div className="bg-indigo-200 p-3 rounded-lg mt-4">
							<p className="text-xs text-black italic text-center">
								"Phát huy nội lực dân tộc và tôn giáo"
							</p>
						</div>
					</div>
				</div>

				{/* Nguồn */}
				<div className="px-6 pb-4">
					<div className="bg-indigo-50 border-t border-indigo-200 p-3 rounded-b-lg">
						<p className="text-xs text-black">
							<span className="font-medium">Nguồn:</span>{" "}
							<a
								href="https://www.quanlynhanuoc.vn/2023/12/05/van-de-dan-toc-ton-giao-theo-quan-diem-dai-hoi-xiii-cua-dang/"
								target="_blank"
								rel="noopener noreferrer"
								className="text-indigo-600 hover:text-indigo-800 underline"
							>
								quanlynhanuoc.vn
							</a>
						</p>
					</div>
				</div>
			</div>
		),
	},
	{
		id: 12,
		title: "Tình hình tôn giáo ở Việt Nam hiện nay",
		bgColor: "bg-gradient-to-br from-emerald-50 to-teal-50",
		content: (
			<div className="w-full h-full flex flex-col">
				<div className="flex items-center justify-between p-4 border-b border-emerald-200">
					<Flag className="w-8 h-8 text-emerald-600" />
					<h2 className="text-xl font-bold text-black">
						Tình hình tôn giáo ở Việt Nam hiện nay
					</h2>
				</div>

				<div className="flex-1 p-6 flex">
					<div className="flex-1 pr-3">
						<div className="space-y-3 text-sm">
							<div className="bg-emerald-100 p-3 rounded-lg">
								<p className="text-black font-bold mb-2 text-sm">
									ĐẶC ĐIỂM CHUNG
								</p>
								<p className="text-black text-sm">
									Việt Nam là quốc gia đa tôn giáo, hình thành từ giao lưu văn
									hóa khu vực và thế giới
								</p>
							</div>

							<div className="bg-emerald-100 p-3 rounded-lg">
								<p className="text-black font-bold mb-2 text-sm">TÍN NGƯỠNG</p>
								<p className="text-black text-sm">
									• ~95% dân số có niềm tin tín ngưỡng/tôn giáo
								</p>
								<p className="text-black text-sm">
									• {">"}8.000 lễ hội (đa số dân gian)
								</p>
								<p className="text-black text-sm">
									• Tín ngưỡng bản địa đa thần, nổi bật thờ Mẫu
								</p>
							</div>

							<div className="bg-emerald-100 p-3 rounded-lg">
								<p className="text-black font-bold mb-2 text-sm">TÔN GIÁO</p>
								<p className="text-black text-sm">
									• 41 tổ chức thuộc 16 tôn giáo được công nhận
								</p>
								<p className="text-black text-sm">
									• ~27,7 triệu tín đồ (≈27,7% dân số)
								</p>
								<p className="text-black text-sm">
									• {">"}54,5 nghìn chức sắc, ~29,8 nghìn cơ sở thờ tự
								</p>
							</div>

							<div className="bg-emerald-200 p-3 rounded-lg">
								<p className="text-black font-bold mb-2 text-sm">
									VẤN ĐỀ ĐẶT RA
								</p>
								<p className="text-black text-sm">
									Mất đoàn kết nội bộ, mê tín trục lợi, vi phạm đất đai, "tà
									đạo" lợi dụng
								</p>
							</div>
						</div>
					</div>

					<div className="w-px bg-emerald-200 mx-3"></div>

					<div className="flex-1 pl-3">
						<h3 className="text-lg font-semibold mb-3 text-black">
							Chính sách và thành tựu
						</h3>

						<div className="space-y-3 text-sm">
							<div className="bg-emerald-50 p-3 rounded-lg">
								<p className="text-black font-medium mb-1 text-sm">
									Đặc điểm nổi bật
								</p>
								<p className="text-black text-sm">
									• Nhiều tôn giáo nhưng không có quốc đạo
								</p>
								<p className="text-black text-sm">• Quan hệ quốc tế đa dạng</p>
								<p className="text-black text-sm">
									• Tổ chức giáo hội chặt chẽ
								</p>
							</div>

							<div className="bg-emerald-50 p-3 rounded-lg">
								<p className="text-black font-medium mb-1 text-sm">
									Pháp luật & thực thi
								</p>
								<p className="text-black text-sm">
									• Luật Tín ngưỡng, tôn giáo (2016, hiệu lực 2018)
								</p>
								<p className="text-black text-sm">
									• NĐ 95/2023 thay NĐ 162/2017
								</p>
								<p className="text-black text-sm">
									• 64 cơ sở đào tạo chức sắc
								</p>
							</div>

							<div className="bg-emerald-50 p-3 rounded-lg">
								<p className="text-black font-medium mb-1 text-sm">
									An sinh xã hội
								</p>
								<p className="text-black text-sm">• Hàng trăm cơ sở từ thiện</p>
								<p className="text-black text-sm">
									• Đóng góp lớn trong thiên tai, COVID-19
								</p>
								<p className="text-black text-sm">
									• Thu hẹp khoảng cách xã hội
								</p>
							</div>
						</div>

						<div className="bg-emerald-200 p-3 rounded-lg mt-4">
							<p className="text-xs text-black italic text-center">
								"Nhà nước thế tục, tôn trọng đa dạng tôn giáo"
							</p>
						</div>
					</div>
				</div>
			</div>
		),
	},
];

export default function Flipbook() {
	const [currentPage, setCurrentPage] = useState(0);
	const [isFlipping, setIsFlipping] = useState(false);

	const nextPage = () => {
		if (currentPage < pages.length - 1 && !isFlipping) {
			setIsFlipping(true);
			setTimeout(() => {
				setCurrentPage(currentPage + 1);
				setIsFlipping(false);
			}, 300);
		}
	};

	const prevPage = () => {
		if (currentPage > 0 && !isFlipping) {
			setIsFlipping(true);
			setTimeout(() => {
				setCurrentPage(currentPage - 1);
				setIsFlipping(false);
			}, 300);
		}
	};

	const goToPage = (pageIndex: number) => {
		if (pageIndex !== currentPage && !isFlipping) {
			setIsFlipping(true);
			setTimeout(() => {
				setCurrentPage(pageIndex);
				setIsFlipping(false);
			}, 300);
		}
	};

	return (
		<div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center p-4">
			<div className="max-w-5xl w-full">
				<div className="relative bg-white/50 backdrop-blur-sm border-0 shadow-2xl rounded-xl">
					<div className="w-[900px] h-[650px] mx-auto relative">
						<div
							className={`
                 absolute inset-0 w-full h-full rounded-xl shadow-lg
                 ${pages[currentPage].bgColor}
                 transition-all duration-300 ease-in-out
                 ${isFlipping ? "scale-95 opacity-80" : "scale-100 opacity-100"}
               `}
						>
							<div className="absolute inset-0 rounded-xl overflow-hidden flex items-center justify-center">
								<div className="w-full h-full flex items-center justify-center">
									{pages[currentPage].content}
								</div>
							</div>
						</div>
					</div>

					{/* Navigation Controls */}
					<div className="p-6">
						<div className="flex items-center justify-between mb-4">
							<Button
								variant="outline"
								size="sm"
								onClick={prevPage}
								disabled={currentPage === 0 || isFlipping}
								className="flex items-center gap-2 hover:bg-blue-600"
							>
								<ChevronLeft className="w-4 h-4" />
								Trang trước
							</Button>

							{/* Page Indicators */}
							<div className="flex items-center gap-3">
								{pages.map((page, index) => (
									<Button
										key={index}
										variant={index === currentPage ? "default" : "outline"}
										size="sm"
										onClick={() => goToPage(index)}
										disabled={isFlipping}
										className={`
                       w-8 h-8 p-0 rounded-full transition-all duration-300
                       ${index === currentPage ? "scale-110" : ""}
                     `}
									>
										{index + 1}
									</Button>
								))}
							</div>

							<Button
								variant="outline"
								size="sm"
								onClick={nextPage}
								disabled={currentPage === pages.length - 1 || isFlipping}
								className="flex items-center gap-2 hover:bg-blue-600"
							>
								Trang sau
								<ChevronRight className="w-4 h-4" />
							</Button>
						</div>

						{/* Page Info */}
						<div className="flex items-center justify-center gap-4">
							<Badge variant="secondary" className="text-xs">
								Trang {currentPage + 1} / {pages.length}
							</Badge>
							<Separator orientation="vertical" className="h-4" />
							<Badge variant="outline" className="text-xs">
								{pages[currentPage].title}
							</Badge>
							<Separator orientation="vertical" className="h-4" />
							<div className="flex items-center gap-1">
								<Progress
									value={((currentPage + 1) / pages.length) * 100}
									className="w-20 h-2"
								/>
								<span className="text-xs text-muted-foreground ml-2">
									{Math.round(((currentPage + 1) / pages.length) * 100)}%
								</span>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
