export default function HowItWorks() {
  const steps = [
    {
      step: "01",
      title: "Nhập thông tin",
      description:
        "Cung cấp thông tin về người nhận: tuổi, giới tính, sở thích, mối quan hệ và ngân sách của bạn",
      icon: "📝",
      details: [
        "Tuổi và giới tính",
        "Sở thích & tính cách",
        "Mối quan hệ với bạn",
        "Ngân sách dự kiến",
        "Dịp đặc biệt",
      ],
    },
    {
      step: "02",
      title: "AI phân tích",
      description:
        "Hệ thống AI thông minh phân tích hàng nghìn sản phẩm và xu hướng để tìm ra gợi ý phù hợp nhất",
      icon: "🤖",
      details: [
        "Phân tích tâm lý học",
        "So sánh xu hướng",
        "Đối chiếu ngân sách",
        "Lọc theo dịp",
        "Tính toán độ phù hợp",
      ],
    },
    {
      step: "03",
      title: "Nhận gợi ý",
      description:
        "Nhận danh sách những món quà được AI chọn lọc kèm lý do tại sao chúng phù hợp với người nhận",
      icon: "🎁",
      details: [
        "Gợi ý cá nhân hóa",
        "Giải thích lý do",
        "Nhiều lựa chọn",
        "Đường link mua hàng",
        "Đánh giá độ phù hợp",
      ],
    },
    {
      step: "04",
      title: "Dịch vụ thêm",
      description:
        "Chọn thêm dịch vụ gói quà đẹp, viết thiệp tay, giao hàng nhanh để tạo nên bất ngờ hoàn hảo",
      icon: "✨",
      details: [
        "Gói quà cao cấp",
        "Thiệp viết tay",
        "Giao hàng nhanh",
        "Chọn thời gian giao",
        "Dịch vụ bất ngờ",
      ],
    },
  ];

  return (
    <section id="how-it-works" className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#001f3f]">
            ⚙️ GiftAI hoạt động như thế nào?
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Từ thông tin đơn giản đến món quà hoàn hảo - chỉ trong 4 bước đơn
            giản
          </p>
        </div>

        {/* Steps */}
        <div className="space-y-16">
          {steps.map((step, index) => (
            <div
              key={index}
              className={`flex flex-col ${
                index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
              } items-center gap-12`}
            >
              {/* Content */}
              <div className="flex-1 space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-gradient-to-r from-[#FFD700] to-[#FFA500] rounded-full flex items-center justify-center text-[#001f3f] font-bold text-xl">
                    {step.step}
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-[#001f3f] mb-2">
                      {step.icon} {step.title}
                    </h3>
                    <p className="text-gray-600 text-lg">{step.description}</p>
                  </div>
                </div>

                {/* Details */}
                <div className="bg-gradient-to-br from-[#FFD700]/10 to-[#FFA500]/10 rounded-2xl p-6">
                  <h4 className="font-semibold text-[#001f3f] mb-4">
                    Chi tiết bước {step.step}:
                  </h4>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {step.details.map((detail, detailIndex) => (
                      <li
                        key={detailIndex}
                        className="flex items-center gap-2 text-sm text-gray-700"
                      >
                        <div className="w-2 h-2 bg-[#FFD700] rounded-full"></div>
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Visual */}
              <div className="flex-1 flex justify-center">
                <div className="relative">
                  {/* Main Circle */}
                  <div className="w-64 h-64 bg-gradient-to-br from-[#FFD700] to-[#FFA500] rounded-full flex items-center justify-center text-6xl shadow-2xl">
                    {step.icon}
                  </div>

                  {/* Floating Elements */}
                  <div className="absolute -top-4 -right-4 w-12 h-12 bg-[#001f3f] rounded-full flex items-center justify-center text-white font-bold text-sm animate-bounce">
                    {step.step}
                  </div>

                  {index < steps.length - 1 && (
                    <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 text-4xl text-[#FFD700] animate-pulse">
                      ↓
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Benefits */}
        <div className="mt-20 bg-gradient-to-r from-[#001f3f] to-[#003366] rounded-3xl p-8 text-white">
          <div className="text-center mb-12">
            <h3 className="text-2xl font-bold mb-4">🏆 Tại sao chọn GiftAI?</h3>
            <p className="text-gray-200">
              Những lợi ích vượt trội khi sử dụng dịch vụ của chúng tôi
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-[#FFD700] rounded-full flex items-center justify-center text-2xl mx-auto mb-4">
                ⚡
              </div>
              <h4 className="font-bold mb-2">Siêu nhanh</h4>
              <p className="text-gray-200 text-sm">
                Chỉ 60 giây để có được gợi ý quà hoàn hảo
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-[#FFD700] rounded-full flex items-center justify-center text-2xl mx-auto mb-4">
                🧠
              </div>
              <h4 className="font-bold mb-2">Thông minh</h4>
              <p className="text-gray-200 text-sm">
                AI phân tích tâm lý và xu hướng để gợi ý chính xác
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-[#FFD700] rounded-full flex items-center justify-center text-2xl mx-auto mb-4">
                💝
              </div>
              <h4 className="font-bold mb-2">Cá nhân hóa</h4>
              <p className="text-gray-200 text-sm">
                Mỗi gợi ý đều được tùy chỉnh riêng cho từng người
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <h3 className="text-2xl font-bold mb-4 text-[#001f3f]">
            Sẵn sàng tìm món quà hoàn hảo?
          </h3>
          <button className="bg-gradient-to-r from-[#FFD700] to-[#FFA500] text-[#001f3f] px-8 py-4 rounded-full font-bold text-lg hover:from-[#001f3f] hover:to-[#003366] hover:text-white transition-all duration-300 transform hover:scale-105 shadow-lg">
            🎯 Bắt đầu ngay bây giờ
          </button>
        </div>
      </div>
    </section>
  );
}
