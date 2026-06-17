# _plugins/drafts_previews.rb

module Jekyll
  class DraftsFilterGenerator < Generator
    safe true
    priority :lowest  # Run after all other generators

    def generate(site)
      if ENV['JEKYLL_ENV'] != 'preview'
        # Filter drafts from collections
        site.collections.each do |_label, collection|
          collection.docs.reject! { |doc| doc.data['draft'] }
        end
        
        # Filter drafts from category pages (if they exist)
        site.pages.each do |page|
          if page.data['items'] && page.data['items'].is_a?(Array)
            page.data['items'].reject! { |item| item.data['draft'] }
          end
        end
      end
    end
  end
end
