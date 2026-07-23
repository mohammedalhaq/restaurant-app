module Api
  class ItemsController < ApplicationController
    def index
      items = Item.order(:id)

      render json: items.map { |item| serialize_item(item) }
    end

    private

    def serialize_item(item)
      {
        id: item.id.to_s,
        name: item.name,
        desc: item.description,
        price: (item.price * 100).to_i,
        url: item.image_url
      }
    end
  end
end
