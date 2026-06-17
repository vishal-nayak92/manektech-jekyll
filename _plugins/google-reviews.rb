# _plugins/fetch_google_reviews.rb

require 'json'
require 'net/http'
require 'uri'
require 'fileutils'

module Jekyll
  class GoogleReviewsGenerator < Generator
    safe true
    priority :low

    def generate(site)
      # Setup
      api_key = ENV["GOOGLE_API_KEY"]
      place_id = ENV["GOOGLE_PLACE_ID"]
      return if api_key.nil? || place_id.nil?

      # Construct URL
      url = URI("https://maps.googleapis.com/maps/api/place/details/json?place_id=#{place_id}&fields=rating,user_ratings_total&key=#{api_key}")

      begin
        response = Net::HTTP.get(url)
        json = JSON.parse(response)

        # Save to _data/reviews.json
        FileUtils.mkdir_p("_data")
        File.open("_data/reviews.json", "w") do |file|
          file.write(JSON.pretty_generate(json))
        end

        Jekyll.logger.info "Google Reviews:", "Fetched and saved to _data/reviews.json"

      rescue => e
        Jekyll.logger.error "Google Reviews Error:", e.message
      end
    end
  end
end
