require "test_helper"

module Api
  class OrdersControllerTest < ActionDispatch::IntegrationTest
    test "creates an order from cart line items" do
      Item.create!(
        id: 1001,
        description: "A seeded sandwich from the catalog file.",
        image_url: "https://example.com/sandwich.jpg",
        name: "Sourdough Sandwich",
        price: 12.50
      )
      Item.create!(
        id: 1002,
        description: "Sparkling water from the catalog file.",
        image_url: "https://example.com/water.jpg",
        name: "Sparkling Water",
        price: 3.25
      )

      assert_difference("Order.count", 1) do
        post api_orders_url, params: {
          line_items: [
            { id: "1001", quantity: 2 },
            { id: "1002", quantity: 1 }
          ]
        }, as: :json
      end

      assert_response :created
      order = Order.last

      assert_equal "28.25", response.parsed_body["total"]
      assert_equal order.id.to_s, response.parsed_body["id"]
      assert_equal [
        {
          "id" => "1001",
          "name" => "Sourdough Sandwich",
          "price" => "12.5",
          "quantity" => 2
        },
        {
          "id" => "1002",
          "name" => "Sparkling Water",
          "price" => "3.25",
          "quantity" => 1
        }
      ], order.line_items
    end

    test "rejects an empty order" do
      post api_orders_url, params: { line_items: [] }, as: :json

      assert_response :unprocessable_entity
      assert_equal "Order must include at least one item.", response.parsed_body["error"]
    end

    test "rejects line items with unknown item ids" do
      post api_orders_url, params: {
        line_items: [
          { id: "9999", quantity: 1 }
        ]
      }, as: :json

      assert_response :unprocessable_entity
      assert_equal "Order contains invalid items or quantities.", response.parsed_body["error"]
    end

    test "rejects line items with non-positive quantities" do
      item = Item.create!(
        description: "A seeded sandwich from the catalog file.",
        image_url: "https://example.com/sandwich.jpg",
        name: "Sourdough Sandwich",
        price: 12.50
      )

      post api_orders_url, params: {
        line_items: [
          { id: item.id.to_s, quantity: 0 }
        ]
      }, as: :json

      assert_response :unprocessable_entity
      assert_equal "Order contains invalid items or quantities.", response.parsed_body["error"]
    end

  end
end
