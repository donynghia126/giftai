export default function BlogSection() {
  const blogPosts = [
    {
      title: "Top 10 món quà sinh nhật cho bạn gái khiến cô ấy tan chảy",
      excerpt:
        "Khám phá những ý tưởng quà tặng độc đáo và ý nghĩa để làm cho ngày sinh nhật của bạn gái trở nên đặc biệt...",
      image:
        "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      category: "Sinh nhật",
      readTime: "5 phút đọc",
      date: "15 Tháng 7, 2025",
    },
    {
      title: "Quà Valentine cho người yêu: Từ cổ điển đến hiện đại",
      excerpt:
        "Làm thế nào để chọn món quà Valentine hoàn hảo dựa trên tính cách và sở thích của nửa kia...",
      image:
        "https://images.unsplash.com/photo-1518199266791-5375a83190b7?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      category: "Valentine",
      readTime: "7 phút đọc",
      date: "10 Tháng 7, 2025",
    },
    {
      title: "Quà tặng cho mẹ: Những món quà ý nghĩa nhất năm 2025",
      excerpt:
        "Danh sách những món quà thiết thực và đầy yêu thương dành riêng cho người phụ nữ quan trọng nhất...",
      image:
        "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      category: "Gia đình",
      readTime: "6 phút đọc",
      date: "5 Tháng 7, 2025",
    },
    {
      title: "Tâm lý học trong việc chọn quà: Bí quyết từ các chuyên gia",
      excerpt:
        "Hiểu được tâm lý người nhận quà sẽ giúp bạn chọn được món quà không chỉ đẹp mà còn đúng tâm ý...",
      image:
        "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      category: "Tâm lý học",
      readTime: "8 phút đọc",
      date: "1 Tháng 7, 2025",
    },
    {
      title: "Quà tặng đồng nghiệp: Cân bằng giữa chuyên nghiệp và thân thiện",
      excerpt:
        "Những gợi ý thông minh để tặng quà đồng nghiệp trong các dịp đặc biệt mà vẫn giữ được sự chuyên nghiệp...",
      image:
        "https://images.unsplash.com/photo-1511988617509-a57c8a288659?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      category: "Công việc",
      readTime: "4 phút đọc",
      date: "28 Tháng 6, 2025",
    },
    {
      title: "Xu hướng quà tặng 2025: Từ công nghệ đến trải nghiệm",
      excerpt:
        "Cập nhật những xu hướng quà tặng mới nhất năm 2025, từ gadget công nghệ đến những trải nghiệm độc đáo...",
      image:
        "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      category: "Xu hướng",
      readTime: "6 phút đọc",
      date: "25 Tháng 6, 2025",
    },
  ];

  return (
    <section
      id="blog"
      className="py-16 bg-gradient-to-br from-[#F0F8FF] to-[#FFFDD0]"
    >
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-[#001f3f]">
            📚 Bí quyết chọn quà từ chuyên gia
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Khám phá những bài viết hữu ích về nghệ thuật tặng quà, tâm lý học
            và xu hướng mới nhất
          </p>
        </div>

        {/* Featured Post */}
        <div className="mb-12">
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden hover:shadow-3xl transition-all duration-300">
            <div className="md:flex">
              <div className="md:w-1/2">
                <img
                  src={blogPosts[0].image}
                  alt={blogPosts[0].title}
                  className="w-full h-64 md:h-full object-cover"
                />
              </div>
              <div className="md:w-1/2 p-8">
                <div className="flex items-center gap-4 mb-4">
                  <span className="bg-[#FFD700] text-[#001f3f] px-3 py-1 rounded-full text-sm font-bold">
                    ⭐ Nổi bật
                  </span>
                  <span className="text-gray-500 text-sm">
                    {blogPosts[0].category}
                  </span>
                  <span className="text-gray-500 text-sm">•</span>
                  <span className="text-gray-500 text-sm">
                    {blogPosts[0].readTime}
                  </span>
                </div>
                <h3 className="text-2xl font-bold mb-4 text-[#001f3f] hover:text-[#FFD700] transition-colors cursor-pointer">
                  {blogPosts[0].title}
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {blogPosts[0].excerpt}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-gray-500 text-sm">
                    {blogPosts[0].date}
                  </span>
                  <button className="bg-gradient-to-r from-[#FFD700] to-[#FFA500] text-[#001f3f] px-6 py-2 rounded-full font-bold hover:from-[#001f3f] hover:to-[#003366] hover:text-white transition-all duration-300">
                    Đọc tiếp →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Blog Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.slice(1).map((post, index) => (
            <article
              key={index}
              className="bg-white rounded-2xl shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 overflow-hidden cursor-pointer"
            >
              <div className="relative">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-3 left-3 bg-[#FFD700] text-[#001f3f] px-3 py-1 rounded-full text-xs font-bold">
                  {post.category}
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center gap-2 mb-3 text-sm text-gray-500">
                  <span>{post.date}</span>
                  <span>•</span>
                  <span>{post.readTime}</span>
                </div>

                <h3 className="text-lg font-bold mb-3 text-[#001f3f] hover:text-[#FFD700] transition-colors line-clamp-2">
                  {post.title}
                </h3>

                <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                  {post.excerpt}
                </p>

                <button className="text-[#FFD700] hover:text-[#001f3f] font-medium text-sm transition-colors">
                  Đọc thêm →
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <button className="bg-gradient-to-r from-[#001f3f] to-[#003366] text-white px-8 py-3 rounded-full font-bold hover:from-[#FFD700] hover:to-[#FFA500] hover:text-[#001f3f] transition-all duration-300 transform hover:scale-105">
            📖 Xem tất cả bài viết
          </button>
        </div>

        {/* Newsletter Signup */}
        <div className="mt-16 bg-gradient-to-r from-[#001f3f] to-[#003366] rounded-3xl p-8 text-center text-white">
          <h3 className="text-2xl font-bold mb-4">
            🔔 Đăng ký nhận bí quyết chọn quà mới nhất
          </h3>
          <p className="text-gray-200 mb-6 max-w-2xl mx-auto">
            Mỗi tuần, chúng tôi sẽ gửi bạn những tips hữu ích về nghệ thuật tặng
            quà và xu hướng quà tặng mới nhất
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Nhập email của bạn..."
              className="flex-1 px-4 py-3 rounded-full text-[#001f3f] focus:outline-none focus:ring-2 focus:ring-[#FFD700]"
            />
            <button className="bg-[#FFD700] text-[#001f3f] px-6 py-3 rounded-full font-bold hover:bg-white transition-colors">
              Đăng ký
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
