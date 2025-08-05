class AiController < ApplicationController
  def suggest
    require 'gemini-ai'  # Require gem
    require 'faraday'

    # Configure Faraday with proper SSL settings
    Faraday.default_connection_options = {
      ssl: { 
        verify: false  # Disable SSL verification for development
      }
    }
    
    client = Gemini.new(
      credentials: {
        service: 'generative-language-api',  # Hoặc 'vertex-ai-api' nếu dùng Vertex, nhưng cho AI Studio thì dùng cái này
        api_key: ENV['GEMINI_API_KEY']  # Giữ nguyên env var
      },
      options: { 
        model: 'gemini-2.5-flash', 
        server_sent_events: true  # Model mới nhất 2025, hỗ trợ tiếng Nhật tốt; thay nếu cần
      }
    )

    prompt = {
      contents: [
        { role: 'user', parts: [{ text: "おすすめギフト: 年齢#{params[:age]}, 性別#{params[:gender]}, 関係#{params[:relationship]}, 趣味#{params[:hobby]}, 予算#{params[:budget]}¥, 機会#{params[:occasion]}. 日本語で提案してください。提案は5つ以下にし、各ギフトに簡単な説明と、Amazon.co.jpでその商品を購入するための実際の検索URLを追加してください。URLは「https://www.amazon.co.jp/s?k=商品名」の形式にしてください。" }] }
      ]
    }

    begin
      response = client.stream_generate_content(prompt)  # Sử dụng stream cho realtime, hoặc generate_content nếu không cần

      # Parse response (gem trả về array chunks, join text)
      suggestions_text = response.map { |chunk| chunk['candidates'].first['content']['parts'].first['text'] }.join("\n")

      # Match với mock products (cải thiện một chút để extract keywords tốt hơn)
      keywords = suggestions_text.scan(/(\w+[\w\s]*\w+)/).flatten  # Extract từ gợi ý
      
      # Use SQLite-compatible query instead of PostgreSQL ILIKE and array
      where_clause = keywords.map { "category LIKE ? OR name LIKE ?" }.join(" OR ")
      like_params = keywords.flat_map { |keyword| ["%#{keyword}%", "%#{keyword}%"] }
      
      products = if keywords.any?
                   Product.where(where_clause, *like_params).limit(5)
                 else
                   Product.limit(5)  # Fallback to show some products
                 end

      render json: { suggestions: suggestions_text, products: products.as_json(only: [:name, :description, :price, :url]) }
    rescue => e
      Rails.logger.error "Gemini API Error: #{e.message}"
      render json: { error: "AI service temporarily unavailable", message: e.message }, status: 500
    end
  end
end