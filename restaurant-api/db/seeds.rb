require "bigdecimal"
require "json"

items_path = Rails.root.join("db", "items.json")
items = JSON.parse(File.read(items_path))

items.each do |item_attributes|
  Item.find_or_create_by!(id: item_attributes.fetch("id")) do |item|
    item.description = item_attributes.fetch("description")
    item.image_url = item_attributes.fetch("imageUrl")
    item.name = item_attributes.fetch("name")
    item.price = BigDecimal(item_attributes.fetch("price").to_s) / 100
  end
end
