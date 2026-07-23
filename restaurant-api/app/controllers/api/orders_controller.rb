module Api
  class OrdersController < ApplicationController
    def create
      line_items = order_items

      if line_items.empty?
        render json: { error: "Order must include at least one item." }, status: :unprocessable_entity
        return
      end

      total = line_items.sum { |line_item| line_item[:price].to_d * line_item[:quantity] }

      order = Order.create!(
        line_items: line_items,
        total: total
      )

      render json: serialize_order(order), status: :created
    rescue ActionController::ParameterMissing => error
      render json: { error: error.message }, status: :bad_request
    rescue InvalidLineItemError
      render json: { error: "Order contains invalid items or quantities." }, status: :unprocessable_entity
    rescue ActiveRecord::RecordInvalid => error
      render json: { error: error.record.errors.full_messages }, status: :unprocessable_entity
    end

    private

    class InvalidLineItemError < StandardError; end

    def order_items
      cart_items = params.fetch(:line_items)
      raise ActionController::ParameterMissing, :line_items unless cart_items.is_a?(Array)

      item_ids = cart_items.map { |line_item| line_item.require(:id) }
      items_by_id = Item.where(id: item_ids).index_by { |item| item.id.to_s }

      cart_items.filter_map do |line_item|
        item = items_by_id[line_item.require(:id)]
        quantity = line_item.require(:quantity).to_i

        raise InvalidLineItemError if item.blank? || quantity <= 0

        {
          id: item.id.to_s,
          name: item.name,
          price: item.price.to_s,
          quantity: quantity
        }
      end
    end

    def serialize_order(order)
      {
        id: order.id.to_s,
        line_items: order.line_items,
        total: order.total.to_s
      }
    end
  end
end
